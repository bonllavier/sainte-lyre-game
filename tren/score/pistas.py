"""The tracks heard inside the train. Run: python3 score/pistas.py [slug ...] [--stems dir]

One idea ties them together. Cecilia's song breaks off on the word 'tren', a semitone
below home. The pieces quote it and stop on that same note (in 'Una silla mas' it is the
letter that breaks off), and the note A stays in all of them with a different meaning. 'Sainte-Lyre' and 'Lo que estaba ahi'
are the only two that finish it.

Each function declares its form, its tunes, and then its layers.
"""
import sys

from scipy import signal

from orquesta import RATE, Song, midi

# Cecilia's song, an octave above her voice. WALTZ keeps her rhythm, SONG is in 4/4.
WALTZ = [
    'F#5:1 A4:.5 G5:1 A4:.5|E5:.5 A5:1.5~ F#5:1', 'F#5:.5 E5:.5 D5:.5 F#5:1 E5:.25 D5:.25|B4:2~ A4:1',
    'D5:.5 E5:.5 F#5:.5 C#6:1.5~|D6:.5 B5:.5 A5:1 F#5:1', 'E5:.25 F#5:.25 G5:.5 F#5:.5 E5:1 D5:.5|E5:2~ C#5:1',
    'F#5:1 A4:.5 G5:1 A4:.5|E5:.5 A5:1.5~ F#5:1', 'D5:.5 E5:.5 F#5:.5 E5:.5 A5:.5 F#5:.5|B5:2~ A5:1',
    'D5:.25 E5:.25 F#5:.5 A5:.5 C#6:1.5~|D6:1 B5:1 A5:1']
STOP = 'D5:.5 E5:.5 F#5:.5 C#6:1.5~'
SONG = ['F#5:1.5 A4:.5 G5:1.5 A4:.5|E5:.5 A5:2.5~ F#5:1', 'F#5:.5 E5:.5 D5:1 F#5:1 E5:.5 D5:.5|B4:2.5~ A4:1.5',
        'D5:.5 E5:.5 F#5:1 C#6:2~', 'D5:.5 E5:.5 F#5:.5 E5:.5 A5:1 F#5:1|B5:2.5~ A5:1.5']
GROOVE = {38: '5242533252425232', 39: '....5.......5...', 44: '....4.......4...', 36: '6.....4.....3...'}


def tune(s, bar, text, up=0, clear=True, beat=0.):
    """A tune with its bar lines checked."""
    for k, part in enumerate(text.split('|')):
        total = sum(float(x.split(':')[1].rstrip('dhs~<')) for x in part.split())
        assert beat or abs(total - s.meters[bar - 1 + k]) < 1e-6, (s.slug, bar + k, part, total)
    return s.line(bar, text, beat, up, clear)


def anden():
    """Two strangers and a ring of keys. The question is asked alone, the train answers."""
    verse = 'Gmaj9|D/F#|Em9|Bm7|Cmaj9|G/B|Am9|D9sus'
    s = Song('anden', 'Correo de Zúrich', 1, '|'.join([
        'Gmaj9|Em9|Cmaj9|D9sus', verse, verse, 'Ebmaj9|F69|Dm9|Bbmaj9|Ebmaj9|F69|Am9|D9sus', verse,
        'G5|D/F#|Cmaj7#11|D9sus']), 88,
        [(1, 0, .84), (4, 0, .86), (5, 0, 1), (20, 0, 1), (21, 0, .97), (29, 0, 1.02), (36, 0, 1), (38, 0, .94), (40, 0, .8), (40, 4, .84)])
    ask = tune(s, 1, 'r:1 D4:.5 G4:.5h B4:2~|A4:3~ r:1|r:1 E4:.5 G4:.5h B4:1 D5:1|A4:3~ r:1')
    a = tune(s, 5, 'B4:1.5d A4:.5h G4:1 D5:1|D5:1 A4:2~ G4:.5 A4:.5h|B4:1.5 A4:.5h G4:1 E5:1|D5:3~ r:1|'
                   'E5:1.5d D5:.5h B4:1 G4:1|D5:2.5~ r:.5 B4:.5 C5:.5h|C5:1.5 B4:.5h A4:1 E5:1|D5:1 A4:2.5~ r:.5')
    a2 = tune(s, 13, 'B4:1.5d A4:.5h G4:1 D5:1|F#5:2.5~ E5:.5 D5:1|G5:1.5 F#5:.5h E5:1 B4:1|D5:3~ r:1|'
                     'E5:1.5d D5:.5h B4:1 G5:1|D5:2~ B4:1 D5:1|E5:1.5 D5:.5h C5:1 B4:1|A4:3.5~ r:.5')
    b = tune(s, 21, 'G4:1 Bb4:1 D5:2~|C5:1 A4:3~|F4:1 A4:1 E5:2~|D5:1 C5:1 A4:2~|'
                    'G4:1 Bb4:1 F5:2~|D5:1 C5:1 A4:2~|C5:1 E5:1 G5:2~|E5:1.5 D5:.5 A4:2~')
    c = tune(s, 29, 'B4:1.5d A4:.5h G4:1 D5:1|F#5:2.5~ E5:.5 D5:1|G5:1.5 F#5:.5h E5:1 B5:1|A5:3~ r:1|'
                    'G5:1.5d F#5:.5h E5:1 B5:1|D5:2~ B4:1 D5:1|E5:1.5 D5:.5h C5:1 B4:1|A4:3.5~ r:.5')
    song = tune(s, 37, SONG[0] + '|' + SONG[2], -7)
    s.voice(52, 70)
    s.guitar('nylon', ask + a + a2, 'nilon', -17.5, lift=lambda bar: -.06 if bar < 5 else 0)
    s.play('piano lead', 'piano', b, -18)
    s.play('violins', 'violins', [n for n in b if n[1] >= 2], -24, ring=1)
    s.guitar('electric', c, 'electrica', -16.5, lift=.06)
    s.play('music box', 'musicbox', [(p, d, n + 12, m) for p, d, n, m in song], -20)
    s.guitar('nylon', song, 'nilon', -21, lift=-.1)
    s.pad([(1, 40)], -28, curve=[(1, 0, .6), (5, 0, .9), (21, 0, 1.2), (36, 0, 1), (40, 4, .55)])
    s.arpeggio('twelve', [(5, 20), (29, 37)], '0 2 1 3 0 2 3 1', sound='acustica', db=-26, twelve=True, accents=(0, 3, 6))
    s.arpeggio('piano', [(21, 28)], '0 1 2 3 2 1 2 3', sound='piano', db=-26)
    s.roll('piano', 'piano', [(b, 0) for b in (13, 15, 17, 19, 29, 31, 33, 35)], -26)
    s.chords('strings', 'strings', [(17, 36)], -25, curve=[(17, 0, .4), (21, 0, 1), (28, 4, .9), (29, 0, 1.2), (36, 4, .7)])
    s.chords('voices', 'ooh', [(29, 36)], -26, up=12, top=79)
    s.low([(5, 20), (29, 36)], 'r:1.5 r:1.5 o:.5 a:.5', -21)
    s.low([(21, 28)], 'r:3 f:1', -23)
    s.drums([(5, 20), (29, 36)], GROOVE, -29)
    s.drums([(21, 28)], {51: '5.3.4.3.', 44: '..4...4.'}, -33)
    s.swell([(27, 2, 29, 0)], -34)
    return s, dict(master=[(1, 0, .85), (5, 0, .95), (21, 0, .92), (29, 0, 1.08), (36, 4, 1), (40, 4, .85)],
                   sections=[(1, 'pregunta'), (5, 'A'), (13, "A'"), (21, 'B'), (29, 'tutti'), (37, 'coda')])


