# Builds ../data.js from data.tpl.js and units.json (parsed from EVO price-list PDFs).
import json,sys,os
here=os.path.dirname(os.path.abspath(__file__))
U=json.load(open(sys.argv[1] if len(sys.argv)>1 else os.path.join(here,'units.json')))
t=open(os.path.join(here,'data.tpl.js')).read()
for k in ('ev','gd','pk'):
    t=t.replace('__'+k.upper()+'__','['+',\n    '.join(json.dumps({x:y for x,y in u.items() if y is not None},ensure_ascii=False) for u in U[k])+']')
open(os.path.join(here,'..','data.js'),'w').write(t)
print('ok')
