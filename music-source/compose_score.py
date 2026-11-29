"""Original two-minute score. No samples, recordings, borrowed melodies or network calls.

Requires NumPy/SciPy to re-render; the website plays the bundled MP3 without them.
Usage: python3 music-source/compose_score.py /tmp/bharat-score.wav
"""
import sys
import numpy as np
from scipy import signal
from scipy.io import wavfile

SR = 24000
DURATION = 120
rng = np.random.default_rng(18571947)
mix = np.zeros((SR * DURATION, 2), dtype=np.float32)

def hz(midi):
    return 440 * 2 ** ((midi - 69) / 12)

def envelope(t, length, attack, release):
    return np.minimum(t / attack, 1) * np.minimum(np.maximum(length-t, 0) / release, 1)

def note(start, length, midi, volume, voice='strings', pan=0):
    count = min(int((DURATION-start)*SR), int(length*SR))
    if count <= 0:
        return
    t = np.arange(count, dtype=np.float32) / SR
    f = hz(midi)
    out = np.zeros(count, dtype=np.float32)
    if voice == 'strings':
        for detune in [-.0027, 0, .0031]:
            phase = 2*np.pi*f*(1+detune)*t + .08*np.sin(2*np.pi*4.8*t)
            for harmonic, strength in enumerate([1,.27,.13,.07,.035],1):
                out += strength/3 * np.sin(phase*harmonic)
        out *= envelope(t,length,.85,2.2) * (.93+.035*np.sin(2*np.pi*.29*t))
    elif voice in ('piano','pluck'):
        for harmonic in range(1,8):
            out += np.sin(2*np.pi*f*harmonic*t) * np.exp(-t*(.55+harmonic*.44)) / harmonic**1.65
        out *= envelope(t,length,.008,.3)
    elif voice == 'flute':
        phase=2*np.pi*f*t + .12*np.sin(2*np.pi*5.2*t)*np.minimum(t,1)
        out=np.sin(phase)+.18*np.sin(2*phase)+.035*np.sin(3*phase)
        breath=signal.sosfilt(signal.butter(2,2500,fs=SR,output='sos'),rng.standard_normal(count)).astype(np.float32)
        out += breath*.035
        out *= envelope(t,length,.17,.7) * (.92+.025*np.sin(2*np.pi*3*t))
    elif voice == 'bell':
        for harmonic, strength in [(1,1),(2,.33),(3,.10),(4,.04)]:
            out += np.sin(2*np.pi*f*harmonic*t)*np.exp(-t*(.7+harmonic*.22))*strength
        out *= envelope(t,length,.008,.5)
    index=int(start*SR)
    mix[index:index+count,0] += out*volume*np.sqrt((1-pan)/2)
    mix[index:index+count,1] += out*volume*np.sqrt((1+pan)/2)

def drum(start, level=.035, high=False):
    length=.7 if not high else .25
    t=np.arange(int(length*SR),dtype=np.float32)/SR
    if high:
        noise=rng.standard_normal(t.size).astype(np.float32)
        out=signal.sosfilt(signal.butter(2,[900,4200],btype='bandpass',fs=SR,output='sos'),noise)*np.exp(-t*24)
    else:
        phase=2*np.pi*(48*t + 65*.035*(1-np.exp(-t/.035)))
        out=np.sin(phase)*np.exp(-t*7)
    index=int(start*SR); count=min(out.size,mix.shape[0]-index)
    if count>0: mix[index:index+count] += out[:count,None]*level

# Cues follow the actual chapter durations. Notes and phrases were authored for this project.
sections=[
 (0,22,[[50,57,60],[46,53,57],[53,57,60],[48,55,60]],.025),
 (22,44,[[50,57,62],[48,55,60],[46,53,58],[50,57,60]],.033),
 (44,52,[[50,57,60],[48,55,60],[46,53,57],[45,52,57]],.039),
 (52,62,[[50,57,60],[45,52,57]],.020),
 (62,72,[[53,57,60],[58,62,65],[48,55,60],[53,57,62]],.043),
 (72,87,[[53,57,60],[58,62,65],[50,57,62],[48,55,60]],.040),
 (87,97,[[53,60,67],[48,55,62],[50,57,64],[53,60,65]],.025),
 (97,107,[[53,57,60],[48,55,60],[50,57,62],[58,62,65]],.047),
 (107,120,[[53,57,60],[58,62,65],[53,60,67]],.034),
]
for start,end,chords,level in sections:
    step=(end-start)/len(chords)
    for i,chord in enumerate(chords):
        at=start+i*step
        for n,midi in enumerate(chord):
            note(at,min(step+2.3,DURATION-at),midi,level,'strings',[-.55,.1,.55][n])
        note(at,min(step+1,DURATION-at),chord[0]-12,level*.9,'strings',-.1)