def gira():
    """A spinning top: it wobbles, sings while it turns, remembers, and falls."""
    v1 = 'A5|Aopen/G#|F#m7|E9sus|Dmaj7#11|A/C#|Bm7|C#7sus C#7'
    v2 = 'F#m7|E9sus|Dmaj9|E9sus|Dmaj7#11|A/C#|Bm7|E9sus'
    dance = 'F#m7|Dmaj9|A/E|E|F#m7|Dmaj9|Bm7|E9sus'
    s = Song('gira', 'Para que baile', 3, '|'.join([
        'M3 A69|A69|F#m7|F#m7|Dmaj9|Dmaj9|E9sus|E9sus', v1, dance, v2, dance,
        'Dmaj9|Dmin6|A/C#|F#m7|Bm9|E9sus|A69|A69|Dmaj9|Dmin6|A/E|F#m7|Fmaj7#11|G69|A/E|E9sus', v1, v2,
        'A5|Aopen/G#|Dmaj7#11|Dmaj7#11|E9sus|E9sus']), 138,
        [(1, 0, .72), (8, 0, 1), (39, 0, 1), (41, 0, .7), (54, 0, .68), (57, 0, .94), (72, 0, 1.12), (74, 0, .9), (76, 0, .66), (78, 3, .7)], .008)
    up = -5
    v = tune(s, 9, '|'.join(WALTZ[:4]), up)
    d1 = tune(s, 17, 'F#5:.5 E5:.5 C#5:.5 E5:.5 F#5:1|A5:1.5 F#5:.5 E5:1|E5:.5 C#5:.5 B4:.5 C#5:.5 E5:1|B4:2~ r:1|'
                     'F#5:.5 E5:.5 C#5:.5 E5:.5 F#5:.5 A5:.5|B5:1.5 A5:.5 F#5:1|F#5:.5 E5:.5 C#5:.5 B4:.5 A4:1|B4:2~ r:1')
    last = '|D5:1 C#5:.5 B4:1 A4:.5|B4:2~ r:1'
    w = tune(s, 25, '|'.join(WALTZ[4:]), up) + tune(s, 31, last[1:])
    d2 = tune(s, 33, 'A5:.5 F#5:.5 E5:.5 F#5:.5 A5:1|F#5:1.5 E5:.5 C#5:1|E5:.5 F#5:.5 E5:.5 C#5:.5 E5:1|B5:2~ r:1|'
                     'A5:.5 F#5:.5 E5:.5 F#5:.5 A5:.5 B5:.5|C#6:1.5 B5:.5 A5:1|F#5:.5 E5:.5 D5:.5 C#5:.5 B4:1|E5:2~ r:1')
    memory = tune(s, 41, 'F#4:1 A4:1 E5:1|F5:2~ D5:1|E5:1 C#5:1 A4:1|E5:3~|F#4:1 A4:1 D5:1|F#5:1 B4:2~|E5:3~|C#5:3~|'
                         'A5:1.5 F#5:.5 E5:1|F5:2~ A5:1|E5:1 C#5:1 B4:1|A4:3~|B4:1 A4:1 E5:1|D5:1.5 B4:.5 D5:1|C#5:1 E5:2~|F#5:1.5 E5:.5 B4:1')
    v3 = tune(s, 57, '|'.join(WALTZ[:4]), up) + tune(s, 65, '|'.join(WALTZ[4:]), up) + tune(s, 71, last[1:])
    fall = tune(s, 73, WALTZ[0] + '|' + STOP, up)
    s.voice(52, 69)
    s.guitar('nylon', v + [n for n in memory if n[0] >= s.pos(49)] + fall, 'nilon', -17.5)
    s.play('celesta', 'celesta', [(p, d, n + 12, m) for p, d, n, m in w], -21)
    s.guitar('nylon', w, 'nilon', -19)
    s.play('pan flute', 'panflute', d1 + d2, -18.5, pan=74)
    s.play('piano lead', 'piano', [n for n in memory if n[0] < s.pos(49)], -18.5)
    s.play('violins', 'violins', [(p, d, n, m) for p, d, n, m in memory if p >= s.pos(49)], -23)
    s.guitar('electric', v3, 'electrica', -17)
    s.play('flute', 'flute', [(p, d, n + 12, m) for p, d, n, m in v3], -22, pan=74)
    s.arpeggio('wheel', [(1, 40), (57, 75)], 'b 2 1 3 2 1', sound='acustica', db=-25, twelve=True, accents=(0, 3),
               curve=[(1, 0, .55), (9, 0, .85), (17, 0, 1), (57, 0, 1), (73, 0, .8), (75, 3, .25)])
    s.arpeggio('piano', [(41, 56)], 'b 1 2 3 2 1', sound='piano', db=-24, ring=3)
    s.low([(9, 40), (57, 72)], 'r:2 f:1', -21, 'upright')
    s.low([(41, 56)], 'r:3', -24, 'upright')
    # Criollo waltz: the box drum answers on two and on the last eighth.
    box = {64: '..6..4', 61: '6....3', 70: '434343'}
    s.drums([(13, 24), (29, 40), (57, 72)], box, -30, kit=0)
    s.drums([(57, 72)], {51: '6.4.4.'}, -34)
    s.chords('strings', 'strings', [(41, 56), (65, 72)], -25)
    s.chords('voices', 'ooh', [(65, 72)], -26, up=12, top=78)
    s.pad([(1, 8), (33, 78)], -29)
    return s, dict(master=[(1, 0, .8), (9, 0, .95), (41, 0, .9), (57, 0, 1), (72, 0, 1.08), (78, 3, .8)],
                   sections=[(1, 'impulso'), (9, 'V1'), (17, 'baile'), (25, 'V2'), (33, 'baile2'), (41, 'memoria'), (57, 'V3'), (73, 'cae')])


def hielo():
    """Hide and seek as a canon. The answer comes four beats late, then two, then it does not come."""
    s = Song('hielo', 'La letra de la nieve', 2, 'Dm9|Bbmaj9|Dm9|Bbmaj9|Fmaj9|C69|Dm9|Bbmaj9|Gm9|A7sus|'
             'Dm9|Dm9/C|Bbmaj9|Fmaj9/A|Gm9|Dm9/F|Ebmaj7#11|A7|Asus2|Asus2|'
             'M3 D5|Dopen/C#|Bm7|A|Gmaj7#11|Gmaj7#11|M4 Gmaj9|D/F#|Em9|Bm9|Gmaj9|Gmin6|D/A|A7sus', 62,
             [(1, 0, .95), (3, 0, 1), (17, 0, 1), (18, 2, .84), (20, 3, .84), (21, 0, 1.32), (24, 0, 1.28), (26, 0, .92), (27, 0, 1), (33, 0, .96), (34, 4, .92)])
    lead = tune(s, 3, 'A4:1.5 G4:.5h F4:1 A4:1|D5:3~ r:1|C5:1.5 A4:.5h G4:1 F4:1|G4:3~ r:1|'
                      'A4:1.5 C5:.5h D5:1 F5:1|D5:3~ r:1|C5:1.5 A4:.5h G4:1 F4:1|A4:3~ r:1')
    near = tune(s, 11, 'A4:.5 D5:.5 E5:1 r:2|F5:.5 E5:.5 C5:1 r:2|D5:.5 C5:.5 A4:1 r:2|G4:.5 A4:.5 C5:1 r:2|'
                       'Bb4:.5 D5:.5 A5:1 r:2|F5:.5 E5:.5 D5:1 r:2|G4:.5 A4:.5 D5:1 r:2|E5:.5 D5:.5 C#5:1 r:2')
    alone = tune(s, 19, 'A4:.5 B4:.5 E5:1~ r:2|A4:3~ r:1')
    end = s.pos(11)
    echo = [(p + 4, d if p + 4 + d <= end else end - p - 4, n + 12, m) for p, d, n, m in lead if p + 4 < end]
    echo += [(p + 2, d, n + 12, m) for p, d, n, m in near if p < s.pos(17)]
    s.tunes += echo
    song = tune(s, 21, WALTZ[0] + '|' + WALTZ[1] + '|' + STOP)
    after = tune(s, 27, 'B4:1 D5:1 F#5:2~|E5:1 D5:1 A4:2~|G4:1 B4:1 D5:2|C#5:4~|B4:1 D5:1 A5:2~|G5:1 E5:1 Bb4:2~|A4:3~ F#4:1|E4:3~ r:1')
    s.voice(50, 69)
    s.play('piano lead', 'piano', lead + near + alone, -18, send=.5, ring=1.6)
    s.play('celesta', 'celesta', echo, -22, send=.6, pan=84, ring=1.5)
    s.play('piano lead', 'piano', song, -20, send=.5)
    s.play('celesta', 'celesta', [(p, d, n + 12, m) for p, d, n, m in song], -22, send=.6, pan=84)
    s.play('child', 'ooh', song, -22, send=.6, pan=80)
    s.guitar('nylon', after, 'nilon', -18, send=.4)
    s.play('violins', 'violins', [n for n in after if n[1] >= 2], -25, ring=1)
    s.pad([(1, 18), (27, 34)], -27, bright=800, curve=[(1, 0, .8), (11, 0, 1), (18, 0, .8), (18, 4, .1), (26, 3, .1), (28, 0, 1), (34, 4, .8)])
    s.pad([(19, 20)], -35, bright=500, name='cold pad')
    s.chords('strings', 'strings', [(7, 18), (27, 34)], -25, curve=[(7, 0, .5), (15, 0, 1), (18, 0, .9), (18, 3, .1), (26, 3, .1), (27, 0, .8), (31, 0, 1.2), (34, 4, .6)])
    s.roll('frost', 'celesta', [(2, 0), (19, 0), (34, 0)], -27, send=.6, spread=.16, top=84)
    s.arpeggio('harp', [(11, 17), (27, 33)], '. 0 1 2 . 3 2 1', sound='harp', db=-27)
    s.arpeggio('harp', [(21, 24)], 'b 1 2 3 2 1', sound='harp', db=-26)
    s.low([(11, 17), (27, 34)], 'r:4', -24, 'celli', name='celli')
    return s, dict(room=3.6, master=[(1, 0, 1), (20, 4, 1), (27, 0, 1), (31, 0, 1.08), (34, 4, 1)],
                   sections=[(1, 'frío'), (3, 'canon 4'), (11, 'canon 2'), (19, 'nadie'), (21, 'cantan'), (27, 'después')])


