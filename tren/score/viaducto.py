"""Luz en el viaducto · title theme. Run from tren with python3 score/viaducto.py.

A short story in D major built on four falling notes, F#-E-D-A, the train's own
phrase. Every time it stops on A the harmony underneath changes, so the same note
turns into a fifth, a ninth, an eleventh, a major seventh: the colours were there
all along. In the tunnel the motif turns grey (F natural over borrowed chords).
After a long held breath, the bar of the long exposure, the F sharp comes back and
the phrase no longer stops on A.

Second version. When the colours seem to be over, the held A opens F major: the
grey F of the tunnel becomes home, and under the tune the voices sing the whole
of 'Gira, gira', hidden (bars 37-44). Back in D a music box plays the song alone
and stops where Cecilia stopped, on C sharp, a semitone below home. Silence. The
nylon guitar gives it the missing note, and the loop begins again.

Sound sources:
- score/guitarra.py, the plucked-string model of the guitar notebook
  (musical_theory_program/public/guitarra-sintesis.js), for the nylon guitar,
  the warm electric lead and the twelve-string ostinato;
- additive synthesis for the pad and the GR-300 style guitar synth;
- FluidR3 GM (Frank Wen) through FluidSynth for piano, voices, music box,
  bass and brushes, and MuseScore_General for the string sections.
Performance rules follow docs/fraseo_humano.md of the notebook (KTH rules,
laid-back timing, slides into phrases, hammer-ons, late vibrato).
"""
import subprocess
import tempfile
from pathlib import Path

import numpy as np
from scipy import signal
from scipy.io import wavfile

import guitarra as gt

RATE = gt.RATE
DEST = Path(__file__).resolve().parents[1] / 'public' / 'ost'
BANK = '/usr/share/sounds/sf2/FluidR3_GM.sf2'
STRINGS = '/usr/share/sounds/sf3/MuseScore_General.sf3'
# First bars of the last chorus, the return to D, the music box and the last bar.
LIFT, HOME, BOX, LAST = 37, 45, 47, 55
BPM = 84
TAU = 2 * np.pi

# Bass and upper voices. No minor second (or its compounds) against the tunes.
V = {
    'D69': (38, [57, 59, 64, 66]), 'Dmaj9': (38, [54, 57, 61, 64]),
    'Gmaj9/D': (38, [55, 59, 62, 66, 69]), 'Gmaj9': (31, [55, 59, 62, 66, 69]),
    'Bm11': (35, [50, 54, 57, 64]), 'Bm/A': (33, [54, 59, 62, 66]),
    'Bbmaj7': (34, [53, 62, 65, 69]), 'Bbmaj9': (34, [57, 60, 62, 65]),
    'G/A': (33, [55, 59, 62, 64]), 'A7sus': (33, [55, 59, 62, 64]),
    'Em9': (40, [55, 59, 62, 66]), 'F#m7': (42, [57, 61, 64, 66]),
    'D/C#': (37, [57, 62, 64, 66]), 'D/F#': (42, [57, 62, 64, 66]),
    # In the tunnel the Bb of Gm stays in the tune, so the held A can be its ninth.
    'Gm11': (31, [53, 60, 62, 65]), 'Ebmaj9': (39, [51, 55, 62, 65]),
    'A/C#': (37, [57, 61, 64, 69]),
    'Cmaj9': (36, [55, 59, 62, 64]), 'Gm6': (31, [55, 58, 62, 64]),
    'Aadd9': (45, [59, 61, 64, 69]), 'Gmaj9#11': (43, [55, 59, 61, 66]),
    # Open chords under the music box leave room for its G.
    'D5': (38, [57, 62, 64]), 'D5/C#': (37, [57, 64, 66]),
}
# The last chorus is the same eight chords a minor third higher.
V.update({'+' + name: (bass + 3, [n + 3 for n in notes]) for name, (bass, notes) in list(V.items())})
V['Fopen'] = (41, [60, 62, 65, 67])
# One entry per bar: (beat, chord, bass override). Sections: intro 1-4, A 5-12,
# A' 13-20, tunnel 21-28, colours 29-36, last chorus 37-44, home 45-46, music box
# and silence 47-52, the missing note 53-55.
FORM = [
    [(0, 'D69')], [(0, 'Gmaj9/D')], [(0, 'Bm11')], [(0, 'Bbmaj7'), (2, 'G/A')],
    [(0, 'D69')], [(0, 'Gmaj9/D')], [(0, 'Bm11')], [(0, 'Em9'), (2, 'A7sus')],
    [(0, 'D69')], [(0, 'Gmaj9')], [(0, 'F#m7')], [(0, 'G/A')],
    [(0, 'D69')], [(0, 'D/C#'), (2, 'A/C#')], [(0, 'Bm11')], [(0, 'Bm/A')],
    [(0, 'Gmaj9')], [(0, 'D/F#')], [(0, 'Em9')], [(0, 'A7sus')],
    [(0, 'Bbmaj9')], [(0, 'Gm11')], [(0, 'Ebmaj9')], [(0, 'A7sus')],
    [(0, 'Bbmaj9')], [(0, 'Cmaj9')], [(0, 'Gm6')], [(0, 'G/A')],
    # The bass climbs by step under the colours: D E F# G A B G A.
    [(0, 'D69', 38)], [(0, 'Em9', 40)], [(0, 'D/F#', 42)], [(0, 'Gmaj9', 43)],
    [(0, 'Aadd9', 45)], [(0, 'Bm11', 47)], [(0, 'Gmaj9#11', 43)], [(0, 'G/A', 45), (2, '+G/A', 36)],
    # F major. The bass keeps climbing: F G A Bb C D Bb C.
    [(0, 'Fopen', 41)], [(0, '+Em9', 43)], [(0, '+D/F#', 45)], [(0, '+Gmaj9', 46)],
    [(0, '+Aadd9', 48)], [(0, '+Bm11', 50)], [(0, '+Gmaj9', 46)], [(0, '+G/A', 48)],
    [(0, 'Dmaj9')], [(0, 'Gmaj9/D')],
    [(0, 'D5')], [(0, 'D5/C#')], [(0, 'Bm11')], [(0, 'A7sus')], [(0, 'Gmaj9#11', 31)], [(0, 'Gmaj9#11', 31)],
    [(0, 'D69')], [(0, 'Gmaj9/D')], [(0, 'G/A')],
]
BARS = len(FORM)

