"""Optional local UI smoke test with Playwright and Chromium.
Run from repository root after npm ci and npm run build.
All interactions use fictional data and loopback HTTP only.
"""
from pathlib import Path
import os, socket, subprocess, time, urllib.request
from playwright.sync_api import sync_playwright, expect
root=Path(__file__).resolve().parents[1]
def port():
    with socket.socket() as s:
        s.bind(('127.0.0.1',0)); return s.getsockname()[1]
def wait(url):
    for i in range(100):
        try: urllib.request.urlopen(url,timeout=1).close(); return
        except OSError: time.sleep(.1)
    raise RuntimeError('local server not ready at '+url)
def stop(p):
    if p and p.poll() is None:
        p.terminate()
        try: p.wait(timeout=10)
        except subprocess.TimeoutExpired: p.kill(); p.wait()
def run():
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or None,headless=True,args=['--no-sandbox'] if os.getenv('CHROMIUM_NO_SANDBOX')=='1' else [])
        p=None
        try:
            a=port()
            p=subprocess.Popen(['node','server/start.mjs'],cwd=root,env={**os.environ,'PORT':str(a)},stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
            base='http://127.0.0.1:'+str(a); wait(base+'/api/health')
            page=browser.new_page(); errors=[]
            page.on('pageerror',lambda error:errors.append(str(error)))
            page.goto(base)
            expect(page.locator('#directory-status')).to_have_text('4 fictional records')
            page.locator('#register [name=bloodGroup]').select_option('AB+')
            page.locator('#register [name=city]').select_option('Demo City North')
            page.get_by_role('button',name='Add demo donor').click()
            expect(page.locator('#register-status')).to_contain_text('Sample Donor 5')
            expect(page.locator('#directory-status')).to_have_text('5 fictional records')
            page.locator('#request [name=bloodGroup]').select_option('AB+')
            page.locator('#request [name=city]').select_option('Demo City North')
            page.locator('#request [name=hospital]').select_option('Demo Hospital One')
            page.get_by_role('button',name='Run request simulation').click()
            expect(page.locator('#request-status')).to_contain_text('Found 1 fictional record')
            expect(page.locator('#request-status')).to_contain_text('No one was contacted.')
            assert not errors,errors
            page.close(); print('STANDALONE BROWSER SMOKE PASS: fictional registration, directory, exact-label request, no contact',flush=True)
        finally: stop(p)
        p=None; v=None
        try:
            p=subprocess.Popen(['node','server/start.mjs'],cwd=root,env={**os.environ,'PORT':'3001'},stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
            wait('http://127.0.0.1:3001/api/health')
            if p.poll() is not None: raise RuntimeError('backend port 3001 unavailable')
            a=port()
            v=subprocess.Popen(['node','node_modules/vite/bin/vite.js','preview','--host','127.0.0.1','--port',str(a),'--strictPort'],cwd=root,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
            base='http://127.0.0.1:'+str(a);wait(base)
            page=browser.new_page(); errors=[]
            page.on('pageerror',lambda error:errors.append(str(error)))
            page.goto(base)
            expect(page.get_by_role('heading',name='Practice a donation coordination workflow')).to_be_visible()
            page.get_by_role('link',name='Register',exact=True).click()
            expect(page.get_by_role('heading',name='Register fictional donor')).to_be_visible()
            page.get_by_label('Blood group label').select_option('AB+')
            page.get_by_label('Fictional city').select_option('Demo City North')
            page.get_by_role('button',name='Add demo donor').click()
            expect(page.get_by_text('Sample Donor 5 registered (fictional record only).').first).to_be_visible()
            page.get_by_role('link',name='Demo Donors').click()
            expect(page.get_by_role('heading',name='Fictional donor directory')).to_be_visible()
            expect(page.get_by_text('5 fictional records')).to_be_visible()
            expect(page.get_by_role('cell',name='Sample Donor 5')).to_be_visible()
            page.get_by_role('link',name='Simulate Request').click()
            page.get_by_label('Blood group label').select_option('AB+')
            page.get_by_label('Fictional city').select_option('Demo City North')
            page.get_by_label('Fictional hospital').select_option('Demo Hospital One')
            page.get_by_role('button',name='Run request simulation').click()
            expect(page.get_by_role('status').filter(has_text='Found 1 fictional record')).to_be_visible()
            expect(page.get_by_role('status').filter(has_text='No one was contacted.')).to_be_visible()
            assert not errors,errors
            page.close(); print('REACT PRODUCTION BUILD BROWSER SMOKE PASS: routes, fictional registration, directory, exact-label request, no contact',flush=True)
        finally: stop(v);stop(p);browser.close()
if __name__ == '__main__':
    run()