def martes():
    """A letter that takes several attempts, and somebody who only holds the paper."""
    half = 'Fmaj9|A7/C#|Dm9|Cm9|Bbmaj9|Bbmin6|F/C|C9sus'
    s = Song('martes', 'Una silla más', 5, 'M3 Fmaj9|C/E|C/E|Fmaj9|C/E|Dm9|Am7|Am7|Fmaj9|C/E|Dm9|Am7|Bbmaj9|F/A|Gm9|C9sus|'
             + half + '|Dm|Dm/C#|Dm7/C|G/B|Bbmaj9|F/A|Gm9|A7|' + half + '|Fmaj9|C/E|C9sus|C9sus', 69,
             [(1, 0, .88), (2, 2, .78), (4, 0, .92), (7, 2, .8), (9, 0, 1), (24, 0, .98), (25, 0, .92), (32, 1, .84), (33, 0, 1.06), (40, 0, .98), (42, 1, .84), (44, 3, .84)], .016)
    first = 'A4:1 C5:.5 E5:1.5|D5:1.5 C5:.5h G4:1|A4:1 D5:.5 F5:1.5~|E5:1.5 C5:.5h G4:1|F4:1 A4:.5 D5:1.5|C5:2~ A4:1|Bb4:1 A4:.5 G4:1.5|G4:2~ r:1'
    second = 'A4:1 C5:.5 E5:1.5|G5:1.5 E5:.5h C#5:1|D5:1 F5:.5 A5:1.5~|G5:1.5 Eb5:.5h D5:1|F5:1 D5:.5 A4:1.5|Db5:2~ F5:1|C5:1 F5:.5 A5:1.5~|G5:2~ r:1'
    tries = tune(s, 1, 'A4:1 C5:.5 E5:1.5|D5:1.5 r:1.5')
    tries += tune(s, 4, 'A4:1 C5:.5 E5:1.5|D5:1.5 C5:.5h G4:1|A4:1 D5:.5 F5:1.5~|E5:1.5 r:1.5')
    letter = tune(s, 9, first + '|' + second)
    b = tune(s, 25, 'D5:1 F5:1 E5:1|F5:1 E5:1 A4:1|D5:1 F5:1 A5:1|G5:2~ D5:1|F5:1 D5:1 A4:1|C5:2~ A4:1|Bb4:1 D5:1 F5:1|E5:2~ C#5:1')
    back = tune(s, 33, second)
    page = tune(s, 41, 'A4:1 C5:.5 E5:1.5|D5:1.5 r:1.5')
    seeds = tune(s, 3, 'G5:1 A5:1 C6:1') + tune(s, 8, 'G5:1 A5:1 C6:1') + tune(s, 43, 'G5:1 A5:1 C6:1')
    # The companion holds a single C, then follows the bass up and back by semitones.
    paper = tune(s, 7, 'r:2 C4:1|C4:3~|C4:3~|C4:3~|C4:3~|C4:3~|C4:3~|C4:3~|D4:3~|C4:3~')
    path = 'C4:3~|C#4:3~|D4:3~|Eb4:3~|D4:3~|Db4:3~|C4:3~|C4:2~ r:1'
    paper += tune(s, 17, path)
    paper2 = tune(s, 33, path)
    s.voice(48, 67)
    s.play('piano lead', 'piano', tries + letter + b + page, -17.5, ring=1.6, lift=lambda bar: -.05 if bar < 9 or 25 <= bar < 29 or bar > 40 else 0)
    s.play('celesta', 'celesta', seeds, -25, send=.6)
    s.play('clarinet', 'clarinet', paper, -25, pan=50)
    s.play('cello', 'cello', paper2, -23, pan=50)
    s.play('piano lead', 'piano', back, -20)
    s.play('violins', 'violins', back, -20)
    s.play('voice', 'ooh', [n for n in back if n[1] >= 1.5], -24)
    s.arpeggio('piano', [(9, 24), (33, 40)], 'b 1 2 3 2 1', sound='piano', db=-25, ring=3, curve=[(9, 0, .75), (17, 0, 1), (33, 0, 1.15), (40, 3, .8)])
    s.roll('piano', 'piano', [(b, 0) for b in range(25, 33)], -26, up=0, vel=40)
    s.arpeggio('nylon', [(17, 24), (33, 40)], '. 2 3 1 2 3', sound='nilon', db=-27)
    s.low([(17, 24), (33, 40)], 'r:2 f:1', -23, 'upright')
    s.low([(25, 32)], 'r:3', -25, 'celli', name='celli')
    s.chords('strings', 'strings', [(29, 40)], -25, curve=[(29, 0, .4), (32, 0, .9), (33, 0, 1.1), (39, 0, 1), (40, 3, .5)])
    s.pad([(9, 44)], -30, curve=[(9, 0, .6), (17, 0, 1), (40, 0, 1), (44, 3, .5)])
    return s, dict(master=[(1, 0, .95), (33, 0, 1.06), (40, 3, 1), (44, 3, .95)],
                   sections=[(1, 'intentos'), (9, 'carta'), (17, 'carta 2'), (25, 'miedo'), (33, 'juntos'), (41, 'página 2')])


def foto():
    """Two women play the same four bars and stop in the same place. Then they wait."""
    s = Song('foto', 'Papel de plata', 4, 'Bbmaj9|Bbmaj9|Bb5|F/A|Gm7|F|Ebmaj7#11|Ebmaj7#11|'
             'Bb5|F/A|Gm7|F|Ebmaj7#11|Ebmaj7#11|Bbmaj9|Am7|Gm9|Fmaj9|Ebmaj7#11|Dm7|Am7/C|F9sus|'
             'Bb5|Dm7|Ebmaj9|C9sus|Ebmaj7#11|Ebmaj7#11|Bbmaj9|F9sus', 66,
             [(1, 0, .96), (3, 0, 1), (6, 2, .94), (8, 0, .86), (9, 0, 1), (13, 2, .88), (15, 0, 1), (22, 0, .94), (23, 0, 1.06), (27, 2, .92), (28, 4, .84), (30, 4, .92)])
    old = tune(s, 3, '|'.join(SONG[:3]), -16)
    young = tune(s, 9, '|'.join(SONG[:3]), -4)
    wait = s.line(15, 'A5:8~ A5:8~ A5:8~ A5:4~ G5:4~')
    inner = tune(s, 15, 'r:1 D4:1 F4:1 C5:1|C5:1.5 E4:.5 G4:2~|r:1 Bb3:1 D4:1 F4:1|E4:1 C4:1 G4:2~|'
                        'r:1 G4:1 F4:1 D5:1|C5:1.5 A4:.5 F4:2~|r:1 E4:1 G4:1 C5:1|Bb4:1 G4:3~')
    both = tune(s, 23, SONG[0] + '|' + SONG[3] + '|' + SONG[2], -4)
    s.voice(50, 68)
    s.play('low piano', 'piano', old, -18, send=.45, pan=50, ring=1.6)
    s.play('high piano', 'piano', young, -18, send=.45, pan=78, ring=1.6)
    s.play('high piano', 'piano', inner, -20, send=.45, pan=70)
    s.play('violins', 'violins', wait, -22, send=.5, ring=1)
    s.play('voice', 'ooh', [n for n in wait if n[0] >= s.pos(17)], -25, send=.5)
    s.play('high piano', 'piano', both, -18, send=.45, pan=78, lift=.04)
    s.play('low piano', 'piano', [(p, d, n - 12, m) for p, d, n, m in both], -20, send=.45, pan=50)
    s.play('music box', 'musicbox', [(p, d, n + 12, m) for p, d, n, m in both], -27, send=.6)
    s.play('violins', 'violins', [n for n in both if n[1] >= 1.5], -22, ring=1)
    s.pad([(1, 30)], -27, bright=900, curve=[(1, 0, 1), (3, 0, .6), (8, 0, .8), (9, 0, .8), (15, 0, 1.1), (23, 0, 1.3), (28, 0, 1), (30, 4, 1)])
    s.roll('chords', 'piano', [(b, 0) for b in (1, 2, 9, 10, 11, 12, 13, 29, 30)], -26, up=0, spread=.09)
    s.low([(15, 29)], 'r:4', -23, 'celli', name='celli')
    s.arpeggio('harp', [(1, 2), (15, 26), (29, 30)], '0 1 2 3 1 2 3 2', sound='harp', db=-28)
    s.chords('strings', 'strings', [(19, 28)], -25, curve=[(19, 0, .4), (23, 0, 1), (27, 0, 1.1), (28, 4, .4)])
    return s, dict(room=3.2, sections=[(1, 'plata'), (3, 'ella'), (9, 'yo'), (15, 'esperar'), (23, 'juntas'), (29, 'aire')],
                   master=[(1, 0, .95), (15, 0, .95), (23, 0, 1.08), (28, 4, .95), (30, 4, .95)])