# Tunes: bar -> (beat, beats, pitch, marks). d slide in from two frets below,
# h hammer-on or legato, s slide from the previous note, ~ late vibrato, < swell.
T3 = 1 / 3
MUSIC_BOX = {1: [(.5, 1, 78, ''), (1.5, .5, 76, ''), (2, 1, 74, ''), (3.25, 2, 69, '')],
             # 'Subela al...': the next note of her song is the one the tunnel denies.
             24: [(2, .5, 74, ''), (2.5, .5, 76, ''), (3, 1, 78, '')],
             47: [(0, 1.5, 78, ''), (1.5, .5, 69, ''), (2, 1.5, 79, ''), (3.5, .5, 69, '')],
             48: [(0, .5, 76, ''), (.5, 2.5, 81, ''), (3, 1, 78, '')],
             49: [(0, .5, 78, ''), (.5, .5, 76, ''), (1, 1, 74, ''), (2, 1, 78, ''), (3, .5, 76, ''), (3.5, .5, 74, '')],
             50: [(0, 2.5, 71, ''), (2.5, 1.5, 69, '')],
             51: [(0, .5, 74, ''), (.5, .5, 76, ''), (1, 1, 78, ''), (2, 3, 85, '')]}
# Cecilia's song in F, sung under the last chorus. Here it does reach its last note.
HIDDEN = {
    37: [(0, 1.5, 69, ''), (1.5, .5, 60, ''), (2, 1.5, 70, ''), (3.5, .5, 60, '')],
    38: [(0, .5, 67, ''), (.5, 2.5, 72, '~'), (3, 1, 69, '')],
    39: [(0, .5, 69, ''), (.5, .5, 67, ''), (1, 1, 65, ''), (2, 1, 69, ''), (3, .5, 67, ''), (3.5, .5, 65, '')],
    40: [(0, 2.5, 62, '~'), (2.5, 1.5, 60, '')],
    41: [(0, .5, 65, ''), (.5, .5, 67, ''), (1, 1, 69, ''), (2, 2, 76, '<')],
    42: [(0, 1, 77, ''), (1, 1, 74, ''), (2, 1, 72, ''), (3, 1, 69, '')],
    43: [(0, .5, 67, ''), (.5, .5, 69, ''), (1, .5, 70, ''), (1.5, .5, 69, ''), (2, 1, 67, ''), (3, 1, 65, '')],
    44: [(0, 4, 67, '~<')],
}
NYLON = {3: [(0, 1.5, 66, 'd'), (1.5, .5, 64, 'h'), (2, 1, 62, ''), (3, 3, 57, '~')],
         # The D that the music box did not reach.
         53: [(0, 2.5, 74, '~'), (2.5, .5, 71, ''), (3, 1, 69, 'h')], 54: [(0, 3.6, 66, '~')]}
MOTIF = [(0, 1.5, 78, 'd'), (1.5, .5, 76, 'h'), (2, 1, 74, '')]
ELECTRIC = {
    5: MOTIF + [(3, 3, 69, '~')],
    6: [(3, T3, 71, ''), (3 + T3, T3, 73, 'h'), (3 + 2 * T3, T3 + 1.5, 74, 'h')],
    7: [(1.5, .5, 76, 'h'), (2, 2, 78, '~')],
    8: [(0, 3.5, 76, '~')],
    9: MOTIF + [(3, 2.5, 69, '~')],
    10: [(1.5, .5, 71, ''), (2, 1, 74, ''), (3, 2, 76, '')],
    11: [(1, .5, 78, 'h'), (1.5, 2.5, 81, 's~')],
    12: [(0, 1.5, 79, ''), (1.5, .5, 78, 'h'), (2, 2, 76, '~')],
    13: MOTIF + [(3, 3, 69, '~')],
    14: [(2, .5, 71, ''), (2.5, 3, 73, 'h~')],
    15: [(1.5, .5, 76, 'h'), (2, 2, 78, '~')],
    16: [(0, 3.5, 76, '~')],
    17: MOTIF + [(3, 2.5, 69, '~')],          # the same four notes over Gmaj9
    18: [(1.5, .5, 71, ''), (2, 1, 74, ''), (3, 2, 76, '')],
    19: [(1, .5, 78, 'h'), (1.5, 1.5, 81, 's~'), (3, 2.5, 83, '~')],
    20: [(1.5, .5, 81, 'h'), (2, 1.5, 79, '~')],
    # Tunnel: the grey motif, F natural, over borrowed chords.
    21: [(0, 1.5, 77, 'd'), (1.5, .5, 76, 'h'), (2, 1, 74, ''), (3, 3, 69, '~')],
    22: [(3, .5, 70, ''), (3.5, .5, 72, 'h')],
    23: [(0, 2, 74, '~'), (2, .5, 72, ''), (2.5, .5, 70, 'h'), (3, 3, 69, '~')],
}
SYNTH = {
    25: [(0, 1.5, 77, 'd'), (1.5, .5, 79, 'h'), (2, 2, 81, '~<')],
    26: [(0, 1.5, 79, 'd'), (1.5, .5, 81, 'h'), (2, 2, 83, '~<')],
    27: [(0, 2, 82, '~'), (2, 1, 81, 'h'), (3, 1, 79, 'h')],
    28: [(0, 3, 81, '~<'), (3, T3, 69, ''), (3 + T3, T3, 74, 'h'), (3 + 2 * T3, T3, 76, 'h')],
    # Colours: the F sharp is back and the A no longer waits.
    29: [(0, 1.5, 78, ''), (1.5, .5, 76, 'h'), (2, 1, 74, 'h'), (3, .5, 69, ''), (3.5, .5, 71, 'h')],
    30: [(0, 1.5, 74, ''), (1.5, .5, 76, 'h'), (2, 1, 78, 'h'), (3, 2, 81, '~')],
    31: [(1, .5, 83, 'h'), (1.5, .5, 81, 'h'), (2, 2, 78, '~')],
    32: [(0, .5, 76, ''), (.5, .5, 78, 'h'), (1, 1, 81, 'h'), (2, 2, 83, '~<')],
    33: [(0, 1.5, 85, ''), (1.5, .5, 83, 'h'), (2, 1, 81, 'h'), (3, 1, 76, '')],
    34: [(0, 2.5, 86, '~<'), (2.5, .5, 85, 'h'), (3, .5, 83, 'h'), (3.5, .5, 81, 'h')],
    35: [(0, 1.5, 83, ''), (1.5, .5, 81, 'h'), (2, 1, 78, 'h'), (3, 1, 76, '')],
    36: [(0, 1.5, 78, ''), (1.5, .5, 76, 'h'), (2, 1, 74, 'h'), (3, 1, 69, '<')],
}
for bar in range(29, 36):
    SYNTH[bar + 8] = [(beat, beats, pitch + 3, marks) for beat, beats, pitch, marks in SYNTH[bar]]
