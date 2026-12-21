import os
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'ekran');os.makedirs(OUT,exist_ok=True)
import http.server,threading,random
from playwright.sync_api import sync_playwright as P
class Q(http.server.SimpleHTTPRequestHandler):
    def __init__(s,*a,**k): super().__init__(*a,directory=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','dist'),**k)
    def log_message(s,*a): pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',8125),Q);threading.Thread(target=sv.serve_forever,daemon=True).start()
random.seed(4)
with P() as p:
    b=p.chromium.launch()
    for nm,w,h,yer in(('m',390,760,'ova'),('d',1280,820,'yamac')):
        c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=2 if nm=='m' else 1,reduced_motion='reduce');g=c.new_page();er=[]
        g.on('pageerror',lambda e:er.append(str(e)));g.add_init_script("let n=9;Math.random=()=>(n=(n*16807)%2147483647)/2147483647");g.goto('http://127.0.0.1:8125/index.html');g.wait_for_timeout(500)
        S=lambda n:(g.wait_for_timeout(250),g.screenshot(path=os.path.join(OUT,f'{nm}{n}.png')))
        g.click('#y-'+yer);S('0');g.click('[data-start]');S('1');t=0;era=0;cs=[]
        def clear():
            for _ in range(6):
                if g.locator('#cok').is_visible():
                    cs.append((t,g.inner_text('#coach b')));S('c%d'%len(cs));g.click('#cok')
        while g.inner_text('#go')!='Bilanço':
            clear();e=g.evaluate("JSON.parse(localStorage['bin-kusak-2']).era")
            if e!=era:era=e;S(f'e{e}')
            if g.locator('#adv').is_visible() and random.random()<.8:
                g.click('#adv');S('rule') if g.locator('#in .fc').count()>1 else None
                if t in(8,20,31):S('adv%d'%t)
                o=g.locator('#in .op:not([disabled])[aria-pressed=false]')
                if g.locator('[data-settle]').count():
                    x=g.locator('[data-settle]')
                    if x.is_enabled():x.click()
                    else:g.click('.act [data-x]')
                elif o.count() and g.locator('#ok').count(): o.nth(random.randrange(o.count())).click();g.click('#ok')
                else: g.locator('.act [data-x]').first.click()
            if t==9:
                S('dene1');g.click('#by');g.click('#tab-list');S('dene2');g.click('.act [data-x]');g.click('#by');g.click('#tab-tarih');S('dene3');g.keyboard.press('Escape');g.click('#zhelp');S('nasil');g.click('.act [data-x]')
            if t==15:g.click('#by');g.click('#tab-dunya');S('dunya');g.click('.act [data-x]')
            if t==17:
                for k in'MDN':g.click('#g-'+k);S('st'+k);g.click('.act [data-x]')
            if t in(12,) and g.locator('#by').is_visible():g.click('#by');g.click('#tab-fikir') if g.locator('#tab-fikir').is_enabled() else None;S('fikir');g.click('.act [data-x]')
            if t in(6,16,22,28,36,44):
                g.click('#by');g.click('#tab-list');S('list%d'%t);g.locator('#in [data-r]').nth(random.randrange(g.locator('#in [data-r]').count())).click();S('rule%d'%t)
                o=g.locator('#in .op:not([disabled])[aria-pressed=false]')
                if t==28 and g.locator('[data-free]').count():g.click('[data-free]')
                elif o.count():o.nth(random.randrange(o.count())).click();g.click('#ok');S('ana%d'%t)
                else:g.keyboard.press('Escape')
            if t in(0,24) or random.random()<.45:
                g.click('#ev' if t==0 else '#evb') if g.locator('#evb').is_visible() or t==0 else None
                if g.locator('#in [data-o]').count():
                    n=g.locator('#in [data-o]').count();g.locator('#in [data-o]').nth(random.randrange(n)).click()
                    if t in(0,24):S('dil%d'%t)
                    g.click('#ok')
            if t==0:S('2')
            if t==5:S('bekle')
            ff=g.locator('#ff').is_visible() and g.locator('#ff').is_enabled() and random.random()<.2
            g.click('#ff' if ff else '#go');g.wait_for_selector('#dlg.pop[open]')
            if ff:S('ff%d'%t);t=g.evaluate("JSON.parse(localStorage['bin-kusak-2']).t")-1
            if t in(0,13,30):S('oz%d'%t)
            if t==25:g.reload();g.wait_for_selector('#dlg.pop[open]')
            g.click('#dlg .act .y');t+=1
        S('son');print(nm,t,er,g.inner_text('#h'),g.evaluate('document.documentElement.scrollWidth'),cs)
        g.click('.act [data-x]');g.click('#by');g.click('#tab-tarih');S('tarih');g.click('[data-kay]');S('kay');g.click('#dlg .hd [data-x]');g.click('#by');g.click('#tab-tarih');g.click('#reset');g.click('#reset');print(g.inner_text('#h'))
