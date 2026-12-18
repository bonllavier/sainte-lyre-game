"""Plucked-string guitar, ported from musical_theory_program/public/guitarra-sintesis.js.

Extended Karplus-Strong (Jaffe and Smith, 1983): two polarisations, a loss filter
calibrated by decay time, a first-order allpass for exact tuning, pick position,
dynamic brightness and a synthetic body. The feedback loop is solved one period
at a time with scipy, so a note costs a few milliseconds.
"""
import numpy as np
from scipy import signal

RATE = 44100
OPEN = [64, 59, 55, 50, 45, 40]          # first to sixth string
TIMBRES = {
    'acustica': dict(t60_grave=7.5, t60_agudo=3.4, agudos=30, pua=.13, ruido=.42,
                     entorchadas=(3, 4, 5, 6), cuerpo=.8, directo=.25, brillo=.85, desafinacion=.8, pastilla=0),
    'nilon': dict(t60_grave=5.5, t60_agudo=2.5, agudos=60, pua=.17, ruido=.22,
                  entorchadas=(4, 5, 6), cuerpo=.85, directo=.2, brillo=.5, desafinacion=.5, pastilla=0),
    # The clean electric of the notebook, with a longer sustain for a hollow body.
    'electrica': dict(t60_grave=10, t60_agudo=5.6, agudos=26, pua=.12, ruido=.3,
                      entorchadas=(4, 5, 6), cuerpo=0, directo=1, brillo=.7, desafinacion=.4, pastilla=.21),
}


def hz(midi):
    return 440 * 2 ** ((midi - 69) / 12)


def cuerda_para(midi, preferida=None):
    opciones = [(i + 1, midi - base) for i, base in enumerate(OPEN) if 0 <= midi - base <= 22]
    if not opciones:
        return (6, midi - 40) if midi < 40 else (1, midi - 64)
    for c, t in opciones:
        if c == preferida:
            return c, t
    return min(opciones, key=lambda p: abs(p[1] - 4))


def _retardo_paso_bajo(a, w):
    return np.arctan2(a * np.sin(w), 1 - a * np.cos(w)) / w


def _retardo_paso_todo(c, w):
    fase = np.arctan2(-np.sin(w), c + np.cos(w)) - np.arctan2(-c * np.sin(w), 1 + c * np.cos(w))
    return -fase / w


def _coef_paso_todo(d, w):
    lo, hi = -.99, .99
    for _ in range(40):
        mid = (lo + hi) / 2
        if _retardo_paso_todo(mid, w) > d:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def _coef_perdidas(f0, db, fref=3000):
    w = 2 * np.pi * min(fref, .45 * RATE) / RATE

    def perdida(a):
        return -20 * np.log10((1 - a) / np.hypot(1 - a * np.cos(w), a * np.sin(w))) * f0
    lo, hi = 0, .97
    if perdida(hi) < db:
        return hi
    for _ in range(40):
        mid = (lo + hi) / 2
        if perdida(mid) < db:
            lo = mid
        else:
            hi = mid
    return (lo + hi) / 2


def _vibrar(largo, exc, periodo, f0, t60, db_agudos):
    w = 2 * np.pi * f0 / RATE
    a = _coef_perdidas(f0, db_agudos)
    g = 10 ** (-3 / (f0 * t60))
    resto = periodo - _retardo_paso_bajo(a, w)
    N = max(2, int(np.floor(resto - .5)))
    c = _coef_paso_todo(resto - N, w)
    b0 = g * (1 - a)
    x = np.zeros(largo + N)
    x[:len(exc)] = exc
    y = np.zeros(largo + N)
    z1 = np.zeros(1)
    z2 = np.zeros(1)
    prev = np.zeros(N)
    for start in range(0, largo, N):
        end = min(start + N, largo)
        v = prev[:end - start]
        pb, z1 = signal.lfilter([b0], [1, -a], v, zi=z1)
        pt, z2 = signal.lfilter([c, 1], [1, c], pb, zi=z2)
        y[start:end] = x[start:end] + pt
        prev = y[start:end]
    return y[:largo]


