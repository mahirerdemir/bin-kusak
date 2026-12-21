import os
import http.server,threading
from playwright.sync_api import sync_playwright as P
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','dist'),**k)
    def log_message(s,*a): pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',8126),Q);threading.Thread(target=sv.serve_forever,daemon=True).start()
with P() as p:
    g=p.chromium.launch().new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('http://127.0.0.1:8126/index.html');g.wait_for_timeout(300);g.click('[data-start]')
    g.evaluate("()=>{const o=JSON.parse(localStorage['bin-kusak-2']);for(const k of['marks','imp','prac','hab','guard','el'])delete o[k];o.t=3;o.ev='avci';o.pick=0;localStorage['bin-kusak-2']=JSON.stringify(o)}");g.reload();g.wait_for_timeout(300);g.click('#go');g.wait_for_timeout(200);print('eski kayıt:',g.inner_text('#h'),er)
