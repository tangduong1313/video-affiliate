"""Quay video live mẫu trên Colab: mở app Xưởng Video Affiliate bằng Chromium chạy ngầm,
nạp clip MC người thật (/content/clip/*.mp4), chạy live 40 giây (giới thiệu → khách hỏi giá → hỏi ship), ghi lại → /content/live_mau.mp4"""
import asyncio, base64, json, os, subprocess, threading, urllib.request, http.server, functools

D = '/content/demo_web'
os.makedirs(D + '/demo', exist_ok=True)
GOC = 'https://raw.githubusercontent.com/tangduong1313/video-affiliate/' + os.environ.get('DEMO_REF', 'main') + '/'
urllib.request.urlretrieve(GOC + 'index.html', D + '/aff.html')
urllib.request.urlretrieve(GOC + 'colab/quay_demo.js', D + '/quay_demo.js')
KEYS = ['o7bk9htgb5c__gt', 'chung__gia', 'chung__ship']
for k in KEYS:   # Chromium bản mở không đọc được H.264/AAC → đổi sang WebM
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'/content/clip/{k}.mp4', '-c:v', 'libvpx-vp9', '-b:v', '900k', '-deadline', 'realtime',
                    '-c:a', 'libopus', '-b:a', '96k', f'{D}/demo/{k}.webm'], check=True)
L = 'https://img.lazcdn.com/g/'
ANH = [L + a for a in ['ff/kf/S2d677f32623c47fabb5349e68f223f25R.jpg', 'p/fa29e56120fed3d5ad31b9856a874821.png', 'p/30bc9726a7dc48aa0d92987b3852e892.jpg',
                       'p/3ad31049c5282441cf13609c53fad46c.jpg', 'p/e8502af6642e3ffcc32fbb5c2725ca0d.jpg', 'p/3c1b6b280056ff7e460fb1c9ec6f7d10.jpg']]

srv = http.server.ThreadingHTTPServer(('127.0.0.1', 8899), functools.partial(http.server.SimpleHTTPRequestHandler, directory=D))
threading.Thread(target=srv.serve_forever, daemon=True).start()


async def chay():
    from playwright.async_api import async_playwright
    async with async_playwright() as pw:
        br = await pw.chromium.launch(args=['--autoplay-policy=no-user-gesture-required', '--use-fake-ui-for-media-stream'])
        pg = await br.new_page(viewport={'width': 420, 'height': 900})
        pg.on('console', lambda m: m.type == 'error' and print('trang:', m.text[:200]))
        await pg.goto('http://127.0.0.1:8899/aff.html', wait_until='networkidle')
        await pg.add_script_tag(path=D + '/quay_demo.js')
        await pg.evaluate('ds => { window.DEMO = { ext: "webm", tra: true, anh: ds }; }', ANH)
        print('🎬 Đang quay live mẫu (khoảng 45 giây)…')
        kq = await pg.evaluate('quayDemo()')
        await br.close()
    return kq

kq = asyncio.run(chay())
ext = 'mp4' if 'mp4' in kq['mime'] else 'webm'
open(f'/content/live_tho.{ext}', 'wb').write(base64.b64decode(kq['b64']))
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'/content/live_tho.{ext}', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23', '-pix_fmt', 'yuv420p',
                '-r', '30', '-c:a', 'aac', '-b:a', '128k', '-movflags', '+faststart', '/content/live_mau.mp4'], check=True)
print(f"✅ Xong: /content/live_mau.mp4 ({os.path.getsize('/content/live_mau.mp4') // 1024} KB, ghi {kq['giay']:.0f} giây, {kq['mime']})")