def puente():
    """One bar lasts three seconds, a long exposure. Grey paper, then colour."""
    s = Song('puente', 'La ventana en blanco', 6, 'Asus2|Asus2|Fmaj9|Fmaj9|Asus2|Asus2|Dmaj9|Dmaj9|Asus2|Bbmaj7#11|Bbmaj7#11|Ebmaj7#11|'
             'Dmaj9|Bm9|Bbmaj9|Gm9|Gbmaj9|Ebm7|A9sus|A9sus|Dmaj9|F#m7|Bbmaj9|Dm7|Gbmaj9|Bbm7|A9sus|A9sus|'
             'D5|Dopen/C#|Bm7|A|Gmaj7#11|F#m7|C#m7b5/E|A9sus|Asus2|Asus2|Asus2|Asus2', 80, (), .006)
    grey = tune(s, 1, 'r:2 E5:2~|A4:3~ r:1|r:1 C5:1 E5:2~|A4:3~ r:1|r:2 E5:2~|B4:3~ r:1|r:1 C#5:1 E5:2~|F#5:3~ r:1|r:2 E5:2~|D5:3~ r:1|r:1 E5:1 D5:2~|A4:3~ r:1')
    grey += tune(s, 37, 'r:2 E5:2~|A4:3~ r:1|r:2 E5:2~|B4:3~ r:1')
    a = tune(s, 13, 'F#5:1.5d E5:.5h C#5:2~|D5:1.5 C#5:.5h A4:2~|D5:1.5d C5:.5h A4:2~|Bb4:1.5 A4:.5h F5:2~|'
                    'F5:1.5d Ab5:.5h Db5:2~|Gb5:1.5 F5:.5h Db5:2~|E5:4<|D5:2 B4:2~')
    b = tune(s, 21, 'A5:1.5d F#5:.5h E5:2~|C#5:1.5 E5:.5h A5:2~|A5:1.5d F5:.5h D5:2~|C5:1.5 D5:.5h F5:2~|'
                    'Ab5:1.5d F5:.5h Db5:2~|Db5:1.5 F5:.5h Ab5:2~|B5:3~ A5:1|G5:1 F#5:1 E5:2~')
    song = tune(s, 29, '|'.join(SONG[:3]) + '|C#6:4~|C#6:4~|B5:4~')
    s.voice(52, 70)
    s.guitar('electric', grey, 'electrica', -20, send=.5, lift=-.1)
    s.guitar('electric', a, 'electrica', -17.5, send=.42)
    s.synth('synth', b, -17.5, send=.42)
    s.play('violins', 'violins', b, -24)
    s.play('voices', 'aah', song, -20, send=.5)
    s.play('violins', 'violins', song, -20, send=.45)
    s.guitar('electric', [(p, d, n - 12, m) for p, d, n, m in song if p < s.pos(34)], 'electrica', -20)
    s.pad([(1, 40)], -26, curve=[(1, 0, .55), (2, 2, .55), (3, 0, 1.1), (5, 0, .55), (6, 2, .55), (7, 0, 1.15), (9, 0, .6), (10, 0, 1.1),
                                 (13, 0, 1), (29, 0, 1.2), (36, 4, 1), (37, 2, .75), (40, 4, .55)])
    s.arpeggio('glass', [(3, 4), (7, 8), (10, 12)], '0 1 2 3 2+ 3 2 1', sound='vibes', db=-27, send=.5)
    s.arpeggio('twelve', [(13, 36)], '0 2 1 3 0 2 3 1', sound='acustica', db=-25.5, twelve=True, accents=(0, 3, 6),
               curve=[(13, 0, .7), (21, 0, 1), (29, 0, 1.1), (36, 4, .6)])
    s.low([(13, 20)], 'r:3 f:1', -22)
    s.low([(21, 35)], 'r:1.5 r:1.5 o:1', -21)
    s.low([(36, 36)], 'r:4', -22)
    s.drums([(21, 35)], GROOVE, -30)
    s.drums([(21, 35)], {51: '5.3.4.3.'}, -33)
    s.chords('strings', 'strings', [(19, 36)], -24.5, curve=[(19, 0, .3), (21, 0, .8), (29, 0, 1.2), (34, 0, 1), (36, 4, .3)])
    s.swell([(2, 0, 3, 0), (6, 0, 7, 0), (9, 0, 10, 0), (27, 2, 29, 0)], -33)
    return s, dict(room=3.2, sections=[(1, 'gris'), (13, 'tercios'), (21, 'vuelo'), (29, 'canción'), (37, 'gris')],
                   master=[(1, 0, .95), (13, 0, .95), (29, 0, 1.06), (36, 4, 1), (40, 4, .95)])