SYNTH[44] = [(0, 1.5, 81, ''), (1.5, .5, 79, 'h'), (2, 1, 77, 'h'), (3, 1, 79, 'h')]
SYNTH[45] = [(0, 5.5, 81, 'h~')]

# Rubato: (bar, beat, tempo factor). The intro breathes, the A arrives late,
# phrase ends broaden and bar 28 holds for about four seconds, like the long exposure.
TEMPO = [
    (1, 0, .76), (1, 2, .82), (1, 3, .66), (1, 3.6, .74), (2, 1, .8), (2, 3.5, .74),
    (3, 0, .8), (3, 2.4, .72), (3, 3.4, .76), (4, 1, .8), (4, 2.5, .86), (4, 3.8, .95),
    (5, 0, 1), (7, 2, 1.012), (8, 2.5, .975), (8, 3.9, .99), (11, 1.5, 1.015), (12, 2.5, .965),
    (13, 0, 1), (15, 2, 1.01), (16, 2.5, .98), (17, 0, 1), (19, 2, 1.018), (20, 2.5, .955),
    (21, 0, .96), (23, 0, .975), (24, 1, .92), (24, 3.5, .94), (25, 0, .975), (26, 2, .99),
    (27, 2, .985), (27, 3.8, .9), (28, .3, .74), (28, 2.2, .6), (28, 3, .72), (28, 3.9, .9),
    (29, 0, 1), (31, 0, 1.008), (33, 0, 1.02), (34, 1, 1.02), (35, 2, 1), (36, 1.5, .965),
    (36, 3.6, .9), (37, 0, 1), (39, 0, 1.015), (41, 0, 1.025), (42, 1, 1.02), (43, 2, 1), (44, 1.5, .95),
    (44, 3.6, .8), (45, 0, .84), (46, 0, .8), (46, 3.5, .74), (47, 0, .86), (48, 3, .84), (49, 2, .86), (50, 3, .78),
    (51, 0, .8), (51, 2, .72), (52, 0, .66), (52, 3.6, .6), (53, 0, .7), (54, 1, .68), (55, 0, .7), (55, 3.9, .66),
]


def build_clock():
    grid = np.arange(0, BARS * 4 + 1e-9, 1 / 96)
    pts = sorted(((b - 1) * 4 + beat, f) for b, beat, f in TEMPO)
    xs, fs = map(np.array, zip(*pts))
    k = np.clip(np.searchsorted(xs, grid) - 1, 0, len(xs) - 2)
    u = np.clip((grid - xs[k]) / (xs[k + 1] - xs[k]), 0, 1)
    factor = fs[k] + (fs[k + 1] - fs[k]) * (1 - np.cos(np.pi * u)) / 2
    factor = np.where(grid < xs[0], fs[0], np.where(grid > xs[-1], fs[-1], factor))
    seconds = np.concatenate([[0], np.cumsum(60 / (BPM * factor[:-1]) / 96)])
    return grid, seconds


GRID, SECONDS = build_clock()
LENGTH = SECONDS[-1]
N = int(round(LENGTH * RATE))


def at(bar, beat=0.):
    return float(np.interp((bar - 1) * 4 + beat, GRID, SECONDS))


def span(bar, beat, beats):
    return at(bar, beat + beats) - at(bar, beat)


def chord_at(bar, beat):
    current = None
    for entry in FORM[bar - 1]:
        if entry[0] <= beat + 1e-9:
            current = entry
    name = current[1]
    bass = current[2] if len(current) > 2 else V[name][0]
    return name, bass, V[name][1]


def segments():
    """(bar, beat, beats, chord name, bass, voicing) for every chord."""
    out = []
    for b, entries in enumerate(FORM, 1):
        for k, entry in enumerate(entries):
            end = entries[k + 1][0] if k + 1 < len(entries) else 4
            name = entry[1]
            bass = entry[2] if len(entry) > 2 else V[name][0]
            out.append((b, entry[0], end - entry[0], name, bass, V[name][1]))
    return out


# ---------------------------------------------------------------- performance
def gauss(rng, sd, limit):
    return float(np.clip(rng.normal(0, sd), -limit, limit))


def expressive(tune, rng, lift=lambda bar: 0., ring=1.12):
    """KTH-style dynamics and laid-back timing for one tune, after interpretacion.js."""
    notes = sorted(((bar - 1) * 4 + beat, beats, pitch, marks, bar, beat)
                   for bar, items in tune.items() for beat, beats, pitch, marks in items)
    phrases, current = [], []
    for k, n in enumerate(notes):
        if current:
            prev = notes[k - 1]
            if n[0] - (prev[0] + prev[1]) > .05 or prev[1] >= 2:
                phrases.append(current)
                current = []
        current.append(n)
    phrases.append(current)
    out = []
    for phrase in phrases:
        pitches = [n[2] for n in phrase]
        lo, hi = min(pitches), max(pitches)
        for k, (pos, beats, pitch, marks, bar, beat) in enumerate(phrase):
            contour = (pitch - lo) / (hi - lo) if hi > lo else .5
            frac = beat % 1
            weight = 2 if beat == 0 else 1 if beat == 2 else 0 if frac < 1e-6 else -1 if abs(frac - .5) < 1e-6 else -2
            vel = .6 + {2: .06, 1: .03, 0: 0, -1: -.04, -2: -.07}[weight] + .1 * contour - .05
            length = .97
            if beats < .5:
                vel -= .04
                length = .9
            if k == 0 and out:
                vel += .03
            final = k == len(phrase) - 1
            if final:
                vel -= .05
                length = ring if beats >= 1 else .85
            vel += lift(bar)
            # Behind the beat: a little later on weak eighths and triplets.
            late = .006 if frac < 1e-6 else .008 if abs(frac - .5) < 1e-6 else .011
            start = at(bar, beat) + late + gauss(rng, .004, .01)
            out.append(dict(start=start, end=at(bar, beat + beats), length=length,
                            pitch=pitch, vel=float(np.clip(vel, .2, .95)), marks=marks,
                            bar=bar, beats=beats, pos=pos))
    for a, b in zip(out, out[1:]):
        a['next'] = b['start']
    out[-1]['next'] = None
    return out


def cents_curve(n, count, prev_pitch=None):
    """Slides, slide-ins and a late, slightly irregular vibrato on one note."""
    t = np.arange(count) / RATE
    c = np.zeros(count)
    if 'd' in n['marks']:
        c += np.where(t < .035, -200, np.where(t < .075, -100, 0))
    if 's' in n['marks'] and prev_pitch is not None:
        frets = prev_pitch - n['pitch']
        steps = abs(frets)
        for k in range(steps):
            c += np.where(t < .12 * (k + .5) / steps, np.sign(frets) * 100, 0)
    c = signal.lfilter([1 - np.exp(-1 / (.004 * RATE))], [1, -np.exp(-1 / (.004 * RATE))], c, zi=[c[0] * np.exp(-1 / (.004 * RATE))])[0]
    dur = n['end'] - n['start']
    if '~' in n['marks'] or dur > 1.1:
        delay = min(.45, .35 * dur) + .08
        rate = 5.1 + .4 * np.sin(TAU * .23 * t)
        phase = np.cumsum(TAU * rate / RATE)
        depth = np.clip((t - delay) / .35, 0, 1) * 13
        c += depth * (1 - np.cos(phase))
    return c


