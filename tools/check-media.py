"""Verify compressed audio, transcript agreement and both exports. No network."""
from pathlib import Path
import json,subprocess as sp,array,sys
root=Path(__file__).resolve().parents[1]
site=root/'site'
score=json.loads((site/'score.js').read_text(encoding='utf8').strip().removeprefix('const Course=').removesuffix(';'))
times=json.loads((site/'timing.js').read_text(encoding='utf8').split('const CueTimes=',1)[1].split(';\nfunction',1)[0])
locales=json.loads((site/'locales.js').read_text(encoding='utf8').split('const translations=',1)[1].split(';\nfor (',1)[0])
for name in score['lines']:score['lines'][name].update(locales[name])
def samples(f):
    raw=sp.check_output(['ffmpeg','-loglevel','error','-nostdin','-i',str(f),'-map','0:a:0','-f','s16le','-ar','8000','-ac','1','pipe:1'])
    return array.array('h',raw)
def check(lang):
    full=samples(site/'audio'/(lang+'.mp3'))
    last=0
    for name in score['order']:
        line=score['lines'][name]
        start,voice,end=line[lang+'T']
        assert last==start and start<voice<end,(lang,name)
        assert max(full[round(start*8000):round(voice*8000)])>250,(lang,name)
        assert line['en'].strip() and line['zh'].strip()
        last=end
    assert abs(len(full)/8000-last)<.04
    extra=[n for n in score['lines'] if n not in score['order']]
    for key in extra:
        prefix=score['feedback'][lang]
        data=samples(site/'audio'/f'{prefix}-{key}.mp3')
        assert len(data)>2400 and max(data)>250, (lang,key)
    print(lang,len(score['order']),'segments',last,'seconds',len(extra),'feedback clips')
    movie=root/'films'/f'LVS02-{lang}.mp4'
    if lang in ('zh','en'):assert movie.exists()
    if movie.exists():
        streams=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(movie)]))['streams']
        v,a=streams
        assert v['width']==1920 and v['height']==1080 and v['avg_frame_rate']=='24/1' and v['codec_name']=='h264'
        assert abs(float(v['duration'])-last)<.05 and abs(float(a['duration'])-last)<.05
        for l in ('zh','en','fr','es','de','ja','ko'):
            srt=movie.with_suffix('.'+l+'.srt').read_text(encoding='utf8')
            phrases=[]
            for n in score['order']:
                chunks=times[lang][n][l]
                assert ''.join(s for _,s in chunks).replace(' ','')==score['lines'][n][l].replace(' ',''),(n,l)
                start,_,finish=score['lines'][n][lang+'T']
                assert abs(chunks[0][0]-start)<.001 and all(start-.001<=at<finish for at,_ in chunks)
                phrases.extend(chunks)
            blocks=srt.strip().split('\n\n')
            assert [c.splitlines()[-1] for c in blocks]==[s for _,s in phrases]
            def ms(stamp):
                h,m,sec=stamp.replace(',','.').split(':')
                return 3600*int(h)+60*int(m)+float(sec)
            for i,block in enumerate(blocks):
                start,end=map(ms,block.splitlines()[1].split(' --> '))
                assert abs(start-phrases[i][0])<.001 and abs(end-(phrases[i+1][0] if i+1<len(blocks) else last))<.001 and end>start
        sp.run(['ffmpeg','-v','error','-xerror','-nostdin','-i',str(movie),'-f','null','-'],check=True)
        print('decoded',movie.name, v['nb_frames'],'frames')
if __name__=='__main__':
    assert set(score['roles'])=={'en','gb','ind','us','zh'}
    assert score['roles']['en'] == ['en-US-AndrewNeural','en-GB-ThomasNeural']
    for lang in score['roles']:check(lang)
