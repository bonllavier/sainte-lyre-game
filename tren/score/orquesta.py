"""Shared engine for the Sainte-Lyre score: form, voice leading, performance and mix.

A piece is a form written as chord symbols, a few tunes written as note:beats and
marks, and layers. The engine finds voicings that move as little as possible and
stay clear of the tunes, plays the tunes with the KTH rules of the guitar notebook,
and balances every layer to a target loudness. Pure synthesis helpers come from
viaducto.py, the plucked strings from guitarra.py.

Marks: d slide in, h legato, s slide from the previous note, ~ late vibrato, < swell.
"""
import itertools
import re
import subprocess
import tempfile
from pathlib import Path

import numpy as np
from scipy import signal
from scipy.io import wavfile

import guitarra as gt
from viaducto import (RATE, TAU, DEST, BANK, table, oscillator, fade, cents_curve, gauss,
                      write_midi, impulse, peaking)

MUSE = '/usr/share/sounds/sf3/MuseScore_General.sf3'
# (bank file, bank, program)
PATCH = dict(piano=(BANK, 0, 0), musicbox=(BANK, 0, 10), celesta=(BANK, 0, 8), vibes=(BANK, 0, 11),
             glock=(BANK, 0, 9), bass=(BANK, 0, 33), upright=(BANK, 0, 32), ooh=(BANK, 0, 53),
             aah=(BANK, 0, 52), violins=(MUSE, 20, 49), violas=(MUSE, 30, 49), celli=(MUSE, 40, 49),
             strings=(MUSE, 0, 49), cello=(MUSE, 0, 42), flute=(MUSE, 0, 73), panflute=(MUSE, 0, 75),
             ocarina=(MUSE, 0, 79), horn=(MUSE, 0, 60), clarinet=(MUSE, 0, 71), harp=(MUSE, 0, 46),
             pizz=(MUSE, 0, 45))
SUSTAINED = {'ooh', 'aah', 'violins', 'violas', 'celli', 'strings', 'cello', 'flute', 'panflute',
             'ocarina', 'horn', 'clarinet'}
PC = dict(C=0, D=2, E=4, F=5, G=7, A=9, B=11)
QUALITY = {
    '': [0, 4, 7], 'm': [0, 3, 7], 'one': [0], '5': [0, 7, 2], 'open': [7, 2], 'sus2': [0, 7, 2], 'add9': [0, 4, 7, 2], 'm(add9)': [0, 3, 7, 2],
    '69': [4, 7, 9, 2], 'maj7': [4, 7, 11, 0], 'maj9': [4, 7, 11, 2], 'maj7#11': [4, 11, 2, 6], '7': [4, 7, 10, 0],
    '9': [4, 7, 10, 2], 'm7': [3, 7, 10, 0], 'm9': [3, 7, 10, 2], 'm11': [3, 7, 10, 5], 'm6': [3, 7, 9, 2],
    'mmaj7': [3, 7, 11, 0], 'min6': [0, 3, 7, 9], 'mb5': [0, 3, 6, 9], '9sus': [7, 10, 2, 5], '7sus': [0, 7, 10, 5], '7b9': [4, 7, 10, 1], 'm7b5': [3, 6, 10, 0],
}


def midi(name):
    m = re.fullmatch(r'([A-G])([#b]?)(-?\d)', name)
    return PC[m[1]] + {'#': 1, 'b': -1, '': 0}[m[2]] + 12 * (int(m[3]) + 1)


def parse_chord(symbol):
    body, _, slash = symbol.partition('/')
    m = re.fullmatch(r'([A-G][#b]?)(.*)', body)
    pc = lambda n: (PC[n[0]] + {'#': 1, 'b': -1}.get(n[1:], 0)) % 12
    root = pc(m[1])
    return [(root + q) % 12 for q in QUALITY[m[2]]], pc(slash) if slash else root