def fade(x, start, length):
    """Release a rendered note over length samples from start."""
    if start >= len(x):
        return x
    x = x[:start + length].copy()
    k = len(x) - start
    x[start:] *= np.cos(np.linspace(0, np.pi / 2, k)) ** 2
    return x


class Tape:
    """A stereo track of the loop length; anything past the end wraps to bar 1."""
    def __init__(self):
        self.x = np.zeros((N, 2))

    def add(self, seconds, mono, pan=0., gain=1.):
        if mono.ndim == 1:
            mono = mono[:, None] * np.sqrt([(1 - pan) / 2, (1 + pan) / 2]) * np.sqrt(2)
        start = int(round(seconds * RATE)) % N
        mono = mono * gain
        while len(mono):
            room = min(N - start, len(mono))
            self.x[start:start + room] += mono[:room]
            mono = mono[room:]
            start = 0


def guitar_line(notes, timbre, tape, pan, rng):
    prev = None
    for k, n in enumerate(notes):
        legato = ('h' in n['marks'] or 's' in n['marks']) and prev is not None
        raw = gt.pulsar(n['pitch'], .3 + .65 * n['vel'], timbre, ligado=legato, variante=k % 2)
        curve = cents_curve(n, len(raw), prev['pitch'] if prev else None)
        x = gt.curvar(raw, curve)
        stop = n['start'] + (n['end'] - n['start']) * n['length']
        if n['next'] is not None and n['next'] - n['start'] < (stop - n['start']) + .25:
            stop = min(stop, n['next'] + .012)
        x = fade(x, int((stop - n['start']) * RATE), int(.06 * RATE))
        tape.add(n['start'], x, pan)
        prev = n


def twelve_string(tape, rng):
    """3+3+2 arpeggio, Nashville-like octave courses, letting the notes ring."""
    cache = {}

    def pluck(midi, vel, var):
        key = (midi, round(vel * 12), var)
        if key not in cache:
            cache[key] = gt.pulsar(midi, round(vel * 12) / 12, 'acustica', variante=var)
        return cache[key]
    pattern = [0, 2, 3, 1, 2, 3, 0, 2]
    for b, beat, beats, name, bass, voicing in segments():
        if b < 5 or b > HOME:
            continue
        upper = sorted(voicing)[-4:]
        if b == HOME:
            for k, m in enumerate(upper):
                s = at(b) + .028 * k + .004
                tape.add(s, fade(pluck(m, .5, 0), int(4.2 * RATE), int(.5 * RATE)), -.3 + .2 * k)
            continue
        sparse = 21 <= b <= 28
        for e in range(int(beat * 2), int((beat + beats) * 2)):
            if sparse and e not in (0, 3, 6):
                continue
            pitch = upper[pattern[e] % len(upper)]
            accent = e in (0, 3, 6)
            vel = (.52 if accent else .4) + rng.uniform(-.04, .04)
            vel *= .72 if b in (5, 6) else .8 if sparse else 1
            s = at(b, e / 2) + (.004 if e % 2 == 0 else .009) + gauss(rng, .003, .008)
            ring = min(at(b, beat + beats) + .15, s + (2.2 if sparse else 1.25)) - s
            note = fade(pluck(pitch, vel, e % 2), int(ring * RATE), int(.12 * RATE))
            tape.add(s, note, -.32, .9)
            # Octave course below the third string, unison course above it.
            course = pitch + 12 if pitch < 62 else pitch
            twin = fade(pluck(course, vel * .62, 1 - e % 2), int(ring * RATE), int(.12 * RATE))
            if course == pitch:
                twin = gt.curvar(twin, 3.5)
            tape.add(s + .006, twin, .36, .7)


# ------------------------------------------------------------------ synthesis
def table(f0, cutoff, square=0., size=4096):
    k = np.arange(1, int(min(60, 16000 / f0)) + 1)
    amp = (1 / k) / np.sqrt(1 + (k * f0 / cutoff) ** 4) * (1 + square * (k % 2))
    x = np.arange(size) / size
    wave = (amp[:, None] * np.sin(TAU * k[:, None] * x)).sum(axis=0)
    return np.r_[wave, wave[0]] / np.abs(wave).max()


def oscillator(wave, freq):
    phase = np.cumsum(freq / RATE) % 1
    return np.interp(phase * (len(wave) - 1), np.arange(len(wave)), wave)


def pad(tape, rng):
    """Warm detuned pad. Common tones sustain across the bar line."""
    brightness = lambda b: 760 if b <= 4 or b >= HOME else 1150 if b <= 20 else 700 if b <= 27 else 950 if b == 28 else 1700 if b < LIFT else 2000
    level = lambda b: .36 if b <= 4 else .46 if b <= 20 else .4 if b <= 28 else .5 if b < HOME else .42 if b < BOX else .3 if b <= 52 else .42
    segs = segments()
    # Where the bass is absent or sparse, the pad also holds the bass an octave up.
    sounding = [s[5] + ([s[4] + 12] if s[0] <= 4 or 21 <= s[0] <= 28 or s[0] >= HOME else []) for s in segs]
    for i, seg in enumerate(segs):
        for n in sounding[i]:
            if i and n in sounding[i - 1]:
                continue
            end = i + 1
            while end < len(segs) and n in sounding[end]:
                end += 1
            b, beat = seg[0], seg[1]
            stop_seg = segs[end - 1]
            start = at(b, beat) - .18
            stop = at(stop_seg[0], stop_seg[1] + stop_seg[2]) - .05
            dur = stop - start
            t = np.arange(int((dur + 1.6) * RATE)) / RATE
            env = np.sin(np.clip(t / .9, 0, 1) * np.pi / 2) ** 2
            env *= np.cos(np.clip((t - dur) / 1.6, 0, 1) * np.pi / 2) ** 2
            f = gt.hz(n)
            wave = table(f, brightness(b) * (f / 220) ** .3)
            out = np.zeros((len(t), 2))
            for cents, p in ((-7, -.7), (0, 0), (6.5, .7)):
                drift = 2.2 * np.sin(TAU * rng.uniform(.07, .16) * t + rng.uniform(0, TAU))
                x = oscillator(wave, f * 2 ** ((cents + drift) / 1200)) * env
                out += x[:, None] * np.sqrt([(1 - p) / 2, (1 + p) / 2])
            gain = .05 * level(b) * (1.25 if n < 50 else 1)
            tape.add(start, out, gain=gain)


