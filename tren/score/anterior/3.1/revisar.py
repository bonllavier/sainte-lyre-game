"""Count close dissonances in the actual MIDI, excluding percussion and brief attacks."""
import tempfile
from pathlib import Path
import mido
import render


def revisar(score, piece):
    with tempfile.TemporaryDirectory() as folder:
        path = Path(folder) / 'track.mid'
        score.write_score(piece, path)
        midi = mido.MidiFile(path)
    notes = {}
    tick = 0
    bars = set()
    for msg in midi.tracks[0]:
        tick += msg.time
        if msg.type != 'note_on' or msg.channel == 9:
            continue
        key = msg.channel, msg.note
        if msg.velocity:
            notes[key] = tick
            continue
        start = notes.pop(key, tick)
        for (_, pitch), other in notes.items():
            overlap = max(start, other)
            if abs(pitch-msg.note) in (1, 13, 25) and tick-overlap > midi.ticks_per_beat/12:
                bars.add(1 + overlap // (piece[3]*midi.ticks_per_beat//2))
    assert not notes
    return sorted(bars)


if __name__ == '__main__':
    for track in render.tracks:
        print(track[1], revisar(render,track))
