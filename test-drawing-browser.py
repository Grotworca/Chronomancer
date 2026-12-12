from pathlib import Path
from playwright.sync_api import sync_playwright
import json
base=Path(__file__).resolve().parent
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=__import__('os').getenv('CHROME','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 page=b.new_page(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=1)
 page.set_default_timeout(3000)
 page.set_content('<html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body><main id="app"></main></body></html>')
 page.add_style_tag(content=(base/'style.css').read_text())
 page.add_script_tag(content=(base/'engine.js').read_text())
 page.evaluate('''()=>{let s=Game.initial();for(const [a,t] of [['inspect','02'],['inspect','03'],['vision','01'],['truth','02'],['truth','19']])s=Game.execute(s,a,t).state;window.saved=JSON.stringify(s);Object.defineProperty(window,'localStorage',{value:{getItem:()=>window.saved,setItem:(k,v)=>window.saved=v}});window.ManaGame={isOpen:()=>false};window.ARMode={isOpen:()=>false,open:(cb,opt)=>window.lastAction=opt};history.replaceState=()=>{};history.pushState=()=>{};}''')
 page.evaluate('window.Room={restore(){}}')
 page.add_script_tag(content=(base/'app.js').read_text())
 page.locator('[data-do="start"]').click()
 page.locator('[data-do="nav:draw"]').click()
 canvas=page.locator('#glyph-canvas');canvas.scroll_into_view_if_needed();box=canvas.bounding_box();print('canvas box',box)
 # mouse simulates pointer input; touch-action none, same events on real touch
 def pt(n):return (box['x']+(35+n%5*60)/310*box['width'],box['y']+(30+n//5*50)/310*box['height'])
 for path in [[2,14,22,10,2],[22,27]]:
  page.mouse.move(*pt(path[0]));page.mouse.down()
  for n in path[1:]:page.mouse.move(*pt(n),steps=12)
  page.mouse.up()
 page.locator('[data-do="drawsubmit"]').click(); assert 'Znak odtworzony' in page.locator('.sheet').inner_text(); assert page.evaluate('JSON.parse(saved).tutorial.stage')==2
 print('Browser glyph drawn and advanced stage',page.evaluate('JSON.parse(saved).tutorial.stage'))
 page.screenshot(path='/tmp/chrono126-glyph-result.png')
 b.close()