def gr_synth(notes, tape, rng):
    """Guitar synth in the GR-300 manner: a tracked, horn-like saw with a filter bloom."""
    prev = None
    for n in notes:
        start = n['start']
        stop = n['start'] + (n['end'] - n['start']) * n['length']
        if n['next'] is not None:
            stop = min(stop, n['next'] + .02)
        dur = max(.08, stop - start)
        t = np.arange(int((dur + .25) * RATE)) / RATE
        f = gt.hz(n['pitch'])
        legato = prev is not None and 'h' in n['marks'] and start - prev_stop < .05
        cents = np.zeros(len(t))
        if legato:
            cents += 100 * (prev['pitch'] - n['pitch']) * np.exp(-t / .028)
        else:
            cents += -22 * np.exp(-t / .045) + ('d' in n['marks']) * -180 * np.exp(-t / .07)
        if '~' in n['marks']:
            delay = min(.5, .3 * dur)
            phase = np.cumsum(TAU * (5.3 + .3 * np.sin(TAU * .3 * t)) / RATE)
            cents += np.clip((t - delay) / .45, 0, 1) * 17 * np.sin(phase)
        freq = f * 2 ** (cents / 1200)
        bright = oscillator(table(f, 6.5 * f, .35), freq)
        dark = oscillator(table(f, 2.4 * f, .35), freq)
        bloom = .3 + .7 * np.exp(-t / .22)
        if '<' in n['marks']:
            bloom += .45 * np.clip(t / dur, 0, 1) ** 1.5
        tone = dark + (bright - dark) * np.clip(bloom, 0, 1)
        tone += .45 * oscillator(table(f, 3.4 * f), freq * 2 ** (6 / 1200))
        env = np.clip(t / (.006 if legato else .016), 0, 1)
        env *= .84 + .16 * np.exp(-t / .3)
        if '<' in n['marks']:
            env *= 1 + .24 * np.clip(t / dur, 0, 1)
        env *= np.cos(np.clip((t - dur) / .09, 0, 1) * np.pi / 2) ** 2
        tape.add(start, tone * env * (.45 + .6 * n['vel']) * .16, .06)
        prev, prev_stop = n, stop


def cymbal_swell(tape, rng):
    for bar, beat in ((28, 0), (44, 2)):
        cymbal(tape, rng, at(bar, beat), at(bar + 1, 0) - .02)


def cymbal(tape, rng, s, e):
    t = np.arange(int((e - s) * RATE)) / RATE
    noise = rng.normal(size=(len(t), 2))
    noise = signal.sosfilt(signal.butter(2, [2600, 11000], 'bandpass', fs=RATE, output='sos'), noise, axis=0)
    shimmer = 1 + .25 * np.sin(TAU * 7 * t)[:, None]
    env = (t / t[-1]) ** 2.6
    env *= 1 - np.clip((t - t[-1] + .03) / .03, 0, 1)
    tape.add(s, noise * shimmer * env[:, None] * .05)


# -------------------------------------------------------------------- FluidR3
def varlen(n):
    out = [n & 0x7f]
    n >>= 7
    while n:
        out.insert(0, (n & 0x7f) | 0x80)
        n >>= 7
    return bytes(out)


def write_midi(path, events, tail):
    """Format 0, one tick per millisecond. events: (seconds, priority, bytes)."""
    events = sorted(events, key=lambda e: (round(e[0] * 1000), e[1]))
    data = bytearray(b'\x00\xff\x51\x03\x0f\x42\x40')
    last = 0
    for seconds, _, msg in events:
        tick = max(0, int(round(seconds * 1000)))
        data += varlen(tick - last) + msg
        last = tick
    data += varlen(int(tail * 1000)) + b'\xb0\x79\x00' + b'\x00\xff\x2f\x00'
    Path(path).write_bytes(b'MThd' + (6).to_bytes(4, 'big') + b'\x00\x00\x00\x01\x03\xe8'
                           + b'MTrk' + len(data).to_bytes(4, 'big') + bytes(data))


class Stem:
    def __init__(self):
        self.events = []

    def setup(self, ch, program, pan=64, volume=110):
        self.events += [(0, 0, bytes([0xc0 | ch, program])), (0, 0, bytes([0xb0 | ch, 10, pan])),
                        (0, 0, bytes([0xb0 | ch, 7, volume])), (0, 0, bytes([0xb0 | ch, 11, 127]))]

    def note(self, ch, seconds, dur, pitch, vel):
        vel = int(np.clip(round(vel), 1, 127))
        self.events.append((seconds + .05, 2, bytes([0x90 | ch, pitch, vel])))
        self.events.append((seconds + .05 + max(.03, dur), 1, bytes([0x80 | ch, pitch, 0])))

    def cc(self, ch, seconds, control, value):
        self.events.append((seconds + .05, 0, bytes([0xb0 | ch, control, int(np.clip(value, 0, 127))])))

    def render(self, folder, name, gain=.5, bank=BANK):
        mid, wav = Path(folder) / (name + '.mid'), Path(folder) / (name + '.wav')
        write_midi(mid, self.events, 7)
        subprocess.run(['fluidsynth', '-ni', '-q', '-r', str(RATE), '-g', str(gain), '-R', '0', '-C', '0',
                        '-F', str(wav), bank, str(mid)], check=True)
        rate, x = wavfile.read(wav)
        assert rate == RATE and np.abs(x).max() < 32700, (name, np.abs(x).max())
        tape = Tape()
        tape.add(-.05, x.astype('f') / 32768)
        return tape