def vuelta():
    """The valley, the embrace, fifteen years on one unfinished note, and then the next one."""
    s = Song('vuelta', 'Sainte-Lyre', 7, 'Gmaj9|A/G|F#m7|Bm9|Em9|D/F#|Gmaj9|A9sus|Dmaj9|A/C#|Bm9|F#m7|Gmaj9|D/F#|Em9|A9sus|'
             'D69|A/C#|Bm9|Am9 D9|Gmaj9|Gmin6|D/A|A9sus|D5|Dopen/C#|Bm7|A|Gmaj7#11|F#m7|Bm9|C#m7b5/E|Amaj9/C#|A/G|'
             'D69|A/C#|Bm9|Am9 D9|Gmaj9|D/F#|Em9|A9sus|Gmaj9|A/G|D69|D69', 80,
             [(1, 0, .86), (8, 0, .9), (9, 0, 1), (16, 0, 1), (17, 0, 1.03), (24, 0, .96), (25, 0, .9), (29, 0, .84), (33, 0, .84), (34, 2, .8), (35, 0, 1.04), (42, 0, 1), (44, 2, .84), (46, 4, .84)])
    valley = tune(s, 1, 'r:1 D5:.5 F#5:.5h A5:2~|E5:1.5 C#5:.5h E5:2~|r:1 C#5:.5 E5:.5h A5:2~|F#5:1.5 E5:.5h D5:2~|'
                        'r:1 B4:.5 D5:.5h F#5:2~|A5:1.5 F#5:.5h D5:2~|B4:1 D5:1 F#5:2~|E5:3~ r:1')
    # The tune of the Zurich platform, now in the key of home.
    home = tune(s, 9, 'B4:1.5d A4:.5h G4:1 D5:1|F#5:2.5~ E5:.5 D5:1|G5:1.5 F#5:.5h E5:1 B4:1|D5:3~ r:1|'
                      'E5:1.5d D5:.5h B4:1 G5:1|D5:2~ B4:1 D5:1|E5:1.5 D5:.5h C5:1 B4:1|A4:3.5~ r:.5', 7)
    hug = tune(s, 17, 'F#5:1.5d E5:.5h D5:1 A5:1|A5:1 E5:2~ r:1|D5:1.5 E5:.5h F#5:1 B5:1|C6:2~ A5:1 F#5:1|'
                      'B5:2.5~ A5:.5h F#5:1|E5:1.5 D5:.5h Bb5:2<|A5:3~ F#5:1|E5:3~ r:1')
    mateo = tune(s, 25, '|'.join(SONG[:3]))
    years = tune(s, 30, 'C#5:4~|C#5:4~|C#5:4~|C#5:4~|C#5:4<', 0)
    pay = tune(s, 35, 'D6:2.5~ B5:.5 A5:1|A5:1.5 F#5:.5h E5:2~|F#5:1.5d A5:.5h B5:2~|C6:1.5 B5:.5h A5:2|'
                      'B5:1.5d A5:.5h D6:2~|A5:2 F#5:2~|G5:1.5 F#5:.5h B4:2~|E5:3~ r:1')
    coda = tune(s, 43, 'D5:.5 E5:.5 F#5:1 A5:2~|C#6:3.5~ r:.5|D6:4~|r:4')
    s.voice(52, 71)
    s.guitar('nylon', valley, 'nilon', -18, lift=-.04)
    s.guitar('electric', home, 'electrica', -17)
    s.synth('synth', hug, -16.5, lift=.04)
    s.play('violins', 'violins', hug, -21)
    s.play('music box', 'musicbox', mateo, -19, send=.5)
    s.guitar('nylon', [(p, d, n - 12, m) for p, d, n, m in mateo], 'nilon', -20)
    year = lambda k: [n for n in years if n[0] == s.pos(30 + k)]
    s.play('years piano', 'piano', year(0), -20, send=.5)
    s.play('years clarinet', 'clarinet', year(1), -21, send=.5)
    s.play('years flute', 'flute', [(p, d, n + 12, m) for p, d, n, m in year(2)], -21, send=.5)
    s.play('years cello', 'cello', year(3), -20, send=.5)
    s.play('years horn', 'horn', year(4), -20, send=.5)
    s.play('violins', 'violins', [(p, d, n + 12, m) for p, d, n, m in year(3) + year(4)], -20)
    s.synth('synth', pay, -16, lift=.07)
    s.play('violins', 'violins', pay, -20, lift=.05)
    s.play('voices lead', 'aah', [n for n in pay if n[1] >= 1.5], -22)
    s.guitar('nylon', [(p, d, n, m) for p, d, n, m in coda], 'nilon', -18)
    s.play('music box', 'musicbox', coda, -22, send=.5)
    s.play('violins', 'violins', [n for n in coda if n[1] >= 3], -24, send=.5)
    s.pad([(1, 46)], -27, curve=[(1, 0, .9), (9, 0, .9), (17, 0, 1.1), (25, 0, .6), (30, 0, .8), (35, 0, 1.2), (43, 0, 1), (46, 4, .9)])
    s.arpeggio('twelve', [(9, 24), (35, 44)], '0 2 1 3 0 2 3 1', sound='acustica', db=-25.5, twelve=True, accents=(0, 3, 6))
    s.arpeggio('harp', [(1, 8), (25, 34)], '. 0 1 2 3 2 1 2', sound='harp', db=-28)
    s.roll('piano', 'piano', [(b, 0) for b in (*range(9, 25, 2), *range(35, 43))], -25)
    s.low([(9, 24), (35, 42)], 'r:1.5 r:1.5 o:.5 a:.5', -21)
    s.low([(5, 8), (30, 34), (43, 45)], 'r:4', -24, 'celli', name='celli')
    s.drums([(9, 23), (35, 42)], GROOVE, -29)
    s.drums([(17, 23), (35, 42)], {51: '6.4.5.4.'}, -32)
    s.drums([(17, 17), (35, 35)], {49: '7'}, -32)
    s.chords('strings', 'strings', [(13, 24), (31, 43)], -24.5, curve=[(13, 0, .4), (17, 0, 1), (24, 4, .4), (31, 0, .3), (34, 4, 1), (35, 0, 1.2), (43, 0, .7), (43, 4, .4)])
    s.chords('voices', 'ooh', [(17, 24), (35, 42)], -26, up=12, top=79)
    s.swell([(33, 2, 35, 0)], -31)
    return s, dict(room=3, master=[(1, 0, .92), (9, 0, .98), (17, 0, 1.06), (25, 0, .95), (34, 4, 1), (35, 0, 1.12), (42, 4, 1.05), (46, 4, .92)],
                   sections=[(1, 'valle'), (9, 'andén'), (17, 'abrazo'), (25, 'Mateo'), (30, 'quince años'), (35, 'llegar'), (43, 'coda')])


def llegada():
    """A bench. Two guitars, one tune, two ages. At the end the song gets off the train."""
    s = Song('llegada', 'Lo que estaba ahí', 8, 'Dmaj9|A/C#|Bm9|F#m7|G69|D/F#|Em9|A9sus|Dm9|Bb5|Fmaj9|Ebmaj7#11|Gmaj9|A/C#|Bm7|D/A|'
             'Gmaj9|Gmin6|D/F#|Bm9|Em9|A9sus|D69|D9|M3 D5|Dopen/C#|Bm7|A|Gmaj7#11|D/F#|Em9|F#7sus F#7|'
             'G69|A|Bm9|A9sus|Gmaj7#11|D/F#|A69|D69|D69|D69', 54,
             [(1, 0, .98), (8, 0, .96), (9, 0, 1.04), (16, 0, .86), (17, 0, 1.04), (24, 2, .92), (25, 0, 1.36), (36, 0, 1.36), (39, 0, 1.06), (42, 3, .9)], .016)
    slow = ('B4:1.5d A4:.5h G4:1 D5:1|D5:1 A4:2~ G4:.5 A4:.5h|B4:1.5 A4:.5h G4:1 E5:1|D5:3~ r:1|'
            'E5:1.5d D5:.5h B4:1 G4:1|D5:2.5~ r:.5 B4:.5 C5:.5h|C5:1.5 B4:.5h A4:1 E5:1|D5:1 A4:2.5~ r:.5')
    old = tune(s, 1, slow, -5)
    young = [(p, d, n + 12, m) for p, d, n, m in old if p >= s.pos(5)]
    s.tunes += young
    axis = s.line(9, 'A5:8~ A5:8~ A5:8~ A5:8~')
    visits = [('celesta', 'A4:1.5 G4:.5h F4:2~'), ('piano', 'D4:1.5 F3:.5 Eb4:1.5 F3:.5'), ('piano', 'A4:1 C5:.5 E5:2.5~'), ('electric', 'D5:1.5 C5:.5h A4:2~'),
              ('nylon', 'B4:1.5d A4:.5h G4:1 D5:1'), ('panflute', 'E5:.5 C#5:.5 B4:.5 C#5:.5 E5:2~'), ('electric', 'F#5:1.5d E5:.5h D5:2~')]
    visits = [(who, tune(s, 9 + k, text)) for k, (who, text) in enumerate(visits)]
    duo = tune(s, 17, 'D5:1 F#5:1 B5:2~|Bb5:2~ G5:1 E5:1|F#5:1.5 E5:.5h D5:2~|C#5:1 D5:1 F#5:2~|G5:1.5 F#5:.5h B4:2~|E5:4~|F#5:3~ A5:1|C6:2~ A5:2~')
    under = tune(s, 17, 'B3:2 D4:2~|D4:2~ Bb3:2|A3:2~ F#4:2|D4:2 A3:2~|B3:2 D4:2~|B3:2 D4:2~|A3:2 D4:2~|F#4:2~ E4:2')
    verses = [tune(s, 25 + 2 * k, line) for k, line in enumerate(WALTZ)]
    verses.append(tune(s, 39, 'F#5:1 E5:2|C#5:.75 D5:2.25~'))
    s.voice(50, 69)
    down = lambda notes: [(p, d, n - 12, m) for p, d, n, m in notes]
    s.guitar('old guitar', old, 'nilon', -18, pan=-.35, ring=1.15)
    s.guitar('young guitar', young, 'nilon', -20, pan=.35, send=.4)
    s.play('axis violins', 'violins', axis, -23, send=.5, ring=1)
    s.play('axis voice', 'ooh', [n for n in axis if n[0] >= s.pos(11)], -26, send=.55)
    for who, notes in visits:
        if who in ('electric', 'nylon'):
            s.guitar('visit ' + who, notes, 'electrica' if who == 'electric' else 'nilon', -20)
        else:
            s.play('visit ' + who, who, notes, -20 if who != 'celesta' else -22, send=.5)
    s.guitar('young guitar', duo, 'nilon', -18, pan=.35, send=.4)
    s.guitar('old guitar', under, 'nilon', -21, pan=-.35)
    s.play('violins', 'violins', [n for n in duo if n[1] >= 2], -24)
    s.guitar('young guitar', sum((verses[k] for k in (0, 2, 4, 5, 6, 7)), []), 'nilon', -18, pan=.35, send=.4)
    s.guitar('old guitar', down(sum((verses[k] for k in (1, 3, 5, 6, 7)), [])), 'nilon', -18.5, pan=-.35)
    s.play('music box', 'musicbox', sum(verses[4:], []), -26, send=.6)
    s.arpeggio('nylon', [(1, 8), (17, 24)], 'b 1 2 3 2 1 2 3', sound='nilon', db=-27, ring=3)
    s.arpeggio('nylon', [(25, 38)], 'b 1 2 3 2 1', sound='nilon', db=-26, ring=3)
    s.roll('harp', 'harp', [(39, 0), (40, 0), (41, 0)], -27, up=0)
    s.pad([(5, 42)], -28, curve=[(5, 0, .5), (9, 0, 1), (16, 0, .8), (17, 0, 1), (25, 0, .6), (33, 0, 1), (40, 0, 1), (42, 3, .5)])
    s.chords('strings', 'strings', [(17, 24), (33, 41)], -25, curve=[(17, 0, .6), (20, 0, 1), (24, 4, .6), (33, 0, .5), (37, 0, 1.2), (40, 0, 1), (41, 3, .4)])
    s.low([(9, 24), (33, 40)], 'r:4', -24, 'celli', name='celli')
    return s, dict(room=3, sections=[(1, 'dos edades'), (9, 'el La'), (17, 'el papel'), (25, 'la canción'), (39, 'sola no')],
                   master=[(1, 0, .95), (17, 0, 1.02), (25, 0, .95), (37, 0, 1.06), (42, 3, .95)])