def pulsar(midi, vel=.7, timbre='electrica', cuerda=None, ligado=False, apagada=False,
           variante=0, largo_max=None):
    """One plucked note as a mono array, like renderizar() in the notebook."""
    t = TIMBRES[timbre]
    f0 = hz(midi)
    periodo = RATE / f0
    vel = float(np.clip(vel, .05, 1))
    c, traste = cuerda_para(midi, cuerda)
    bajo = midi < 40
    traste = max(0, traste)
    entorchada = c in t['entorchadas'] or bajo
    oscuridad = (1 + .03 * traste) * (1.3 if entorchada else 1) * (1.8 if bajo else 1)
    rng = np.random.default_rng(midi * 7919 + c * 104729 + variante * 15485863 + round(vel * 8))
    x = np.clip(np.log(f0 / 82.4) / np.log(1047 / 82.4), 0, 1)
    t60 = t['t60_grave'] * (t['t60_agudo'] / t['t60_grave']) ** x * max(.65, 1 - .01 * traste)
    db_agudos = t['agudos'] * oscuridad
    if apagada:
        t60, db_agudos = .32, db_agudos * 6

    L = max(2, round(periodo))
    beta = (.24 if bajo else t['pua']) * (.9 + .2 * rng.random())
    vertice = max(1, round(beta * L))
    n = np.arange(L)
    tri = np.where(n < vertice, n / vertice, (L - n) / max(1, L - vertice))
    ruido = rng.uniform(-1, 1, L)
    M = max(1, round(beta * L))
    r = ruido - np.r_[np.zeros(M), ruido[:-M]][:L] * .85
    mezcla = .12 if ligado else t['ruido']
    exc = (1 - mezcla) * (2 * tri - 1) + mezcla * r
    b = .86 - .72 * vel * t['brillo']
    if ligado:
        b = min(.93, b + .22)
    if apagada:
        b = min(.96, b + .3)
    exc = signal.lfilter([1 - b], [1, -b], exc)
    exc -= exc.mean()

    tope = t60 + .08 if apagada else (5 if f0 < 150 else 4 if f0 < 400 else 3.4)
    if largo_max:
        tope = min(tope, largo_max)
    largo = int(np.ceil(RATE * min(tope, t60 * .95 + .15)))
    det = 2 ** (-t['desafinacion'] / 1200)
    out = .64 * _vibrar(largo, exc, periodo, f0, t60, db_agudos)
    out += .36 * _vibrar(largo, exc, periodo * det, f0 / det, t60 * .55, db_agudos * 1.25)
    if t['pastilla']:
        P = max(1, round(t['pastilla'] * periodo))
        out[P:] -= .9 * out[:-P].copy()
    if not ligado:
        clic = round(RATE * .004)
        hp = np.diff(rng.uniform(-1, 1, clic + 1))
        out[:clic] += hp * .07 * vel * (1 - np.arange(clic) / clic)
    ventana = min(largo, round(RATE * .25))
    rms = np.sqrt(np.mean(out[:ventana] ** 2)) or 1
    objetivo = .17 * (.3 + .7 * vel ** 1.2) * (.75 if ligado else 1)
    k = min(objetivo / rms, .6 * (.3 + .7 * vel) / (np.abs(out).max() or 1))
    fundido = round(RATE * .025)
    out *= k
    out[-fundido:] *= np.linspace(1, 0, fundido)
    return out


def curvar(nota, cents):
    """Read a rendered note at a time-varying detune, as a buffer source would."""
    paso = 2 ** (np.asarray(cents) / 1200)
    if np.ndim(paso) == 0:
        paso = np.full(len(nota), float(paso))
    pos = np.concatenate([[0], np.cumsum(paso[:-1])])
    pos = pos[pos < len(nota) - 1]
    return np.interp(pos, np.arange(len(nota)), nota)


def cuerpo(timbre):
    """Direct impulse plus damped resonances at typical guitar body modes."""
    nilon = timbre == 'nilon'
    modos = ([[96, .11, 2.2], [185, .07, 2], [228, .055, 1.2], [370, .045, 1], [495, .035, .8],
              [660, .028, .7], [910, .02, .55], [1200, .016, .4], [1750, .011, .3]] if nilon else
             [[98, .12, 1.8], [196, .07, 2.1], [242, .06, 1.3], [390, .045, 1.1], [525, .035, .9],
              [700, .03, .8], [960, .022, .7], [1260, .018, .6], [1820, .012, .5], [2650, .008, .45]])
    largo = round(RATE * .25)
    n = np.arange(largo)
    ir = np.zeros(largo)
    ir[0] = 1
    for f, tau, realce in modos:
        ts = tau * RATE
        ir[1:] += (2 * realce / ts * np.sin(2 * np.pi * f * n / RATE) * np.exp(-n / ts))[1:]
    rng = np.random.default_rng(77 if nilon else 99)
    hp = np.diff(rng.uniform(-1, 1, largo + 1))
    ir[1:] += (hp * (.012 if nilon else .02) * np.exp(-n / (RATE * .012)))[1:]
    return ir


def amplificar(pista, timbre):
    """Body, presence and tone stage of the notebook's guitar bus, on a mono track."""
    t = TIMBRES[timbre]
    sos = signal.butter(2, 55, 'highpass', fs=RATE, output='sos')
    x = signal.sosfilt(sos, pista)
    corte = {'electrica': 6200, 'nilon': 7500, 'acustica': 12000}[timbre]
    x = signal.sosfilt(signal.butter(2, corte, fs=RATE, output='sos'), x)
    if t['cuerpo']:
        x = t['directo'] * x + t['cuerpo'] * signal.oaconvolve(x, cuerpo(timbre))[:len(x)]
    return x