def piano(stem, rng):
    stem.setup(0, 0, 58, 112)

    def roll(bar, beat, pitches, vel, dur=None, spread=.022):
        s = at(bar, beat) + .004
        d = dur if dur is not None else span(bar, beat, 3.5)
        for k, p in enumerate(sorted(pitches)):
            stem.note(0, s + k * spread + gauss(rng, .003, .006), d - k * spread, p, vel - 3 * k + rng.uniform(-3, 3))
    roll(2, 1, [67, 71, 74, 78], 38, span(2, 1, 3), .045)
    roll(4, 0, [65, 69, 74], 34, span(4, 0, 2), .05)
    roll(4, 2, [67, 71, 74, 76], 36, span(4, 2, 2.2), .05)
    roll(8, 2.5, [67, 71, 74], 44, span(8, 2.5, 1.4))
    roll(12, 2.5, [67, 71, 74], 46, span(12, 2.5, 1.5))
    # In A' the piano sings her phrase back while she holds the A.
    for bar in (14, 18):
        for beat, beats, pitch, v in ((0, .5, 78, 50), (.5, .5, 76, 43), (1, .9, 74, 45)):
            stem.note(0, at(bar, beat) + .012 + gauss(rng, .004, .008), span(bar, beat, beats), pitch, v)
    for bar in (15, 16, 19, 20):
        _, _, voicing = chord_at(bar, 0)
        roll(bar, 0, [p + 12 for p in voicing if p + 12 <= 72], 42, span(bar, 0, 1.8), .03)
    for bar in range(21, 28):
        _, _, voicing = chord_at(bar, 0)
        roll(bar, 0, [p + 12 for p in voicing if p + 12 <= 74], 44 + 2 * (bar - 21), span(bar, 0, 3.6), .04)
    roll(28, 0, [67, 71, 74, 76], 52, span(28, 0, 3.8), .06)
    for bar in range(29, HOME):
        _, _, voicing = chord_at(bar, 0)
        chord = [p + 12 for p in voicing if p + 12 <= 76]
        for beat, v, beats in ((0, 60, 1.3), (1.5, 50, 1.3), (3, 54, .9)):
            roll(bar, beat, chord, v + min(10, bar - 29), span(bar, beat, beats), .012)
    roll(HOME, 0, [50, 66, 69, 73, 76], 58, span(HOME, 0, 7), .05)
    roll(53, 0, [50, 57, 64, 66], 40, span(53, 0, 4), .06)
    roll(LAST, 0, [67, 71, 74, 76], 32, span(LAST, 0, 4), .07)


def bass(stem, rng):
    stem.setup(1, 33, 64, 118)
    note = lambda s, d, p, v: stem.note(1, s + gauss(rng, .003, .007), d, p, v + rng.uniform(-4, 4))
    note(at(4, 2), span(4, 2, 2.1), 33, 70)
    segs = segments()
    for i, (b, beat, beats, name, root, _) in enumerate(segs):
        nxt = segs[i + 1][4] if i + 1 < len(segs) else 38
        if 5 <= b <= 20 or 29 <= b < HOME:
            light = b <= 8
            for e in range(int(beat * 2), int((beat + beats) * 2)):
                if light and e not in (0, 3, 4, 6, 7):
                    continue
                pitch = root
                if e % 2 and nxt != root and (beat + beats) * 2 - e == 1 and int((beat + beats) * 2) == 8:
                    pitch = nxt + (1 if nxt < root else -1)
                if b >= 29 and e == 5:
                    pitch = root + 12
                accent = {0: 96, 3: 86, 6: 84}.get(e, 62)
                accent -= 10 if light else 0
                note(at(b, e / 2) + .002, span(b, e / 2, .44), pitch, accent + (6 if b >= 29 else 0))
        elif 21 <= b <= 27:
            for beat2 in (0, 2):
                note(at(b, beat2), span(b, beat2, 1.9), root, 72 if beat2 == 0 else 62)
        elif b == 28:
            note(at(b, 0), span(b, 0, 3.9), 33, 78)
        elif b == HOME:
            note(at(b, 0), span(b, 0, 3.4), 38, 92)
        elif b == LAST:
            note(at(b, 0), span(b, 0, 4.2), 33, 58)


def drums(stem, rng):
    stem.setup(9, 40, 64, 104)
    hit = lambda s, p, v: stem.note(9, s + gauss(rng, .0025, .006), .2, p, v + rng.uniform(-5, 5))
    hit(at(4, 2), 40, 38)
    for b in range(5, HOME):
        if 21 <= b <= 28:
            hit(at(b, 0), 40, 40 + (b - 21) * 2)
            if b >= 25 and b < 28:
                for q in range(4):
                    hit(at(b, q), 51, 34 + (b - 25) * 8 + (6 if q == 0 else 0))
            elif b < 28:
                hit(at(b, 0), 51, 34)
            continue
        strong = b >= 29
        grow = 0 if b < 9 else 4 if b < 17 else 8
        for s16 in range(16):
            pos = s16 / 4
            v = (52, 26, 38, 28)[s16 % 4] + (14 if s16 in (0, 6, 12) else 0) + grow + (10 if strong else 0)
            hit(at(b, pos) + (0 if s16 % 2 == 0 else .004), 38, v * (.75 if b in (5, 6) else 1))
        for q in (1, 3):
            hit(at(b, q), 39, 48 + grow + (12 if strong else 0))
            hit(at(b, q), 44, 36 + (8 if strong else 0))
        for pos, v in ((0, 60), (1.5, 44), (3, 40)):
            hit(at(b, pos), 36, v + (14 if strong else 0))
        if b >= 17:
            for q in range(4):
                hit(at(b, q), 51, (46 if q == 0 else 38) + (14 if strong else 0))
        if b in (12, 20):
            for pos, v in ((3, 50), (3.5, 56), (3.75, 62)):
                hit(at(b, pos), 39, v)
    for b, v in ((29, 76), (33, 62), (37, 88), (41, 74)):
        hit(at(b, 0), 49, v)
    for bar in (36, 44):
        for k, (pos, tom) in enumerate(((2, 50), (2.5, 48), (3, 47), (3.5, 45), (3.75, 43))):
            hit(at(bar, pos), tom, 58 + 4 * k)
    hit(at(HOME, 0), 49, 92)
    hit(at(HOME, 0), 36, 84)


def string_section(stem, hidden, rng):
    """Strings enter in the second half of the colours and carry the last chorus."""
    for ch, bank, pan in ((5, 0, 64), (6, 20, 44), (7, 40, 84)):
        stem.events += [(0, 0, bytes([0xb0 | ch, 0, bank]))]
        stem.events += [(0, 1, bytes([0xc0 | ch, 49])), (0, 1, bytes([0xb0 | ch, 10, pan]))]
    for b, beat, beats, _, bass_, voicing in segments():
        if 33 <= b <= 46:
            for p in voicing:
                stem.note(5, at(b, beat) - .06 + rng.uniform(0, .03), span(b, beat, beats) + .1, p, 64)
        if LIFT <= b < HOME:
            stem.note(7, at(b, beat) - .05, span(b, beat, beats) + .06, bass_, 76)
    for n in hidden:
        stem.note(6, n['start'] - .05, n['end'] - n['start'] + .1, n['pitch'] + 12, 58 + 42 * n['vel'])
        stem.note(7, n['start'] - .05, n['end'] - n['start'] + .1, n['pitch'], 64 + 44 * n['vel'])
    for k in range(int(at(33) * 20), int(at(47) * 20)):
        s = k / 20
        rise = np.interp(s, [at(33), at(36), at(37), at(41), at(44, 2), at(45), at(46), at(47)], [34, 74, 96, 110, 122, 100, 70, 24])
        for ch in (5, 6, 7):
            stem.cc(ch, s, 11, rise)