def cabos():
    """La misma pregunta. Cecilia ties the threads and every thread plays one note of her
    song (F#4 A3 G4 A3 E4 A4 F#4 D4, in lastLeg.js). The music leaves that register as
    free as it can and floats around it.

    Two women play the same phrase and stop in the same place. Then every line converges
    on one A, the axis of the score, and a B flat slides in under it: the same note, the
    same question, another colour. The tonic only returns as fog, at the loop."""
    s = Song('cabos', 'La misma pregunta', 12, 'M3 Dsus2|Gmaj9/D|Dsus2|Em9/D|Bm11/D|Gmaj9/D|Em7/D|A9sus/D|'
             'Dmaj9|Aadd9/C#|Bm11|Gmaj9|Gmaj7#11|Gmaj7#11|F#m7|F#m7|'
             'Em7|D/F#|Gmaj9|Gmaj7#11|A9sus|Asus2|Aone|Aone|'
             'Bbmaj7#11|Bbmaj7#11|Gmaj7#11|Gmaj7#11|A9sus|A9sus|Gmaj9/D|Asus2/D', 52,
             [(1, 0, .9), (8, 2, .88), (9, 0, 1), (13, 1.5, .86), (14, 2.5, .8), (15, 0, 1), (15, 1.5, .86), (16, 2.5, .8),
              (17, 0, 1), (21, 0, 1.04), (22, 2, .95), (23, 0, .86), (24, 2.5, .74), (25, 0, .9), (26, 2.5, .84),
              (27, 0, .95), (27, 1.5, .8), (28, 2.5, .74), (29, 0, .9), (30, 2.5, .8), (31, 0, .88), (32, 2.9, .9)], .008)
    # Pinned memories: the song in single notes, high above the threads.
    memories = tune(s, 1, 'r:3|r:1 F#5:2~|r:.5 A5:2.5~|r:1 G5:2~|r:3|r:.5 E5:1 A5:1.5~|F#5:3~|r:3')
    # She plays it two octaves down, older. Cecilia answers with the same notes.
    her = tune(s, 9, WALTZ[0], -24) + tune(s, 13, STOP + '|r:3', -24)
    me = tune(s, 11, WALTZ[0]) + tune(s, 15, STOP + '|r:3')
    # The threads: the bass climbs E F# G A, the voicings thin out, the guitar arrives on A.
    lead = tune(s, 17, 'r:1 B4:.5d D5:.5h E5:1|F#5:1.5~ E5:.5h B4:1|D5:.5 E5:.5 F#5:.5 A5:.5h B5:1~|A5:2~ F#5:1|'
                       'G5:1 E5:.5 D5:.5h E5:1|D5:1 F#5:1h G5:1h|A5:3~<')
    # The answer: the violins leave the A and rise over the B flat, into the light.
    axis = s.line(23, 'A5:6~') + tune(s, 25, 'A5:1.5 C6:1.5|D6:2~ E6:1')
    axis_low = s.line(23, 'A4:9~')
    question = s.line(27, 'D5:.5 E5:.5 F#5:.5 C#6:4.5~<')
    answer = tune(s, 29, 'r:.5 B4:.5 A4:1 F#4:1|E4:3~', -12)
    s.voice(47, 66)
    # The B flat goes low, so the held A is its major seventh and not a rub.
    for seg in s.segments(25, 26):
        seg['bass'] = 34
    s.haze([(1, 32)], -24, curve=[(1, 0, .85), (8, 3, .9), (9, 0, .72), (16, 3, .78), (17, 0, .9), (22, 3, 1.15),
                                     (23, 0, 1.2), (25, 0, 1.35), (26, 3, 1.25), (27, 0, 1), (30, 3, .85), (32, 3, .85)])
    s.haze([(1, 32)], -33, name='glass', up=12, low=False, floor=57, bright=520, air=0, tail=8, wet=.75,
           curve=[(1, 0, 1), (16, 3, .8), (23, 0, 1.3), (26, 3, 1.3), (27, 0, .9), (32, 3, 1)])
    s.play('memories', 'piano', memories, -30.5, send=.7, pan=72, ring=1.7, lift=-.1)
    s.play('her', 'piano', her + answer, -27.5, send=.6, pan=50, ring=1.6, lift=-.1)
    s.guitar('me', me, 'nilon', -27, send=.55, pan=.28, ring=1.7)
    s.guitar('electric', lead + question, 'electrica', -25, send=.5, ring=1.6)
    s.play('violins', 'violins', axis, -22, send=.55, ring=1)
    s.play('voices', 'ooh', axis_low, -25, send=.6, ring=1)
    # The orchestra is there from the start, far away, and comes closer with every thread.
    s.chords('strings', 'strings', [(1, 32)], -26, curve=[(1, 0, .4), (8, 3, .5), (9, 0, .55), (16, 3, .7), (17, 0, .75),
                                                         (22, 3, 1.15), (23, 0, .9), (24, 3, .9), (25, 0, 1.25), (26, 3, 1.25),
                                                         (27, 0, .95), (30, 3, .7), (32, 3, .4)])
    s.chords('high strings', 'violins', [(9, 22), (25, 30)], -29, up=12, top=81,
             curve=[(9, 0, .45), (12, 0, .7), (16, 3, .8), (22, 3, 1.2), (25, 0, 1.3), (26, 3, 1.3), (27, 0, .9), (30, 3, .5)])
    s.low([(9, 30)], 'r:3', -25, 'celli', name='celli', curve=[(9, 0, .35), (16, 3, .5), (17, 0, .6), (23, 0, 1), (26, 3, 1.1), (29, 0, .8), (30, 3, .6)])
    s.swell([(21, 1, 23, 0)], -35)
    # The pads and the orchestra keep the level they had; only the soloists went down.
    return s, dict(room=3.6, delay=40, gain=.375616,
                   master=[(1, 0, .9), (9, 0, .95), (17, 0, 1), (23, 0, 1.06), (26, 3, 1.06), (29, 0, .95), (32, 3, .9)],
                   sections=[(1, 'cuaderno'), (9, 'ella y yo'), (17, 'los hilos'), (23, 'el mismo sitio'),
                             (25, 'la misma pregunta'), (29, 'nunca me lo supe'), (31, 'niebla')])


