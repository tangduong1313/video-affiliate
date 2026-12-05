# -*- coding: utf-8 -*-
"""Ghép Văn phòng AI vào app Edit Dọn Dẹp.
Chạy: python vp_src/ghep.py   (trong thư mục don-dep). Đọc vp_dd.js + game_dd.js + vp_dd.css, thay khối giữa các mốc trong index.html.
Lần đầu tự chèn mốc. URL máy chủ lấy từ C:/Users/PC20/dondep_vanphong/.env (VP_URL — link công khai, không phải khoá)."""
import re, sys, pathlib
sys.stdout.reconfigure(encoding='utf-8')
d = pathlib.Path(__file__).parent; app = d.parent / 'index.html'
s = app.read_text(encoding='utf-8')
url = ''
for dong in open(r'C:/Users/PC20/dondep_vanphong/.env', encoding='utf-8'):
    if dong.startswith('VP_URL='): url = dong.split('=', 1)[1].strip()
assert url.startswith('https://script.google.com/'), 'thiếu VP_URL'

NUT = '<button class="nut nho vp-mo" id="vp-mo" title="Văn phòng AI: đội Hoa – Nam – Vy soạn tập mới, xếp lịch, phân tích kênh">🏢<span class="cn"> Văn phòng AI</span></button>'
TRANG = '''<!--VP_HTML-->
<section class="vp-trang" id="vp-trang" hidden>
  <div class="vp-thanh"><b>🏢 Văn phòng AI</b><small id="vp-tt"></small><span class="vp-nut"><button class="nut nho chinh" id="vp-goi">⚡ Gọi đội</button><button class="nut nho" id="vp-lai" title="Tải lại">↻</button><button class="nut nho" id="vp-dong" title="Đóng">✕</button></span></div>
  <div class="vp-canh"><canvas id="vp-cv"></canvas><div class="vp-canh-nut"><button class="nut nho" data-vp-hop>🗣 Họp cả đội</button><button class="nut nho" data-vp-am>🔈 Âm thanh: Tắt</button><small>Bấm vào người để nhắn · bấm kệ để xem ý tưởng tập</small></div></div>
  <nav class="vp-tabs" id="vp-tabs">''' + ''.join(f'<button data-vp-tab="{k}">{v}<i></i></button>' for k, v in [('tin', '📰 Bản tin'), ('kb', '✍️ Ý tưởng tập'), ('lich', '📅 Lịch'), ('so', '📈 Kênh & video'), ('tn', '💬 Nhắn đội')]) + '''</nav>
  <div class="vp-nd" id="vp-nd"></div>
</section>
<!--/VP_HTML-->'''
js = (d / 'vp_dd.js').read_text(encoding='utf-8').replace('__VP_URL__', url) + '\n' + (d / 'game_dd.js').read_text(encoding='utf-8')
css = (d / 'vp_dd.css').read_text(encoding='utf-8')

if 'id="vp-mo"' not in s:
    a = '<a class="nut nho ve" href="../" title="Về app Xưởng Video Affiliate">↩ Xưởng</a>'
    assert s.count(a) == 1; s = s.replace(a, NUT + a)
def khoi(s, mo, dong, moi, chen_truoc):
    if mo in s:
        i = s.index(mo); j = s.index(dong, i) + len(dong); return s[:i] + moi + s[j:]
    assert s.count(chen_truoc) == 1, chen_truoc; return s.replace(chen_truoc, moi + '\n' + chen_truoc)
s = khoi(s, '<!--VP_HTML-->', '<!--/VP_HTML-->', TRANG, '<div id="ban-in"></div>')
s = khoi(s, '/*VP_CSS*/', '/*/VP_CSS*/', '/*VP_CSS*/\n' + css + '\n/*/VP_CSS*/', '</style>')
s = khoi(s, '<script id="vp-js">', '</script><!--/vp-js-->', '<script id="vp-js">\n' + js + '\n</script><!--/vp-js-->', '<div id="ban-in"></div>')
app.write_text(s, encoding='utf-8', newline='')
print('đã ghép Văn phòng AI vào index.html,', len(js), 'ký tự JS')
