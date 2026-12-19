#!/usr/bin/env python3
"""Gera os áudios (mp3) das falas do app com a voz neural Kokoro (offline) e o índice audio-index.js.
Pré-requisitos: pip install kokoro-onnx soundfile numpy ; modelo kokoro-v1.0.int8.onnx e voices-v1.0.bin
(https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0) em /tmp/kk.
Uso: python3 tools/make-audio.py [shard N_SHARDS]   (rodar 'index' no fim: python3 tools/make-audio.py index)"""
import json,os,sys,subprocess
ROOT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
AUD=os.path.join(ROOT,'audio');os.makedirs(AUD,exist_ok=True)
M=(1<<64)-1
def cyrb53(s,seed=0):
    # igual ao JS (Math.imul em 32 bits)
    def imul(a,b):return (a*b)&0xFFFFFFFF
    h1=0xdeadbeef^seed;h2=0x41c6ce57^seed
    for ch in s.encode('utf-16-le').decode('utf-16-le'):
        pass
    units=[]
    b=s.encode('utf-16-le')
    for i in range(0,len(b),2):units.append(b[i]|(b[i+1]<<8))
    for c in units:
        h1=imul(h1^c,2654435761);h2=imul(h2^c,1597334677)
    h1=imul(h1^(h1>>16),2246822507)^imul(h2^(h2>>13),3266489909)
    h2=imul(h2^(h2>>16),2246822507)^imul(h1^(h1>>13),3266489909)
    h1&=0xFFFFFFFF;h2&=0xFFFFFFFF
    return 4294967296*(2097151&h2)+h1
def key(pack,voice,text):return format(cyrb53(pack+voice+'|'+text),'x')
def items():
    d=json.load(open(os.path.join(ROOT,'tools','audio-texts.json'),encoding='utf-8'))
    out=[('D',x['voice'],x['text']) for x in d['dialogs']]+[('L','af_heart',t) for t in d['lessons']]
    seen=set();res=[]
    for p,v,t in out:
        k=key(p,v,t)
        if k in seen:continue
        seen.add(k);res.append((p,v,t,k))
    return res
SPEED={'D':0.75,'L':0.9}
if __name__=='__main__':
    its=items()
    if len(sys.argv)>1 and sys.argv[1]=='index':
        have=sorted(f[:-4] for f in os.listdir(AUD) if f.endswith('.mp3') and not f.endswith('.tmp.mp3'))
        open(os.path.join(ROOT,'audio-index.js'),'w').write('/* gerado por tools/make-audio.py */\nconst AUDIO_PACK=new Set("'+' '.join(have)+'".split(" "));\n')
        print(len(have),'áudios no índice,',sum(os.path.getsize(os.path.join(AUD,f+'.mp3')) for f in have)//1024,'KB');sys.exit()
    shard,n=(int(sys.argv[1]),int(sys.argv[2])) if len(sys.argv)>2 else (0,1)
    from kokoro_onnx import Kokoro
    import numpy as np
    import onnxruntime as ort
    so=ort.SessionOptions();so.intra_op_num_threads=1;so.inter_op_num_threads=1
    k=Kokoro.from_session(ort.InferenceSession('/tmp/kk/kokoro.onnx',sess_options=so,providers=['CPUExecutionProvider']),'/tmp/kk/voices.bin')
    mine=[x for i,x in enumerate(its) if i%n==shard]
    for j,(p,v,t,kk) in enumerate(mine):
        f=os.path.join(AUD,kk+'.mp3')
        if os.path.exists(f):continue
        try:
            s,sr=k.create(t,voice=v,speed=SPEED[p],lang='en-us')
            pcm=(np.clip(s,-1,1)*32767).astype('<i2').tobytes()
            r=subprocess.run(['ffmpeg','-loglevel','error','-y','-f','s16le','-ar',str(sr),'-ac','1','-i','-','-b:a','32k','-ar','24000',f+'.tmp.mp3'],input=pcm)
            os.replace(f+'.tmp.mp3',f)
        except Exception as e:print('ERRO',kk,t[:40],e,flush=True)
        if j%25==0:print(shard,j,'/',len(mine),flush=True)
