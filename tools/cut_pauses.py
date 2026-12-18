import subprocess,re,json,sys,os
src,dst=sys.argv[1],sys.argv[2]
KEEP_GAP=float(os.environ.get('KEEP_GAP', 0.12))   # har pause ko itna chhota kar do (seconds); a longer gap stretches a short voice-over
out=subprocess.run(['ffmpeg','-hide_banner','-i',src,'-af','silencedetect=noise=-38dB:d=0.18','-f','null','-'],capture_output=True,text=True).stderr
dur=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]))
st=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',out)]
en=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',out)]
sil=list(zip(st,en+[dur]*(len(st)-len(en))))
segs=[];cur=0.0
for a,b in sil:
    if a<=0.01: cur=max(cur,b-0.03); continue
    if b>=dur-0.01: segs.append((cur,a+0.05)); cur=None; break
    half=min(KEEP_GAP,b-a)/2   # never longer than the real pause (no overlap)
    segs.append((cur,a+half)); cur=b-half
if cur is not None: segs.append((cur,dur))
f=''.join(f"[0:a]atrim={a:.4f}:{b:.4f},asetpts=PTS-STARTPTS,afade=t=in:d=0.008,afade=t=out:st={b-a-0.008:.4f}:d=0.008[s{i}];" for i,(a,b) in enumerate(segs))
f+=''.join(f"[s{i}]" for i in range(len(segs)))+f"concat=n={len(segs)}:v=0:a=1[o]"
subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',src,'-filter_complex',f,'-map','[o]','-ar','48000','-ac','1',dst],check=True)
json.dump(segs,open('segments.json','w'))
print(len(segs),'hisse; pehle',round(dur,2),'s')