def voices(stem, synth_notes, lead_notes, hidden, rng):
    """Wordless voices: in unison with the guitar in A', a chord that swells in the
    tunnel, and an octave under the guitar synth in the colours."""
    stem.setup(2, 53, 76, 100)
    stem.setup(3, 52, 50, 96)
    for n in lead_notes:
        if 17 <= n['bar'] <= 20 and n['beats'] >= .9:
            stem.note(2, n['start'] + .03, n['end'] - n['start'] + .1, n['pitch'], 58 + 30 * n['vel'])
    for b in range(25, 29):
        _, _, voicing = chord_at(b, 0)
        for p in voicing[1:]:
            stem.note(3, at(b, 0) + .02 + rng.uniform(0, .03), span(b, 0, 4.02), p + 12, 66)
    for k in range(int(at(25) * 20), int(at(29) * 20)):
        s = k / 20
        stem.cc(3, s, 11, 50 + 77 * max(0., (s - at(25)) / (at(29) - at(25))) ** 1.4)
    stem.cc(3, at(29) + .1, 11, 127)
    for n in synth_notes:
        if 29 <= n['bar'] < LIFT and n['beats'] >= .5:
            stem.note(2, n['start'] + .02, n['end'] - n['start'] + .08, n['pitch'] - 12, 70 + 30 * n['vel'])
    for n in hidden:
        stem.note(2, n['start'] + .01, n['end'] - n['start'] + .1, n['pitch'], 84 + 36 * n['vel'])
        stem.note(3, n['start'] + .02, n['end'] - n['start'] + .1, n['pitch'], 62 + 30 * n['vel'])
    for p in (57, 61, 66):
        stem.note(3, at(HOME, 0) + .05, span(HOME, 0, 7.5), p + 12, 54)


def music_box(stem, rng):
    stem.setup(4, 10, 88, 110)
    for bar, items in MUSIC_BOX.items():
        for k, (beat, beats, pitch, _) in enumerate(items):
            stem.note(4, at(bar, beat) + gauss(rng, .004, .008), span(bar, beat, beats) + .6, pitch,
                      84 if pitch == 85 else (74, 62, 66, 56)[k % 4] - (8 if bar == 24 else 0))


# ------------------------------------------------------------------ mixing
def impulse(rt, delay, side, rng):
    """The stereo hall of espacio.py: darker late decay, early reflections, pre-delay."""
    t = np.arange(round(rt * RATE)) / RATE
    diffuse = rng.normal(size=t.size)
    dark = signal.sosfilt(signal.butter(2, 2700, fs=RATE, output='sos'), diffuse)
    tail = dark * 10 ** (-3 * t / rt) + (diffuse - dark) * 10 ** (-5.6 * t / rt)
    tail *= 1 - np.exp(-t / .027)
    tail /= np.linalg.norm(tail)
    for ms, level in zip(((3, 16, 29, 49) if side else (0, 12, 34, 43)), (.24, -.16, .13, .09)):
        tail[round(ms * .001 * RATE)] += level
    return np.pad(tail, (round(delay * .001 * RATE), 0))


def circular(x, ir):
    y = signal.oaconvolve(x, ir)
    out = y[:N].copy()
    rest = y[N:]
    while len(rest):
        out[:min(N, len(rest))] += rest[:N]
        rest = rest[N:]
    return out


def modulated(x, base, depth, rate, phase):
    idx = np.arange(N) - (base + depth * np.sin(TAU * rate * np.arange(N) / RATE + phase)) * RATE
    return np.interp(idx % N, np.arange(N), x, period=N)


def metheny_amp(tape, delays=(.357, .536), feedback=.28, wet=.17, chorus=.42):
    """Dark hollow-body tone with a slow stereo chorus and two delays."""
    mono = tape.x.mean(axis=1)
    mono = signal.sosfilt(signal.butter(2, 3600, fs=RATE, output='sos'), mono)
    b, a = peaking(260, 2.2, .9)
    mono = signal.lfilter(b, a, mono)
    left = mono + chorus * modulated(mono, .011, .0019, .61, 0)
    right = mono + chorus * modulated(mono, .016, .0023, .47, 1.7)
    out = np.stack([left, right], axis=1) / (1 + chorus)
    soft = signal.butter(1, 2500, fs=RATE, output='sos')
    for side, d in enumerate(delays):
        echo = np.zeros(N)
        signal_in = signal.sosfilt(soft, mono)
        g = 1.
        for k in range(1, 5):
            g *= feedback if k > 1 else 1
            echo += g * np.roll(signal_in, int(round(d * k * RATE)))
        out[:, side] += wet * echo
    return out


def peaking(f, gain_db, q):
    A = 10 ** (gain_db / 40)
    w = TAU * f / RATE
    alpha = np.sin(w) / (2 * q)
    b = [1 + alpha * A, -2 * np.cos(w), 1 - alpha * A]
    a = [1 + alpha / A, -2 * np.cos(w), 1 - alpha / A]
    return np.array(b) / a[0], np.array(a) / a[0]


def automation(points):
    """Gain curve from (bar, beat, gain) points, smooth in between."""
    xs = np.array([at(b, beat) for b, beat, _ in points])
    gs = np.array([g for *_, g in points])
    t = np.arange(N) / RATE
    return np.interp(t, xs, gs)[:, None]


