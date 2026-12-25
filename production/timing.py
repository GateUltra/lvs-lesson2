"""Build phrase cues and companion SRTs from the final MP3s. No TTS service required."""
import json,re,subprocess
from pathlib import Path
import numpy as np
base=Path(__file__).resolve().parent
site=base.parent/'site'
(base.parent/'films').mkdir(exist_ok=True)
data=json.loads((site/'score.js').read_text(encoding='utf-8').strip().removeprefix('const Course=').rstrip(';'))
extra=json.loads((site/'locales.js').read_text(encoding='utf8').split('const translations=',1)[1].split(';\nfor (',1)[0])
assert extra.keys()==data['lines'].keys()
for key,vals in extra.items():
    assert set(vals)=={'de','es','fr','ja','ko'} and all(s.strip() for s in vals.values())
    data['lines'][key].update(vals)
def ts(f):
    m=round(f*1000)
    return f'{m//3600000:02}:{m//60000%60:02}:{m//1000%60:02},{m%1000:03}'
def split(text,seconds):
    n=len(text)
    if seconds<5.95:return [text]
    stops=[p.end() for p in re.finditer(r'[。？！；]|[.!?;](?=\s+)',text)]
    mid=[p.end() for p in re.finditer(r'[，：]|[,:\u2014](?=\s+)',text)]
    valid=lambda i:.22<i/n<.78
    candidates=list(filter(valid,stops)) or list(filter(valid,mid))
    if not candidates:return [text]
    j=min(candidates,key=lambda x:abs(x-n/2))
    return [text[:j].strip(),text[j:].strip()]
cuts={}
for track in data['roles']:
    pcm=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-i',str(site/'audio'/(track+'.mp3')),'-ac','1','-ar','8000','-f','s16le','-']),dtype='<i2').astype(float)
    energy=np.convolve(np.abs(pcm[:len(pcm)//80*80].reshape(-1,80)).mean(1),np.ones(9)/9,'same')
    trackcuts=cuts[track]={}
    for lang in ['zh','en','de','es','fr','ja','ko']:
        events=[]
        for k in data['order']:
            line=data['lines'][k]
            a,b,end=line[track+'T']
            chunks=split(line[lang],b-a)
            marks=[a]
            if len(chunks)>1:
                frac=len(chunks[0])/sum(map(len,chunks))
                target=a+(b-a)*min(.73,max(.27,frac))
                window=np.arange(round(max(a+1.6,target-.68)*100),round(min(b-1.6,target+.68)*100))
                if len(window):
                    cost=np.log1p(energy[window])+abs(window/100-target)*3
                    target=window[np.argmin(cost)]/100
                marks.append(target)
            marks.append(end)
            trackcuts.setdefault(k,{})[lang]=[[round(t,4),s] for t,s in zip(marks,chunks)]
            for t,u,s in zip(marks,marks[1:],chunks):
                events.append(f'{len(events)+1}\n{ts(t)} --> {ts(u)}\n{s}\n\n')
        (base/f'{track}.{lang}.srt').write_text(''.join(events),encoding='utf8')
        if track in ('zh','en'):
            (base.parent/'films'/f'LVS02-{track}.{lang}.srt').write_text(''.join(events),encoding='utf8')
    print(track,'timed',len(trackcuts),'cues')
(site/'timing.js').write_text('const CueTimes='+json.dumps(cuts,ensure_ascii=False,separators=(',',':'))+''';
function phraseAt(key,sec,lang=cc){
 const linesForKey=CueTimes[trackKey(voice)]?.[key]?.[lang];
 if(!linesForKey)return caption(lines[key]);
 const cue=linesForKey.findLast(c=>sec>=c[0]-.0001)||linesForKey[0];
 return cue[1];
}
''',encoding='utf8')
