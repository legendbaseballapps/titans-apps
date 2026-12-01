# Writes demo/index.html with tools/demo-data.json baked in. Run after demo-build.js.
# Paths are relative to this file, so it runs from any folder on any computer.
# UTF-8 is explicit: Windows would otherwise read and write the page as cp1252.
import json, html, os
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
d = json.load(open(os.path.join(ROOT, 'tools', 'demo-data.json'), encoding='utf-8'))
tpl = open(os.path.join(ROOT, 'tools', 'demo-page.tpl.html'), encoding='utf-8').read()
J = lambda o: json.dumps(o, separators=(',', ':')).replace('</', '<\\/')
out = tpl.replace('/*DATA*/null', J(d['keys'])).replace('/*LIVE*/null', J(d.get('live', {}).get('keys')))
open(os.path.join(ROOT, 'demo', 'index.html'), 'w', encoding='utf-8', newline='').write(out)
print('demo/index.html', len(out), 'bytes')