def compose():
    rng = np.random.default_rng(1224)
    stems = {}
    lead = expressive(ELECTRIC, rng, lambda b: .04 if 13 <= b <= 20 else -.05 if b >= 21 else 0)
    synth = expressive(SYNTH, rng, lambda b: .02 * (b - 25) if b <= 28 else .1)
    nylon = expressive(NYLON, rng, lambda b: -.1 if b < 50 else .12, ring=1.9)    # the last note rings on
    hidden = expressive(HIDDEN, np.random.default_rng(61), lambda b: .08)

    tape = Tape()
    guitar_line(lead, 'electrica', tape, 0, rng)
    tape.x = np.stack([gt.amplificar(tape.x.mean(axis=1), 'electrica')] * 2, axis=1)
    stems['electric'] = metheny_amp(tape)

    tape = Tape()
    for group in (nylon[:4], nylon[4:]):
        for n in group:
            n['next'] = None if n is group[-1] else n['next']
        guitar_line(group, 'nilon', tape, -.15, rng)
    stems['nylon'] = np.stack([gt.amplificar(tape.x[:, i], 'nilon') for i in (0, 1)], axis=1)

    tape = Tape()
    twelve_string(tape, rng)
    stems['twelve'] = np.stack([gt.amplificar(tape.x[:, i], 'acustica') for i in (0, 1)], axis=1)

    tape = Tape()
    gr_synth(synth, tape, rng)
    stems['synth'] = metheny_amp(tape, (.357, .536), .3, .2, .55)

    tape = Tape()
    pad(tape, rng)
    stems['pad'] = tape.x

    tape = Tape()
    cymbal_swell(tape, rng)
    stems['swell'] = tape.x

    with tempfile.TemporaryDirectory() as folder:
        for name, writer, gain in (('piano', piano, .55), ('bass', bass, .5), ('drums', drums, .5),
                                   ('music_box', music_box, .5)):
            stem = Stem()
            writer(stem, rng)
            stems[name] = stem.render(folder, name, gain).x
        stem = Stem()
        voices(stem, synth, lead, hidden, rng)
        stems['voices'] = stem.render(folder, 'voices', .36).x * .45 / .36
        stem = Stem()
        string_section(stem, hidden, rng)
        stems['strings'] = stem.render(folder, 'strings', .4, STRINGS).x

    # Levels and sends. The bass and the brushes stay nearly dry.
    level = dict(electric=1.25, synth=1.3, nylon=.75, twelve=.24, pad=1., piano=2.6,
                 bass=1.05, drums=1.25, music_box=4.5, voices=1., swell=1.5, strings=1.45)
    send = dict(electric=.32, synth=.38, nylon=.3, twelve=.26, pad=.3, piano=.3,
                bass=.02, drums=.1, music_box=.5, voices=.5, swell=.4, strings=.4)
    ride = {
        'drums': automation([(1, 0, 1), (28, 0, 1), (29, 0, 1.12), (37, 0, 1.18), (44, 4, 1.18), (HOME, .5, 1)]),
        'pad': automation([(1, 0, 1), (51, 2, 1), (52, 0, .5), (52, 3.5, .22), (53, .5, 1), (LAST, 0, 1), (LAST, 3.8, .16), (LAST, 4, .12)]),
        'voices': automation([(1, 0, 1), (46, 0, 1), (47, 0, .4)]),
    }
    dry = np.zeros((N, 2))
    wet_in = np.zeros(N)
    for name, x in stems.items():
        x = x * level[name] * ride.get(name, 1)
        stems[name] = x
        dry += x
        wet_in += send[name] * x.mean(axis=1)
    wet_in = signal.sosfilt(signal.butter(2, [200, 6500], 'bandpass', fs=RATE, output='sos'), np.r_[wet_in[-RATE:], wet_in])[RATE:]
    out = dry.copy()
    for side in (0, 1):
        out[:, side] += .9 * circular(wet_in, impulse(2.9, 34, side, np.random.default_rng(1977 + side)))
    out = signal.sosfilt(signal.butter(2, 30, 'highpass', fs=RATE, output='sos'), np.r_[out[-RATE:], out], axis=0)[RATE:]
    # The engineer's hand on the master fader: a quiet beginning, a held breath in
    # the tunnel and the loudest bars in the colours.
    out *= automation([(1, 0, .62), (4, 2, .68), (5, 0, .82), (12, 3, .84), (13, 0, .9), (20, 3, .92),
                       (21, 0, .8), (24, 3, .78), (28, 3.5, 1.02), (29, 0, 1.06), (36, 3, 1.08),
                       (37, 0, 1.1), (41, 0, 1.16), (44, 3, 1.2), (HOME, 1, 1.02), (46, 3, .85),
                       (BOX, 0, .9), (52, 0, .9), (53, 0, 1.15), (54, 2, 1), (LAST, 4, .62)])
    return out, stems


def report(stems, out):
    """Section loudness of each stem in dB relative to the full mix."""
    marks = [(1, 'intro'), (5, 'A'), (13, "A'"), (21, 'tunnel'), (28, 'hold'), (29, 'colours'), (37, 'chorus'), (45, 'home'), (47, 'box'), (52, 'silence'), (53, 'D'), (56, '')]
    rms = lambda x: 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-9)
    edges = [(name, int(at(b) * RATE), int(at(nb) * RATE) if nb <= BARS else N)
             for (b, name), (nb, _) in zip(marks, marks[1:])]
    print('%-10s' % '' + ''.join('%9s' % e[0] for e in edges))
    print('%-10s' % 'mix' + ''.join('%9.1f' % rms(out[s:e]) for _, s, e in edges))
    for k, x in stems.items():
        print('%-10s' % k + ''.join('%9.1f' % (rms(x[s:e]) - rms(out[s:e])) for _, s, e in edges))


def master(out, folder):
    """Match the loudness of the other cues (about -16.7 LUFS) with a soft peak limiter."""
    probe = Path(folder) / 'probe.wav'
    wavfile.write(probe, RATE, (out / np.abs(out).max() * .5).astype('f'))
    text = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', probe, '-af', 'ebur128', '-f', 'null', '-'],
                          capture_output=True, text=True).stderr
    lufs = float(text.rsplit('I:', 1)[1].split('LUFS')[0])
    out = out / np.abs(out).max() * .5 * 10 ** ((-16.7 - lufs) / 20)
    ceiling = 10 ** (-1.6 / 20)
    knee = .7 * ceiling
    mag = np.abs(out)
    over = mag > knee
    out[over] = np.sign(out[over]) * (knee + (ceiling - knee) * np.tanh((mag[over] - knee) / (ceiling - knee)))
    # The MP3 encoder ticks when a file starts on a sounding wave.
    ramp = np.sin(np.linspace(0, np.pi / 2, RATE // 125))[:, None] ** 2
    out[:len(ramp)] *= ramp
    out[-len(ramp):] *= ramp[::-1]
    return out


if __name__ == '__main__':
    import sys
    out, stems = compose()
    report(stems, out)
    with tempfile.TemporaryDirectory() as tmp:
        out = master(out, tmp)
        wav = Path(tmp) / 'viaducto.wav'
        wavfile.write(wav, RATE, out.astype('f'))
        if '--stems' in sys.argv:
            folder = Path(sys.argv[sys.argv.index('--stems') + 1])
            for name, x in stems.items():
                wavfile.write(folder / (name + '.wav'), RATE, x.astype('f'))
        if '--wav' in sys.argv:
            wavfile.write(Path(sys.argv[sys.argv.index('--wav') + 1]), RATE, out.astype('f'))
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', wav, '-b:a', '192k',
                        '-metadata', 'title=Luz en el viaducto', '-metadata', 'album=El tren de Sainte-Lyre',
                        '-metadata', 'track=11', DEST / 'viaducto.mp3'], check=True)
    print('%.1f s, %d bars' % (LENGTH, BARS))
