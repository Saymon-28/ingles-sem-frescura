#!/usr/bin/env python3
"""Gera kids.html (app infantil, sem login) a partir de index.html.
RODAR SEMPRE que index.html mudar (versão, scripts): python3 tools/make-kids.py"""
import re,os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
h=open('index.html',encoding='utf-8').read()
def sub(a,b,count=1):
    global h
    assert a in h,a
    h=h.replace(a,b,count)
sub('<title>Inglês Saymon</title>','<title>Inglês Kids</title>')
h=re.sub(r'<meta name="description" content="[^"]*">','<meta name="description" content="Inglês divertido para crianças: lições, jogos e conquistas.">',h,count=1)
sub('<meta name="apple-mobile-web-app-title" content="Inglês Saymon">','<meta name="apple-mobile-web-app-title" content="Inglês Kids">')
sub('<meta name="theme-color" content="#03050d">','<meta name="theme-color" content="#7c4dff">')
sub('<link rel="manifest" href="manifest.json">','<link rel="manifest" href="manifest-kids.json">')
sub('<link rel="icon" href="icon.svg" type="image/svg+xml">','<link rel="icon" href="icon-kids.svg" type="image/svg+xml">')
sub('<link rel="apple-touch-icon" href="icon-180.png">','<link rel="apple-touch-icon" href="icon-kids-180.png">')
m=re.search(r'<script src="kids-parent\.js\?v=(\d+)"></script>',h)
assert m
sub(m.group(0),m.group(0)+'\n<script src="kids-only.js?v='+m.group(1)+'"></script>')
i=h.index('<script>')
h=h[:i]+'<script>window.KIDS_ONLY=true</script>\n'+h[i:]
open('kids.html','w',encoding='utf-8').write(h)
print('kids.html gerado,',len(h),'bytes')
