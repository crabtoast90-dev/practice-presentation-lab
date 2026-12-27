# Sound jobs of the one-week spy game.   python3 tools/spy/sounds.py music|sfx [name ...] > jobs.json   then gen.py, then sound-build.py
import json, sys
END = " Instrumental only, no voices, no words. Perfectly steady tempo, no big build, no ending, an even mood from start to finish."
M = {
 'hotel': "Quiet spy film underscore, exactly 84 BPM, 4/4, D minor. Muted upright bass walking softly, brushed snare, a sparse vibraphone, one low held string chord. Late night in a grand old hotel, restrained, patient, watchful." + END,
 'bar-bed': "Slow intimate hotel bar jazz trio, exactly 72 BPM, 4/4, G minor. Soft felt piano, upright bass, brushes. Smoky, elegant, a little dangerous, leaves plenty of room for talking." + END,
 'chase': "Tense film underscore for a night run through a building, exactly 132 BPM, 4/4, D minor. Driving low pulse on upright bass and muted electric guitar, tight hi-hat and rim clicks, short low string accents. Urgent, dry, close, controlled, not heroic." + END,
}
F = {
 'tick': (.5, "One soft dry wooden click, small old switch, very close, quiet"), 'open': (1.2, "Cardboard file folder flipped open and slapped flat on a wooden desk, one crisp sound, close"), 'day': (2.4, "One single low distant church bell strike over a quiet city at night, dark, long decay"),
 'step-1': (.5, "One single soft careful footstep of a leather boot on concrete, dry, close"), 'step-2': (.5, "One single light footstep, rubber sole on a hard corridor floor, quiet"), 'step-3': (.5, "One single careful slow boot step on linoleum, muffled"),
 'seen': (1.2, "Short tense low string stab with a sharp metallic edge, alert, suspense film"), 'copy': (1.6, "Small electronic data device chirps twice softly, hard drive whirr, quiet security office"), 'page': (.6, "One single sheet of thick paper turned, crisp and quiet"),
 'glass': (.8, "One heavy crystal glass set down gently on a bar counter, a small ice clink"), 'shot': (1.4, "One single suppressed pistol shot, dry mechanical snap, very short, in a carpeted room"), 'loud': (2.2, "One single loud unsuppressed pistol shot indoors, hard crack, long hotel corridor echo"),
 'door': (1.0, "Heavy hotel service door pushed open quickly and falling shut, solid thud"), 'alarm': (1.8, "Two way radio crackle then hurried footsteps of two men running on carpet, muffled, urgent"), 'car': (1.6, "Car passing slowly by in an underground car park, tyres on wet concrete, close"),
 'heart': (4.0, "Slow close heartbeat, six steady beats, deep and soft, nothing else"), 'cable': (2.0, "Old teleprinter types one short line and stops, mechanical, quiet room"), 'phone': (1.2, "Mobile phone vibrating twice on a wooden table, muted"), 'breath': (1.4, "One woman letting out one quiet relieved breath after running, close, natural"),
}
def job(kind, n):
    if kind == 'music': return dict(ep='google/lyria-3.5', out=f'hero/spy/music/{n}', note=f'music {n}', max=.1, input=dict(prompt=M[n]))
    s, t = F[n]; return dict(ep='fal-ai/elevenlabs/sound-effects/v3', out=f'hero/spy/sfx/{n}', note=f'sound {n}', max=max(.003, .002 * s + .001), input=dict(text=t, duration_seconds=s, prompt_influence=.5, output_format='mp3_44100_192'))
if __name__ == '__main__': print(json.dumps([job(sys.argv[1], n) for n in sys.argv[2:] or (M if sys.argv[1] == 'music' else F)], indent=1))