# Sparse original motifs: the same interval idea becomes warmer after the midnight threshold.
phrases=[
 (2,[62,65,67,69,65,62],[1.2,1.0,1.6,2.1,1.4,2.4],.051),
 (13,[69,67,65,62,60,62],[1.2,1.1,1.4,1.5,1.2,2.1],.048),
 (23,[62,65,67,69,72,69,67,65],[.9,.9,1.0,1.2,1.2,.9,.9,1.5],.050),
 (34,[65,67,69,67,65,62],[1.2,1.2,1.6,1.2,1.2,2.2],.054),
 (45,[62,65,67,69,67],[.9,.9,1.2,1.2,2.2],.050),
 (53,[65,64,62,60,62],[1.4,1.4,1.5,1.4,2.3],.044),
 (63,[65,69,72,74,72,69,67,65],[.9,.9,1.2,1.3,.8,.8,.8,1.2],.057),
 (74,[65,67,69,72,69,67,65],[1.2,1.2,1.4,1.7,1.2,1.2,2.1],.055),
 (98,[65,69,72,74,76,74,72,69],[.8,.8,.8,1.2,1.2,.8,.8,1.4],.061),
 (108,[69,67,65,62,65],[1.1,1.1,1.5,1.5,2.8],.050),
]
for start,notes,lengths,level in phrases:
    cursor=start
    for midi,length in zip(notes,lengths):
        note(cursor,length+.25,midi,level,'flute',.12)
        if 62<=start<87: note(cursor,length+1,midi-12,level*.5,'piano',-.4)
        cursor+=length

# Keep the original gentle pulse, with room for silence during the grief cue.
beat=60/72
for start,end,section in [(22,52,1),(72,87,5),(97,107,7)]:
    for index,cursor in enumerate(np.arange(start,end-.5,beat)):
        if index%2==0: drum(cursor,.023 if start<44 else .031)
        if index%4==3: drum(cursor,.022,True)
        chords=sections[section][2]
        chord=chords[(index//8)%len(chords)]
        note(cursor,2.4,chord[index%3]+12,.017,'pluck',-.25 if index%2 else .25)
for i,at in enumerate(np.arange(88,96,.83)):
    note(float(at),3,[77,81,84,86,84,81,79,77][i%8],.023,'bell',(-1)**i*.45)
for midi in [53,60,65,69,74]: note(114,6,midi,.026,'strings',(midi-63)/40)

# Original synthetic room response, not a third-party impulse or sampled hall.
ir_length=int(2.8*SR)
t=np.arange(ir_length)/SR
ir=rng.standard_normal(ir_length)*np.exp(-t/0.65)
ir=signal.sosfilt(signal.butter(2,4500,fs=SR,output='sos'),ir)
ir[:int(.042*SR)]=0
ir=ir/(np.sqrt(np.sum(ir*ir))+1e-9)*.16
for channel in range(2):
    tail=signal.fftconvolve(mix[:,channel],np.roll(ir,channel*311),mode='full')[:mix.shape[0]]
    mix[:,channel]+=tail.astype(np.float32)
mix=signal.sosfilt(signal.butter(2,35,btype='highpass',fs=SR,output='sos'),mix,axis=0).astype(np.float32)
mix*=np.minimum(np.arange(mix.shape[0])/(SR*2),1)[:,None]
mix*=np.minimum(np.arange(mix.shape[0],0,-1)/(SR*4),1)[:,None]
peak=float(np.max(np.abs(mix)))
mix*=.78/max(peak,.01)
wavfile.write(sys.argv[1],SR,(np.clip(mix,-1,1)*32767).astype(np.int16))
print(f'Original score: {DURATION}s stereo, peak normalized; {sys.argv[1]}',flush=True)
