import sys,re
import os
W=os.path.dirname(os.path.abspath(__file__))+'/'
eng=open(W+'engine.html').read()
imgs={k:open(W+f'img_{k}.txt').read() for k in ['lat','back','head']}
def build(title,files,sclist,out):
    js=open(W+'helpers.js').read()+'\n'+''.join(open(W+f).read()+'\n' for f in files)+f'const SC=[{sclist}];\n'
    s=eng.replace('__TITLE__',title).replace('/*__SCENES__*/',js)
    s=s.replace('__IMG_LAT__',imgs['lat']).replace('__IMG_BACK__',imgs['back']).replace('__IMG_HEAD__',imgs['head'])
    open(out,'w').write(s)
a=sys.argv[1]
if a=='frontal': build('El lóbulo frontal',['frontal.js'],'...SC_FRONTAL',''+os.environ.get('OUT','/tmp/out/')+'lobulo_frontal.html')
if a=='parietal': build('El lóbulo parietal',['parietal.js'],'...SC_PARIETAL',''+os.environ.get('OUT','/tmp/out/')+'lobulo_parietal.html')
if a=='occipital': build('El lóbulo occipital',['occipital.js'],'...SC_OCCIPITAL',''+os.environ.get('OUT','/tmp/out/')+'lobulo_occipital.html')
if a=='todos': build('Los lóbulos del cerebro',['intro.js','frontal.js','parietal.js','temporal.js','occipital.js'],'...SC_INTRO,...SC_FRONTAL,...SC_PARIETAL,...SC_TEMPORAL,...SC_OCCIPITAL,...SC_FINAL',''+os.environ.get('OUT','/tmp/out/')+'lobulos_del_cerebro_completo.html')
if a=='intro': build('Los lóbulos del cerebro: presentación',['intro.js'],'...SC_INTRO',''+os.environ.get('OUT','/tmp/out/')+'intro.html')
if a=='final': build('Los lóbulos del cerebro: despedida',['intro.js'],'...SC_FINAL',''+os.environ.get('OUT','/tmp/out/')+'final.html')