def cruce():
    """Antes de cruzar. The opening film at the level crossing, Christmas Eve in Zurich.
    Cecilia is not sure she wants to go. The film is cut to this score: 3/4 at 54, one bar
    every 3.333 s, after a two-beat pickup of silence (src/opening.js skips it).

    The crossing bell rings A5 on the beat, the axis of the whole score, and the harmony
    changes under it: major seventh of B flat, ninth of G minor, sharp eleventh of E flat.
    The train passes with its own motif (F# E D A, from the title theme) and the violins
    stop on A. The A is left alone, and keeps changing colour while she hesitates.
    When she sets off, the flute plays 'subela al tren' and stops on C#, the note that
    never resolves. This time the C# is not left hanging: it changes colour too, the
    major seventh of D, the sharp eleventh of G, the third of A. The song is not finished;
    the journey starts on A."""
    b = lambda m: m + 1          # musical bar m, after the pickup
    s = Song('cruce', 'Antes de cruzar', 13,
             'M2 Aone|M3 Aone|Gmaj9|Bbmaj7#11|Gm9|Ebmaj7#11|A9sus|'
             'Dmaj9|Bm11|Gmaj9|Fmaj9|'
             'Aone|F#m11|Bbmaj7#11|A9sus|'
             'Dmaj9|Gmaj7#11|Aadd9|Aadd9|Aone|Aone|Aone', 54,
             [(1, 0, 1), (b(17), 0, 1), (b(18), 2, .84), (b(19), 0, .8), (22, 3, .8)], 0)
    # 1-2 · Walking in. A music box memory of her song, far away: «gira, gira».
    memory = tune(s, b(1), WALTZ[0])
    # 3-6 · The bell. Her thought, a cello that climbs and sinks back to A.
    thought = tune(s, b(3), 'r:1 D4:1 E4:1|F4:2~ E4:.5 D4:.5|C4:1.5 Bb3:.5 A3:1~|A3:2 r:1')
    # 7-10 · The night train, with the title motif. The second attempt reaches the A.
    train = s.line(b(7), 'F#5:2 E5:1 D5:1.5 A4:1.5~ B5:2 A5:1 G5:1 A5:5~')
    horn = s.line(b(7), 'F#4:2 E4:1 D4:1.5 A3:1.5~ B4:2 A4:1 G4:1 A4:2~')
    # 11-14 · Alone with the A, held by the voices while the bass moves away from it.
    alone = s.line(b(11), 'A4:12~')
    doubt = tune(s, b(12), 'r:1 C#4:1 E4:1|F4:2~ E4:.5 D4:.5|E4:3~')
    # 15-18 · She sets off. «Súbela al tren», and the C# changes colour under her.
    go = s.line(b(15), 'D5:.5 E5:.5 F#5:.5 C#6:4.5~')
    held = s.line(b(17), 'C#6:6~')
    answer = tune(s, b(16), 'r:.5 B4:.5 A4:1 F#4:1|E4:3~')
    last = tune(s, b(18), 'r:1.5 A5:1.5~')
    s.voice(48, 67)

    s.haze([(b(1), b(18))], -23, curve=[(b(1), 0, .7), (b(3), 0, .95), (b(7), 0, 1.05), (b(10), 3, 1.1),
                                        (b(11), 0, .9), (b(14), 3, .95), (b(15), 0, 1.05), (b(18), 3, 1)])
    s.haze([(b(1), b(18))], -31, name='glass', up=12, low=False, floor=57, bright=520, air=0, tail=8, wet=.75,
           curve=[(b(1), 0, 1.2), (b(6), 3, .9), (b(11), 0, 1.3), (b(14), 3, 1.2), (b(15), 0, .9), (b(18), 3, 1.1)])
    s.play('memory', 'celesta', memory + last, -27, send=.75, pan=78, ring=1.8, lift=-.08)
    s.play('thought', 'cello', thought + doubt, -24, send=.5, pan=54, ring=1)
    s.play('violins', 'violins', train + held, -21, send=.55, ring=1.1)
    s.play('horn', 'horn', horn + answer, -25, send=.6, pan=58, ring=1.2)
    s.play('voices', 'ooh', alone, -25, send=.6, ring=1)
    s.play('flute', 'flute', go, -23, send=.55, pan=70, ring=1)
    # The orchestra arrives with the bell, opens with the train and steps back for the doubt.
    s.chords('strings', 'strings', [(b(3), b(18))], -24,
             curve=[(b(3), 0, .45), (b(6), 0, .65), (b(7), 0, 1.1), (b(10), 3, 1.15), (b(11), 0, .55),
                    (b(14), 3, .7), (b(15), 0, 1), (b(17), 0, 1.15), (b(18), 3, .9)])
    s.chords('high strings', 'violins', [(b(7), b(10)), (b(15), b(18))], -29, up=12, top=81,
             curve=[(b(7), 0, .5), (b(9), 0, 1), (b(10), 3, 1), (b(15), 0, .5), (b(17), 0, 1.1), (b(18), 3, .9)])
    s.chords('choir', 'ooh', [(b(15), b(18))], -30, curve=[(b(15), 0, .5), (b(17), 0, 1.1), (b(18), 3, 1)])
    s.low([(b(3), b(18))], 'r:3', -24, 'celli', name='celli',
          curve=[(b(3), 0, .5), (b(7), 0, 1), (b(10), 3, 1), (b(11), 0, .4), (b(12), 0, .7), (b(15), 0, 1), (b(18), 3, .9)])
    # The lit windows go by: a slow harp ripple, the only movement in the piece.
    s.arpeggio('windows', [(b(7), b(10))], '0 1 2 3 2 1', .5, 'harp', -31, .4, up=12, vel=.34, ring=2.2,
               curve=[(b(7), 0, .6), (b(8), 0, 1), (b(10), 0, 1), (b(10), 3, .5)])
    s.roll('harp', 'harp', [(b(7), 0), (b(9), 0), (b(15), 0), (b(17), 0)], -28, vel=50, spread=.06, up=12, top=84)
    s.swell([(b(6), 1, b(7), 0)], -36)
    return s, dict(room=3.4, delay=40, loud=-18,
                   master=[(b(1), 0, .85), (b(3), 0, .92), (b(7), 0, 1.06), (b(10), 3, 1.06), (b(11), 0, .9),
                           (b(14), 3, .93), (b(15), 0, 1), (b(17), 0, 1.04), (b(18), 3, .98), (22, 3, .95)],
                   sections=[(b(1), 'andando'), (b(3), 'la campana'), (b(7), 'el tren'), (b(11), 'el la solo'),
                             (b(15), 'subela al tren'), (20, 'cola')])


