#!/usr/bin/env python3
"""Vignettes des pages du document d'exemple et image de partage (og.png). Usage : python3 tools/images.py"""
import functools,http.server,threading,os,io
from PIL import Image
from playwright.sync_api import sync_playwright
R=os.path.abspath(os.path.join(os.path.dirname(__file__),'..'));O=R+'/assets/img';os.makedirs(O,exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=R));threading.Thread(target=srv.serve_forever,daemon=True).start()
B=f'http://127.0.0.1:{srv.server_port}/'
V=[('couverture','make','^$'),('modes','make','lévation de murs en blocs'),('secours','make','En cas d’accident'),('accueil','make','Annexe : accueil'),('verif','make','Annexe : suivi'),('courrier','make','Vous trouverez ci-joint'),('emargement','make','Annexe : feuille'),('terrain','terrain','lévation de murs')]
with sync_playwright() as p:
    b=p.chromium.launch();t=b.new_page(viewport=dict(width=840,height=1188));t.goto(B+'index.html')
    for s in ('kit/pdf.js','assets/data-risques.js','assets/data-metiers.js','assets/doc.js'):
        t.evaluate("s=>new Promise(r=>{const e=document.createElement('script');e.src=s;e.onload=r;document.head.append(e)})",s)
    for n,f,m in V:
        g=t.evaluate("""([f,m])=>{const d=PPSPS[f](PPSPS.EXEMPLE,null);d.finish();let i=0;if(m!=='^$'){i=d.pages.findIndex((p,k)=>(f==='terrain'||k>7)&&p.ops.some(o=>o[0]==='t'&&o[3].includes(m)&&(m!=='En cas d’accident'||o[5]>40)))}document.body.innerHTML='<div style="position:fixed;inset:0;background:#fff;z-index:9999">'+d.svg(i)+'</div>';return i}""",[f,m])
        im=Image.open(io.BytesIO(t.screenshot())).convert('RGB').resize((630,891),Image.LANCZOS);im.save(f'{O}/{n}.webp',quality=72,method=6);print(n,'page',g+1,os.path.getsize(f'{O}/{n}.webp')//1024,'Ko')
    if os.path.exists(R+'/tools/og.html'):
        t.set_viewport_size(dict(width=1200,height=630));t.goto(B+'tools/og.html');t.wait_for_timeout(500);t.screenshot(path=R+'/og.png');im=Image.open(R+'/og.png').convert('P',palette=Image.ADAPTIVE,colors=128);im.save(R+'/og.png',optimize=True);print('og.png',os.path.getsize(R+'/og.png')//1024,'Ko')
    b.close()