class Song:
    def __init__(self, slug, title, number, form, bpm, tempo=(), breathe=.012, seed=24):
        self.slug, self.title, self.number, self.bpm = slug, title, number, bpm
        self.rng = np.random.default_rng(seed + number)
        self.starts, self.meters, self.segs, meter, pos = [], [], [], 4, 0
        for bar in form.split('|'):
            tokens = bar.split()
            if tokens and tokens[0] in ('M3', 'M4', 'M2', 'M6'):
                meter = int(tokens.pop(0)[1])
            if not tokens:
                continue
            self.starts.append(pos)
            self.meters.append(meter)
            for k, token in enumerate(tokens):
                if token == '.':
                    self.segs[-1]['beats'] += meter / len(tokens)
                else:
                    pcs, low = parse_chord(token)
                    self.segs.append(dict(pos=pos + k * meter / len(tokens), beats=meter / len(tokens),
                                          name=token, pcs=pcs, low=low, bar=len(self.starts)))
            pos += meter
        self.bars, self.beats = len(self.starts), pos
        self.starts.append(pos)
        self.clock(tempo, breathe)
        self.tunes, self.stems, self.log, self.curves = [], {}, [], {}
        self.folder = tempfile.TemporaryDirectory()

    # ------------------------------------------------------------ time
    def clock(self, tempo, breathe):
        grid = np.arange(0, self.beats + 1e-9, 1 / 48)
        points = sorted((self.pos(b, beat), f) for b, beat, f in tempo) or [(0, 1)]
        xs, fs = np.array(points, float).T
        # Cosine segments, plus a small push into the middle of each four-bar phrase.
        k = np.clip(np.searchsorted(xs, grid, 'right') - 1, 0, max(0, len(xs) - 2))
        hi = np.minimum(k + 1, len(xs) - 1)
        u = np.clip((grid - xs[k]) / np.maximum(1e-9, xs[hi] - xs[k]), 0, 1)
        factor = fs[k] + (fs[hi] - fs[k]) * (1 - np.cos(np.pi * u)) / 2
        bar = np.interp(grid, self.starts, np.arange(len(self.starts)))
        factor = factor * (1 + breathe * np.sin(np.pi * (bar % 4) / 4) - breathe * .8)
        self.grid = grid
        self.seconds = np.r_[0, np.cumsum(60 / (self.bpm * factor[:-1]) / 48)]
        self.N = int(round(self.seconds[-1] * RATE))

    def pos(self, bar, beat=0.):
        return self.starts[int(bar) - 1] + beat

    def t(self, pos):
        return float(np.interp(pos, self.grid, self.seconds))

    def at(self, bar, beat=0.):
        return self.t(self.pos(bar, beat))

    def curve(self, points):
        return np.interp(np.arange(self.N) / RATE, [self.at(b, x) for b, x, _ in points], [g for *_, g in points])

    # ------------------------------------------------------------ notation
    def line(self, bar, text, beat=0., up=0, clear=True):
        """'F#5:1.5d E5:.5h r:1' from a bar on. Registers the tune for voice leading."""
        pos, out = self.pos(bar, beat), []
        for token in text.replace('|', ' ').split():
            name, _, rest = token.partition(':')
            m = re.fullmatch(r'([\d./]+)([dhs~<]*)', rest)
            beats = float(eval(m[1]))
            if name != 'r':
                out.append((pos, beats, midi(name) + up, m[2]))
            pos += beats
        assert pos <= self.beats + 1e-6, (self.slug, bar, text, pos, self.beats)
        if clear:
            self.tunes += out
        return out

    def check(self, notes, bar):
        """Assert that a tune ends exactly where a bar starts (catches miscounted phrases)."""
        end = notes[-1][0] + notes[-1][1]
        assert end <= self.pos(bar) + 1e-6, (self.slug, bar, end, self.pos(bar))

    def voice(self, low=50, high=70):
        """Minimal-motion voicings by dynamic programming, clear of every tune."""
        table_, last = [], None
        for s in self.segs:
            near = [(max(0, min(s['pos'] + s['beats'], p + d) - max(s['pos'], p)), n) for p, d, n, _ in self.tunes]
            near = [(o, n) for o, n in near if o > .2]
            # A player leaves out the note that fights the tune, never the third.
            root = parse_chord(s['name'].split('/')[0])[1]
            third = {(root + 3) % 12, (root + 4) % 12}
            sets = [(0, s['pcs'])] + [(7, [q for q in s['pcs'] if q != pc]) for pc in s['pcs']
                                      if pc not in third and len(s['pcs']) > 3 - (pc == s['low'])]
            options = []
            for fee, combo in ((fee, c) for fee, pcs in sets for c in itertools.product(
                    *[[n for n in range(low, high + 1) if n % 12 == pc] for pc in pcs])):
                v = sorted(combo)
                gaps = np.diff(v)
                cost = fee + 45 * np.sum(gaps == 1) + 20 * sum(abs(a - b) == 13 for a in v for b in v) / 2
                cost += 2.5 * max(0, v[-1] - v[0] - 16) + .25 * abs(np.mean(v) - 60) + 3 * (v[0] < 53 and gaps[0] < 4)
                for o, n in near:
                    for x in v:
                        cost += min(o, 2) * (40 if abs(n - x) in (1, 13, 25) else 1.5 if n - x in (-1, -2, 2) else 0)
                options.append((cost, v))
            table_.append(options)
        best = [[(c, None) for c, _ in table_[0]]]
        for i in range(1, len(table_)):
            row = []
            for c, v in table_[i]:
                def move(u):
                    m = min(len(u), len(v))
                    return sum(abs(a - b) for a, b in zip(u[-m:], v[-m:])) * .8 - 1.2 * len(set(u) & set(v))
                row.append(min((best[-1][j][0] + move(u) + c, j) for j, (_, u) in enumerate(table_[i - 1])))
            best.append(row)
        j = min(range(len(best[-1])), key=lambda k: best[-1][k][0])
        for i in range(len(table_) - 1, -1, -1):
            self.segs[i]['voicing'] = table_[i][j][1]
            j = best[i][j][1]
        for s in self.segs:                       # nearest bass between Bb0+ and D3
            choices = [n for n in range(31, 48) if n % 12 == s['low']]
            s['bass'] = min(choices, key=lambda n: abs(n - (last or 38)) + .3 * abs(n - 38))
            last = s['bass']

    def segments(self, a=1, b=None):
        b = b or self.bars
        return [s for s in self.segs if a <= s['bar'] <= b]

    # ------------------------------------------------------------ performance
    def perform(self, notes, lift=0., ring=1.12):
        """KTH-style accents, phrase arch and laid-back timing (interpretacion.js)."""
        notes = sorted(notes)
        phrases, out = [[notes[0]]], []
        for a, b in zip(notes, notes[1:]):
            if b[0] - (a[0] + a[1]) > .05 or a[1] >= 2:
                phrases.append([])
            phrases[-1].append(b)
        for phrase in phrases:
            lo, hi = min(n[2] for n in phrase), max(n[2] for n in phrase)
            for k, (pos, beats, pitch, marks) in enumerate(phrase):
                bar = int(np.searchsorted(self.starts, pos + 1e-6, 'right'))
                beat = pos - self.starts[bar - 1]
                frac = beat % 1
                on = frac < 1e-3 or frac > .999
                vel = .58 + (.06 if beat < 1e-3 else .02 if on else -.04 if abs(frac - .5) < 1e-3 else -.06)
                vel += .12 * ((pitch - lo) / (hi - lo) if hi > lo else .5) - .05 - (.04 if beats < .5 else 0)
                # A phrase leans towards its middle and lets go at the end.
                vel += .05 * np.sin(np.pi * (k + .5) / len(phrase))
                final = k == len(phrase) - 1
                length = (ring if beats >= 1 else .9) if final else .9 if beats < .5 else .98
                vel += (lift(bar) if callable(lift) else lift) - (.05 if final else 0)
                late = .006 if on else .009
                out.append(dict(start=self.t(pos) + late + gauss(self.rng, .004, .01), end=self.t(pos + beats),
                                length=length, pitch=pitch, vel=float(np.clip(vel, .15, .95)), marks=marks,
                                beats=beats, bar=bar, final=final))
        for a, b in zip(out, out[1:]):
            a['next'] = b['start']
        out[-1]['next'] = None
        return out

    def tape(self):
        return np.zeros((self.N, 2))

    def put(self, tape, seconds, x, pan=0., gain=1.):
        if x.ndim == 1:
            x = x[:, None] * np.sqrt([1 - pan, 1 + pan])
        start = int(round(seconds * RATE)) % self.N
        while len(x):
            room = min(self.N - start, len(x))
            tape[start:start + room] += gain * x[:room]
            x, start = x[room:], 0

    def stem(self, name, x, db, send, curve=None):
        """Store a layer balanced so that, while it sounds, it sits at db (K-weighted RMS)."""
        if curve is not None:
            x = x * self.curve(curve)[:, None]
        k = signal.sosfilt(signal.butter(1, 180, 'highpass', fs=RATE, output='sos'), x.mean(axis=1))
        hop = RATE // 5
        frames = np.sqrt(np.mean(k[:len(k) // hop * hop].reshape(-1, hop) ** 2, axis=1))
        active = frames[frames > frames.max() * .08]
        x = x * 10 ** (db / 20) / np.sqrt(np.mean(active ** 2))
        old = self.stems.get(name)
        self.stems[name] = (x, send) if old is None else (old[0] + x, send)

    def note_log(self, layer, start, end, pitch):
        self.log.append((start, end, pitch, layer))

    # ------------------------------------------------------------ melodic layers
    def guitar(self, name, notes, timbre='nilon', db=-18, send=.3, pan=0., lift=0., ring=1.5, jazz=None, curve=None):
        tape, prev = self.tape(), None
        for k, n in enumerate(self.perform(notes, lift, ring)):
            legato = prev is not None and ('h' in n['marks'] or 's' in n['marks'])
            raw = gt.pulsar(n['pitch'], .25 + .7 * n['vel'], timbre, ligado=legato, variante=k % 3)
            x = gt.curvar(raw, cents_curve(n, len(raw), prev['pitch'] if prev else None))
            if '<' in n['marks']:                 # volume pedal: the pick disappears
                k = min(len(x), int(.45 * RATE))
                x = x.copy()
                x[:k] *= np.sin(np.linspace(0, np.pi / 2, k)) ** 2
            stop = n['start'] + (n['end'] - n['start']) * n['length']
            if n['next'] is not None:
                stop = min(stop, n['next'] + .015)
            x = fade(x, int((stop - n['start']) * RATE), int((.3 if n['final'] else .06) * RATE))
            self.put(tape, n['start'], x)
            self.note_log(name, n['start'], stop, n['pitch'])
            prev = n
        mono = gt.amplificar(tape[:, 0], timbre)
        x = self.chorus(mono) if jazz or (jazz is None and timbre == 'electrica') else mono[:, None] * np.sqrt([1 - pan, 1 + pan])
        self.stem(name, x, db, send, curve)

    def synth(self, name, notes, db=-17, send=.36, lift=0., curve=None, bright=1.):
        """The GR-300 style lead of the title theme."""
        tape, prev, prev_stop = self.tape(), None, -9
        for n in self.perform(notes, lift):
            start, stop = n['start'], n['start'] + (n['end'] - n['start']) * n['length']
            if n['next'] is not None:
                stop = min(stop, n['next'] + .02)
            dur = max(.08, stop - start)
            t = np.arange(int((dur + .25) * RATE)) / RATE
            f = gt.hz(n['pitch'])
            legato = prev is not None and 'h' in n['marks'] and start - prev_stop < .05
            cents = 100 * (prev['pitch'] - n['pitch']) * np.exp(-t / .028) if legato else \
                -22 * np.exp(-t / .045) - 180 * ('d' in n['marks']) * np.exp(-t / .07)
            if '~' in n['marks']:
                phase = np.cumsum(TAU * (5.3 + .3 * np.sin(TAU * .3 * t)) / RATE)
                cents = cents + np.clip((t - min(.5, .3 * dur)) / .45, 0, 1) * 17 * np.sin(phase)
            freq = f * 2 ** (cents / 1200)
            hot, dark = (oscillator(table(f, c * f * bright, .35), freq) for c in (6.5, 2.4))
            swell = np.clip(t / dur, 0, 1) * ('<' in n['marks'])
            tone = dark + (hot - dark) * np.clip(.3 + .7 * np.exp(-t / .22) + .45 * swell ** 1.5, 0, 1)
            tone += .45 * oscillator(table(f, 3.4 * f), freq * 2 ** (6 / 1200))
            env = np.clip(t / (.006 if legato else .018), 0, 1) * (.84 + .16 * np.exp(-t / .3)) * (1 + .24 * swell)
            env *= np.cos(np.clip((t - dur) / .12, 0, 1) * np.pi / 2) ** 2
            self.put(tape, start, tone * env * (.45 + .6 * n['vel']))
            self.note_log(name, start, stop, n['pitch'])
            prev, prev_stop = n, stop
        self.stem(name, self.chorus(tape[:, 0], .3, .2, .55), db, send, curve)

    def sampled(self, name, patch, events, db, send, pan=64, curve=None, controls=()):
        """events: (start, duration, pitch, velocity 1-127, channel)."""
        bank, number, program = PATCH.get(patch, patch)
        out = []
        for ch in {e[4] for e in events} | {c[1] for c in controls}:
            if ch != 9:
                out += [(0, 0, bytes([0xb0 | ch, 0, number]))]
            out += [(0, 0.5, bytes([0xc0 | ch, program])), (0, .6, bytes([0xb0 | ch, 10, pan])), (0, .6, bytes([0xb0 | ch, 7, 112]))]
        # A repeated pitch must be released before it sounds again.
        events, following = sorted(events, reverse=True), {}
        for i, (s, d, p, v, ch) in enumerate(events):
            if (ch, p) in following:
                events[i] = (s, min(d, max(.03, following[ch, p] - s - .02)), p, v, ch)
            following[ch, p] = s
        for s, d, p, v, ch in events:
            out.append((s + .1, 2, bytes([0x90 | ch, p, int(np.clip(round(v), 1, 127))])))
            out.append((s + .1 + max(.04, d), 1, bytes([0x80 | ch, p, 0])))
            if ch != 9:
                self.note_log(name, s, s + d, p)
        for s, ch, value in controls:
            out.append((max(0, s + .1), .8, bytes([0xb0 | ch, 11, int(np.clip(value, 1, 127))])))
        path = Path(self.folder.name) / 'part.mid'
        write_midi(path, out, 7)
        subprocess.run(['fluidsynth', '-ni', '-q', '-r', str(RATE), '-g', '.35', '-R', '0', '-C', '0',
                        '-F', str(path.with_suffix('.wav')), bank, str(path)], check=True, stderr=subprocess.DEVNULL)
        _, x = wavfile.read(path.with_suffix('.wav'))
        assert 0 < np.abs(x).max() < 32700, (self.slug, name, np.abs(x).max())
        tape = self.tape()
        self.put(tape, -.1, x / 32768)
        self.stem(name, tape, db, send, curve)

    def play(self, name, patch, notes, db=-19, send=.35, pan=64, lift=0., ring=1.1, curve=None):
        """A tune on a sampled instrument. Sustained ones get a bloom on every long note."""
        events, controls = [], []
        held = patch in SUSTAINED
        for n in self.perform(notes, lift, ring):
            dur = (n['end'] - n['start']) * n['length'] + (.06 if held else 0)
            early = .05 if held else 0
            events.append((n['start'] - early, dur + early, n['pitch'], 26 + 88 * n['vel'], 0))
            if held:
                steps = max(2, int(dur * 25))
                peak = 74 + 46 * n['vel']
                for k in range(steps):
                    u = k / (steps - 1)
                    shape = .8 + .2 * np.sin(np.pi * min(1, u * 1.15)) if n['beats'] > 1 else .95
                    if '<' in n['marks']:
                        shape = .62 + .38 * u
                    controls.append((n['start'] - early + u * dur, 0, peak * shape))
        self.sampled(name, patch, events, db, send, pan, curve, controls)

    # ------------------------------------------------------------ harmony layers
    def tied(self, ranges, low=False, floor=0):
        """Voicing notes with common tones held across the chord change. low adds the bass an
        octave up, unless it would sit a semitone (or a minor ninth) from the voicing."""
        segs = [s for a, b in ranges for s in self.segments(a, b)]
        lift = lambda s: {s['bass'] + 12} if low and all(abs(s['bass'] + 12 - v) not in (1, 13) for v in s['voicing']) else set()
        sets = [{n for n in s['voicing'] if n >= floor} | lift(s) for s in segs]
        out = []
        for i, s in enumerate(segs):
            for n in sorted(sets[i]):
                joined = lambda j: abs(segs[j]['pos'] + segs[j]['beats'] - segs[j + 1]['pos']) < 1e-6
                if i and n in sets[i - 1] and joined(i - 1):
                    continue
                j = i
                while j + 1 < len(segs) and n in sets[j + 1] and joined(j):
                    j += 1
                out.append((s['pos'], segs[j]['pos'] + segs[j]['beats'], n))
        return out

    def pad(self, ranges, db=-27, bright=1000, low=False, send=.3, curve=None, name='pad'):
        tape = self.tape()
        for a, b, n in self.tied(ranges, low):
            start, stop = self.t(a) - .18, self.t(b) - .05
            t = np.arange(int((stop - start + 1.6) * RATE)) / RATE
            env = np.sin(np.clip(t / .9, 0, 1) * np.pi / 2) ** 2
            env *= np.cos(np.clip((t - stop + start) / 1.6, 0, 1) * np.pi / 2) ** 2
            f = gt.hz(n)
            wave = table(f, bright * (f / 220) ** .3)
            for cents, p in ((-7, -.7), (0, 0), (6.5, .7)):
                drift = 2.2 * np.sin(TAU * self.rng.uniform(.07, .16) * t + self.rng.uniform(0, TAU))
                self.put(tape, start, oscillator(wave, f * 2 ** ((cents + drift) / 1200)) * env, p, .7)
            self.note_log(name, start + .3, stop, n)
        self.stem(name, tape, db, send, curve)

    def haze(self, ranges, db=-25, send=.12, name='haze', curve=None, low=True, up=0, bright=900,
             air=.16, tail=6.5, wet=.6, attack=1.8, release=3.4, floor=0):
        """Ambient pad: slow swells, a filter that breathes, voices drifting across the stereo
        field and a long tail of its own, so the chords seem to hang in the air."""
        tape = self.tape()
        for a, b, n in self.tied(ranges, low, floor):
            n += up
            start, stop = self.t(a) - attack * .5, self.t(b) + .2
            hold = stop - start
            t = np.arange(int((hold + release) * RATE)) / RATE
            env = np.sin(np.clip(t / attack, 0, 1) * np.pi / 2) ** 2
            env *= np.cos(np.clip((t - hold) / release, 0, 1) * np.pi / 2) ** 2
            f = gt.hz(n)
            tilt = (f / 220) ** .3
            dark, light = table(f, bright * .45 * tilt), table(f, bright * 2.2 * tilt)
            # The filter opens and closes slowly, a breath every ten to twenty seconds.
            breath = (.5 + .5 * np.sin(TAU * self.rng.uniform(.05, .1) * t + self.rng.uniform(0, TAU))) ** 2
            for cents in (-9, -2.5, 4, 10):
                drift = 2.5 * np.sin(TAU * self.rng.uniform(.05, .13) * t + self.rng.uniform(0, TAU))
                freq = f * 2 ** ((cents + drift) / 1200)
                lo = oscillator(dark, freq)
                x = (lo + (oscillator(light, freq) - lo) * breath) * env
                pan = np.clip(cents / 13 + .3 * np.sin(TAU * self.rng.uniform(.03, .07) * t + self.rng.uniform(0, TAU)), -.92, .92)
                self.put(tape, start, np.stack([x * np.sqrt((1 - pan) / 2), x * np.sqrt((1 + pan) / 2)], axis=1), gain=.5)
            if air and n >= 52:
                glass = np.sin(TAU * np.cumsum(np.full(len(t), 2 * f * 2 ** (3 / 1200))) / RATE)
                self.put(tape, start, glass * env * (.35 + .65 * breath), gain=air)
            self.note_log(name, start + attack * .6, stop, n)
        dark_tail = signal.butter(1, 2800, fs=RATE, output='sos')
        out = tape * (1 - wet * .4)
        for side in (0, 1):
            ir = signal.sosfilt(dark_tail, impulse(tail, 70 + 23 * side, side, np.random.default_rng(611 + side)))
            y = signal.oaconvolve(tape[:, side], ir)
            wrapped, rest = y[:self.N].copy(), y[self.N:]
            while len(rest):
                wrapped[:min(self.N, len(rest))] += rest[:self.N]
                rest = rest[self.N:]
            out[:, side] += wet * wrapped
        self.stem(name, out, db, send, curve)

    def chords(self, name, patch, ranges, db=-26, send=.45, up=0, vel=66, curve=None, low=False, top=None):
        """Sustained ensemble chords (strings, voices), common tones tied."""
        events = [(self.t(a) - .08 + self.rng.uniform(0, .03), self.t(b) - self.t(a) + .12, n + up, vel, 0)
                  for a, b, n in self.tied(ranges, low) if top is None or n + up <= top]
        self.sampled(name, patch, events, db, send, 64, curve)

    def arpeggio(self, name, ranges, pattern, unit=.5, sound='acustica', db=-26, send=.25, up=0,
                 vel=.46, accents=(0,), ring=2.2, curve=None, twelve=False):
        """Pattern tokens: voicing index, b for the bass an octave up, B for the bass, + one octave up, . silence."""
        steps, events, cache, tape = pattern.split(), [], {}, self.tape()
        for a, b in ranges:
            for s in self.segments(a, b):
                first = round((s['pos'] - self.starts[s['bar'] - 1]) / unit)
                for e in range(round(s['beats'] / unit)):
                    token = steps[(first + e) % len(steps)]
                    if token == '.':
                        continue
                    for one in token.split(','):
                        octave = 12 * one.count('+')
                        one = one.strip('+')
                        n = (s['bass'] + (12 if one == 'b' else 0)) if one in 'bB' else \
                            s['voicing'][int(one) % len(s['voicing'])] + up + octave
                        accent = (first + e) % len(steps) in accents
                        v = vel + (.1 if accent else 0) + self.rng.uniform(-.045, .045)
                        start = self.t(s['pos'] + e * unit) + (.003 if e % 2 == 0 else .008) + gauss(self.rng, .004, .01)
                        stop = min(self.t(s['pos'] + s['beats']) + .12, start + ring)
                        if sound in PATCH:
                            events.append((start, stop - start, n, 18 + 95 * v, 0))
                            continue
                        key = (n, round(v * 12), e % 2)
                        if key not in cache:
                            cache[key] = gt.pulsar(n, key[1] / 12, sound, variante=key[2])
                        length = int((stop - start) * RATE)
                        self.put(tape, start, fade(cache[key], length, int(.14 * RATE)), -.3 if twelve else (.25 if e % 2 else -.25))
                        self.note_log(name, start, stop, n)
                        if twelve:
                            m = n + 12 if n < 62 else n
                            key = (m, round(v * 7), 1 - e % 2)
                            if key not in cache:
                                cache[key] = gt.pulsar(m, key[1] / 12, sound, variante=key[2])
                            self.put(tape, start + .006, fade(cache[key], length, int(.14 * RATE)), .36, .75)
        if sound in PATCH:
            self.sampled(name, sound, events, db, send, 60, curve)
        else:
            x = np.stack([gt.amplificar(tape[:, i], sound) for i in (0, 1)], axis=1)
            self.stem(name, x, db, send, curve)

    def roll(self, name, patch, spots, db=-25, send=.35, vel=46, spread=.035, up=12, top=78, beats=None, curve=None):
        """Rolled chords at (bar, beat) spots, lasting to the end of the chord."""
        events = []
        for bar, beat in spots:
            p = self.pos(bar, beat)
            s = next(s for s in reversed(self.segs) if s['pos'] <= p + 1e-6)
            end = self.t(min(self.beats, p + beats) if beats else s['pos'] + s['beats'])
            for k, n in enumerate(n + up for n in s['voicing'] if n + up <= top):
                start = self.t(p) + .004 + k * spread + gauss(self.rng, .003, .006)
                events.append((start, max(.2, end - start), n, vel - 3 * k + self.rng.uniform(-3, 3), 0))
        self.sampled(name, patch, events, db, send, 58, curve)

    def low(self, ranges, pattern='r:4', db=-22, patch='bass', vel=74, name='bass', curve=None):
        """Bass tokens: r root, o octave, f fifth, a approach to the next root, x silence."""
        events = []
        for a, b in ranges:
            for s in self.segments(a, b):
                i = self.segs.index(s)
                following = self.segs[(i + 1) % len(self.segs)]['bass']
                pos, first = s['pos'], True
                for token in pattern.split():
                    kind, _, beats = token.partition(':')
                    beats = float(beats)
                    if pos >= s['pos'] + s['beats'] - 1e-6:
                        break
                    beats = min(beats, s['pos'] + s['beats'] - pos)
                    n = {'r': s['bass'], 'o': s['bass'] + 12, 'f': s['bass'] + 7, 'x': None,
                         'a': following + (1 if following < s['bass'] else -1 if following > s['bass'] else 12)}[kind]
                    if kind == 'f' and (n % 12 - s['bass'] % 12) and not {n % 12} & ({m % 12 for m in s['voicing']}):
                        n = s['bass'] + 12
                    if n is not None:
                        start = self.t(pos) + .002 + gauss(self.rng, .003, .007)
                        dur = (self.t(pos + beats) - self.t(pos)) * (.93 if beats > .5 else .86)
                        events.append((start, dur, n, vel + (12 if first else -6) + self.rng.uniform(-4, 4), 1))
                    pos, first = pos + beats, False
        self.sampled(name, patch, events, db, .03, 64, curve)

    def drums(self, ranges, parts, db=-30, kit=40, name='drums', curve=None, send=.1):
        """parts: {GM key: '9..5..'} with digits as loudness, spread over each bar."""
        events = []
        for a, b in ranges:
            for bar in range(a, b + 1):
                for key, steps in parts.items():
                    for k, c in enumerate(steps):
                        if c.isdigit() and c != '0':
                            start = self.at(bar, k * self.meters[bar - 1] / len(steps)) + gauss(self.rng, .003, .007)
                            events.append((start + (.004 if k % 2 else 0), .2, key, int(c) * 11 + self.rng.uniform(-5, 5), 9))
        self.sampled(name, (BANK, 0, kit), events, db, send, 64, curve)

    def swell(self, spots, db=-32):
        tape = self.tape()
        for a, beat_a, b, beat_b in spots:
            s, e = self.at(a, beat_a), self.at(b, beat_b)
            t = np.arange(int((e - s) * RATE)) / RATE
            x = signal.sosfilt(signal.butter(2, [2400, 9000], 'bandpass', fs=RATE, output='sos'),
                               self.rng.normal(size=(len(t), 2)), axis=0)
            u = t / t[-1]
            self.put(tape, s, x * (u ** 2.4 * np.clip((1 - u) / .06, 0, 1))[:, None] * (1 + .2 * np.sin(TAU * 7 * t))[:, None])
        self.stem('swell', tape, db, .4)

    # ------------------------------------------------------------ mix
    def chorus(self, mono, feedback=.28, wet=.17, depth=.42):
        """Dark hollow-body tone with slow stereo chorus and two echoes, all circular."""
        mono = signal.sosfilt(signal.butter(2, 3800, fs=RATE, output='sos'), mono)
        mono = signal.lfilter(*peaking(260, 2.2, .9), mono)
        n = np.arange(self.N)
        soft = signal.sosfilt(signal.butter(1, 2500, fs=RATE, output='sos'), mono)
        sides = []
        for base, sweep, rate, phase, delay in ((.011, .0019, .61, 0, .357), (.016, .0023, .47, 1.7, .536)):
            idx = (n - (base + sweep * np.sin(TAU * rate * n / RATE + phase)) * RATE) % self.N
            x = (mono + depth * np.interp(idx, n, mono, period=self.N)) / (1 + depth)
            for k in range(1, 5):
                x = x + wet * feedback ** (k - 1) * np.roll(soft, round(delay * k * RATE))
            sides.append(x)
        return np.stack(sides, axis=1)

    def clashes(self):
        """Real overlaps of a semitone or its compounds between sounding pitched notes."""
        found = {}
        quiet = {'bass'}
        for i, (s, e, p, layer) in enumerate(self.log):
            for s2, e2, q, other in self.log[i + 1:]:
                if abs(p - q) in (1, 13) and not quiet & {layer, other}:
                    o = min(e, e2) - max(s, s2)
                    if o > .3:
                        bar = int(np.searchsorted([self.t(x) for x in self.starts], max(s, s2) + .02))
                        key = (bar, *sorted(((layer, p), (other, q))))
                        found[key] = max(found.get(key, 0), round(o, 2))
        return found

    def finish(self, room=2.7, delay=34, master=(), loud=-17, stems=None, sections=(), gain=None):
        """gain: a fixed master gain instead of matching loud, to keep a balance from a previous render."""
        dry, wet = self.tape(), np.zeros(self.N)
        for x, send in self.stems.values():
            dry += x
            wet += send * x.mean(axis=1)
        band = signal.butter(2, [200, 6500], 'bandpass', fs=RATE, output='sos')
        wet = signal.sosfilt(band, np.r_[wet[-RATE:], wet])[RATE:]
        out = dry.copy()
        for side in (0, 1):
            y = signal.oaconvolve(wet, impulse(room, delay, side, np.random.default_rng(1977 + side)))
            tail = y[self.N:]
            y = y[:self.N]
            y[:len(tail)] += tail
            out[:, side] += .95 * y
        high = signal.butter(2, 30, 'highpass', fs=RATE, output='sos')
        out = signal.sosfilt(high, np.r_[out[-RATE:], out], axis=0)[RATE:]
        if master:
            out *= self.curve(master)[:, None]
        wav = Path(self.folder.name) / 'mix.wav'
        peak = .5 / np.abs(out).max()
        out *= peak
        wavfile.write(wav, RATE, out.astype('f'))
        text = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', wav, '-af', 'ebur128', '-f', 'null', '-'],
                              capture_output=True, text=True).stderr
        level = 10 ** ((loud - float(text.rsplit('I:', 1)[1].split('LUFS')[0])) / 20) if gain is None else gain / peak
        out *= level
        print(f'  master gain {peak * level:.6g}')
        ceiling, mag = 10 ** (-1.6 / 20), np.abs(out)
        knee, over = .7 * ceiling, mag > .7 * ceiling
        out[over] = np.sign(out[over]) * (knee + (ceiling - knee) * np.tanh((mag[over] - knee) / (ceiling - knee)))
        wavfile.write(wav, RATE, out.astype('f'))
        target = DEST / (self.slug + '.mp3')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-b:a', '176k', '-metadata', 'title=' + self.title,
                        '-metadata', 'album=El tren de Sainte-Lyre', '-metadata', f'track={self.number}', target], check=True)
        rms = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
        print(f'{self.title}: {self.N / RATE:.1f} s, {self.bars} bars, limited {100 * over.mean():.2f} %')
        marks = [*sections, (self.bars + 1, '')]
        cuts = [(n, int(self.t(self.starts[a - 1]) * RATE), int(self.t(self.starts[b - 1]) * RATE)) for (a, n), (b, _) in zip(marks, marks[1:])]
        print('  ' + '  '.join(f'{n} {rms(out[s:e]):.1f}' for n, s, e in cuts))
        pairs = {}
        for (bar, (a, p), (b, q)), o in self.clashes().items():
            length, names = pairs.get((bar, min(p, q), max(p, q)), (0, set()))
            pairs[bar, min(p, q), max(p, q)] = max(length, o), names | {a, b}
        for (bar, p, q), (o, names) in sorted(pairs.items()):
            if o > .6:
                print(f'  clash bar {bar}: {p}-{q} {o} s', ', '.join(sorted(names)))
        if stems:
            folder = Path(stems) / self.slug
            folder.mkdir(parents=True, exist_ok=True)
            wavfile.write(folder / 'mix.wav', RATE, out.astype('f'))
            for name, (x, _) in self.stems.items():
                wavfile.write(folder / (name + '.wav'), RATE, x.astype('f'))
        self.folder.cleanup()