def ratito(strings=3):
    """Un ratito mas. The bench at 08:15: the sun comes down the mountain, a train that is not
    there leaves, and nobody has to go anywhere. A waltz at 54, the pulse of 'Antes de cruzar':
    the same steps, at peace now. No piano and no guitar; strings and pads carry it, and a
    quiet harp walks underneath (bass on one, thirds on two and three).

    There are two sets of footprints in the snow. The tune is Cecilia (voices and muted
    violas; violins in version 1) and the cello is Odenht, below her as in 'La misma pregunta'. Her four notes, B A F# E, always
    stopped there ('nunca me lo supe'). Cecilia repeats them, stops on E as well, crosses the
    grey keys of the tunnel and says them again; this time the D arrives. Then the cello,
    alone, finishes them too. The D is all the answer there is: 'Me hizo bien'.

    strings: how dark they are. 1, muted, the tune in place. 2, the tune an octave lower on
    the violas, with the violins as a faint reflection above. 3, as 2, but the voices and the
    pad lead and the strings only breathe behind them. The game uses 3.

    src/morning.js starts it with the sunrise. Bars 1-10 keep strict time: the player's own
    four notes sound over bar 7 (20 s), where every note of D major is at home, and the tune
    is in full light when the sun reaches her face (30 s)."""
    s = Song('ratito', 'Un ratito más', 14,
             'M3 Dsus2|Dsus2|Gmaj9/D|Dsus2|Bm11|A9sus|Gmaj9|Gmaj9/A|'
             'Dmaj9|A/C#|Bm9|Gmaj9|Em9|D/F#|Gmaj9|A9sus|'
             'Dmaj9|F#m7|Bm9|D/A|Gmaj9|Gmin6|D/F#|A9sus|'
             'Bbmaj9|F/A|Gm9|Dm7|Ebmaj7#11|Bbmaj9/D|Gmaj9|A9sus|'
             'Dmaj9|A/C#|Bm9|F#m7|Gmaj9|Gmin6|A9sus|D69|'
             'Gmaj9/D|Gmin6/D|D69|Dsus2', 54,
             [(1, 0, 1), (11, 0, 1), (12, 1, .95), (13, 0, 1), (16, 0, .97), (16, 2.5, .86), (17, 0, 1), (19, 0, .95),
              (20, 2, .9), (21, 0, .98), (22, 2, .86), (23, 0, .94), (24, 2.5, .82), (25, 0, 1.02), (28, 0, 1.05),
              (31, 0, 1.02), (32, 1, .9), (32, 2.8, .72), (33, 0, .94), (35, 0, .96), (36, 2, .9), (37, 0, .92),
              (38, 2.5, .76), (39, 0, .86), (39, 2.8, .7), (40, 0, .9), (41, 0, .95), (43, 0, .9), (44, 2.9, .96)], .006)
    low = -12 if strings > 1 else 0
    first = tune(s, 9, 'F#5:2~ E5:1h|A5:2~ F#5:1h|E5:1.5 D5:.5h B4:1|D5:3~|'
                       'E5:2~ F#5:1h|B5:2~ A5:1h|F#5:1.5 E5:.5h D5:1|E5:3~', low)
    second = tune(s, 17, 'F#5:2~ E5:1h|A5:1.5 B5:.5h C#6:1h|D6:2~ C#6:1h|B5:1 A5:2~|'
                         'B5:1.5 A5:.5h F#5:1|E5:3~|r:1 D5:1 F#5:1h|E5:3~', low)
    away = tune(s, 25, 'A5:2~ F5:1h|C6:2~ A5:1h|Bb5:1.5 A5:.5h F5:1|D5:1 F5:1h A5:1h|'
                       'A5:1.5 Bb5:.5h G5:1|F5:1 A5:1h C6:1h|D6:1.5 C#6:.5h B5:1|D6:1 E6:2~<', low)
    home = tune(s, 33, 'F#5:2~ E5:1h|A5:1.5 B5:.5h C#6:1h|D6:2~ E6:1h|C#6:1.5 B5:.5h A5:1|'
                       'B5:1.5 A5:.5h F#5:1|E5:3~|r:1 F#5:1 E5:1h|D5:3~', low)
    axis = s.line(1, 'A5:12~') + s.line(41, 'A5:12~')
    # Odenht: her four notes at dawn, a step behind Cecilia in the pauses, and the end.
    dawn = tune(s, 3, 'B3:1.5 A3:.5h F#3:1|E3:3~|B3:1 D4:1h F#4:1h|E4:3~')
    behind = (tune(s, 12, 'r:1 B3:1 D4:1h') + tune(s, 16, 'r:.5 B3:.5 A3:1h G3:1h') + tune(s, 20, 'r:1 F#4:1 D4:1h')
              + tune(s, 22, 'r:1 Bb3:1 D4:1h') + tune(s, 24, 'r:.5 B3:.5 A3:1h G3:1h'))
    grey = tune(s, 25, 'D4:2~ C4:1h|A3:2~ C4:1h|D4:2~ Bb3:1h|A3:3~|G3:2~ Bb3:1h|D4:2~ F4:1h')
    beside = [(p, d, n - 12 - low, m) for p, d, n, m in home]
    ending = tune(s, 41, 'B3:1.5 A3:.5h F#3:1|E3:3~') + s.line(43, 'D3:6~')
    spin = tune(s, 43, 'r:1 F#5:1 A4:.5 G5:.5|r:.5 A4:2.5~')
    rise = tune(s, 31, 'B3:1 D4:2~h|E4:3~<')
    s.voice(48, 67) if strings == 1 else s.voice(45, 64)
    # The B flat goes low, so the A above it is its major seventh and not a rub.
    s.segments(25, 25)[0]['bass'] = 34
    # In the low voicings the F# of G major sits right under the harp's G. Lift it.
    for seg in s.segs:
        if seg['low'] == 7 and 54 in seg['voicing']:
            seg['voicing'] = sorted({66 if n == 54 else n for n in seg['voicing']})

    # The air: it opens with the sun, never stops, and closes the loop.
    s.haze([(1, 44)], -23.5, curve=[(1, 0, .95), (8, 3, 1), (9, 0, .85), (24, 3, .85), (25, 0, 1), (31, 0, 1.15), (32, 3, 1.1),
                                    (33, 0, .95), (40, 0, .9), (41, 0, 1), (44, 3, .95)])
    s.haze([(1, 44)], -32 if strings == 1 else -36, name='glass', up=12, low=False, floor=57, bright=560, air=0, tail=8, wet=.75,
           curve=[(1, 0, 1.2), (9, 0, .8), (24, 3, .8), (31, 0, 1.2), (33, 0, .9), (41, 0, 1.2), (44, 3, 1.2)])
    s.play('axis', 'violins', axis, -33, send=.75, ring=1)
    # The tune. In the dark versions the violas have it and the violins only reflect it.
    tunes = first + second + away + home
    arc = [(1, 0, .8), (9, 0, .8), (17, 0, .9), (24, 3, .85), (25, 0, .85), (31, 0, 1.1), (32, 3, 1.12), (33, 0, 1.05),
           (37, 0, .95), (40, 3, .8), (44, 3, .8)]
    if strings == 1:
        s.play('violins', 'violins', tunes, -20.5, send=.55, ring=1.12, curve=arc)
        s.play('halo', 'ooh', tunes, -24.5, send=.65, ring=1.05, curve=arc)
    else:
        s.play('violins', 'violas', tunes, -20 if strings == 2 else -24, send=.5, ring=1.12, curve=arc)
        s.play('halo', 'ooh', tunes, -25 if strings == 2 else -20.5, send=.65, ring=1.05, curve=arc)
        s.play('reflection', 'violins', [(p, d, n + 12, m) for p, d, n, m in tunes], -33 if strings == 2 else -37,
               send=.9, ring=1.05, curve=arc)
    if strings == 1:
        s.play('violas', 'violas', [(p, d, n - 12, m) for p, d, n, m in away], -24, send=.5, ring=1.05)
    s.play('cello', 'cello', dawn + behind + grey + beside + ending, -22, send=.5, pan=52, ring=1.1,
           curve=[(1, 0, 1), (8, 3, 1), (9, 0, .8), (24, 3, .8), (25, 0, .85), (33, 0, .85), (40, 3, .85), (41, 0, 1), (44, 3, 1)])
    s.play('horn', 'horn', rise, -28, send=.65, pan=74, ring=1.1)
    s.chords('strings', 'strings', [(5, 44)], -25,
             curve=[(5, 0, .3), (9, 0, .6), (16, 3, .7), (17, 0, .8), (22, 0, .9), (24, 3, .7), (25, 0, .85), (30, 3, 1.15),
                    (32, 3, 1.3), (33, 0, 1.05), (37, 0, .95), (40, 0, .7), (44, 3, .35)])
    if strings == 1:
        s.chords('high strings', 'violins', [(29, 34)], -38, up=12, top=76, curve=[(29, 0, .4), (32, 3, 1.2), (34, 3, .5)])
    s.low([(9, 40)], 'r:3', -25, 'celli', name='celli',
          curve=[(9, 0, .55), (17, 0, .7), (25, 0, .8), (31, 0, 1.15), (33, 0, 1), (38, 3, .8), (40, 3, .6)])
    # The walk: harp, one step and two thirds. It stops whenever somebody stands still.
    s.arpeggio('walk', [(9, 23), (25, 31), (33, 38)], 'b 1,2 2,3', 1, 'harp', -30, .5, vel=.32, ring=3.2,
               curve=[(9, 0, .8), (17, 0, 1), (24, 3, .8), (25, 0, 1), (33, 0, 1.05), (38, 3, .7)])
    s.roll('harp', 'harp', [(1, 0), (7, 0), (17, 0), (33, 0), (40, 0)], -30, send=.6, vel=44, spread=.07, up=12, top=81)
    s.play('spin', 'celesta', spin, -31, send=.8, pan=80, ring=1.8, lift=-.1)
    # Mutes on: the bowed layers lose their top, the held chords more than the tune.
    for name, cut, slope in [('violins', (1500, 1700, 1300)[strings - 1], 2), ('axis', 1500, 2), ('high strings', 1300, 2),
                             ('reflection', 1700, 2), ('strings', 1150, 2), ('violas', 1300, 2), ('cello', 2200, 1)]:
        if name in s.stems:
            x, send = s.stems[name]
            s.stems[name] = signal.sosfilt(signal.butter(slope, cut, fs=RATE, output='sos'), x, axis=0), send
    return s, dict(room=3.8, delay=42, loud=-18.8,
                   master=[(1, 0, 1.02), (8, 3, 1.02), (9, 0, .97), (17, 0, .98), (24, 3, .92), (25, 0, .95), (31, 0, 1.06), (32, 3, 1.08),
                           (33, 0, 1.04), (38, 3, .95), (41, 0, 1), (44, 3, 1.02)],
                   sections=[(1, 'antes del sol'), (7, 'sus cuatro notas'), (9, 'la luz'), (17, 'huellas de dos'),
                             (25, 'lo que fue'), (31, 'vuelve el si'), (33, 'juntas'), (41, 'el re'), (44, 'bucle')])


TRACKS = dict(anden=anden, hielo=hielo, gira=gira, foto=foto, martes=martes, puente=puente, vuelta=vuelta, llegada=llegada, cabos=cabos, cruce=cruce, ratito=ratito)

if __name__ == '__main__':
    args = sys.argv[1:]
    stems = args[args.index('--stems') + 1] if '--stems' in args else None
    chosen = [a for a in args if a in TRACKS] or list(TRACKS)
    for slug in chosen:
        song, mix = TRACKS[slug]()
        song.finish(stems=stems, **mix)
