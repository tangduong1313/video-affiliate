# -*- coding: utf-8 -*-
"""Chuyển cảnh văn phòng hoạt hình của Văn phòng AI Affiliate (game_aff_goc.js) thành bản Edit Dọn Dẹp (game_dd.js).
Chạy: python chuyen_game.py   (trong thư mục vp_src). Sửa chữ / màu ở đây rồi chạy lại, đừng sửa tay game_dd.js."""
import re, sys, pathlib
sys.stdout.reconfigure(encoding='utf-8')
d = pathlib.Path(__file__).parent
s = (d / 'game_aff_goc.js').read_text(encoding='utf-8')

def thay(a, b, n=1):
    global s
    c = s.count(a)
    assert c == n, f'{c} lần: {a[:60]}'
    s = s.replace(a, b)

def thay_dong(bat_dau, moi):
    """Thay nguyên 1 dòng bắt đầu bằng chuỗi cho trước."""
    global s
    i = s.index(bat_dau); j = s.index('\n', i)
    s = s[:i] + moi + s[j:]

thay('/* ---------- Văn phòng hoạt hình (chuyển từ Văn phòng AI VIEGREEN, 02/12/2026) ---------- */',
     '/* ---------- Văn phòng hoạt hình Edit Dọn Dẹp (chuyển từ Văn phòng AI Affiliate bằng vp_src/chuyen_game.py) ---------- */')
thay_dong('const VG_MAU_NV = {', 'const VG_MAU_NV = { bk: "#e11d48", lich: "#d97706", pt: "#7c3aed" };')
# đọc dữ liệu: kệ = ý tưởng tập Hoa soạn; không ăn mừng tiền (việc thiện nguyện không nhắc tiền)
thay_dong('const vgCanAnh = x =>', 'const vgCanAnh = x => x.tt === "cho" && (["kb", "viec"].includes(x.loai) || (x.loai === "lich" && (vpNd(x).ngay || "") <= vpNgay()));')
thay_dong('const vpDs = () => VP.ds.filter(x => !["yc", "tn", "nho", "so"].includes(x.loai)',
          s[s.index('const vpDs = () => VP.ds.filter(x => !["yc", "tn", "nho", "so"].includes(x.loai)'):s.index('\n', s.index('const vpDs = () => VP.ds.filter'))].replace('["yc", "tn", "nho", "so"]', '["yc", "tn", "nho", "so", "ttapp"]'))
thay_dong('  get hang() {', '  get hang() { return VP.ds.filter(x => x.loai === "kb" && x.tt !== "bo" && x.tt !== "cu").sort(vpMoi).slice(0, 30).map(x => ({ ten: vpNd(x).ten || x.tieu, id: x.id, kb: 1 })); },')
thay_dong('  get bg() {', '  get bg() { return []; }')
thay_dong('const VG_VIEC = {', 'const VG_VIEC = {bk: ["Đang viết câu hook tập mới…", "Soạn 6 cảnh quay…", "Tra dịp lễ sắp tới…"], lich: ["Đang xếp lịch quay tuần này…", "Chọn giờ đăng đẹp…"], pt: ["Đang xem số liệu kênh…", "So hook nào nhiều view…", "Viết bản tin sáng cho anh…"]};')
thay('const VG_AO = "#6d28d9", VG_AO2 = "#5b21b6";', 'const VG_AO = "#0f766e", VG_AO2 = "#115e59";')
# chuyện trò theo vai
i = s.index('  theoVai: {'); j = s.index('  },\n  chung:', i)
s = s[:i] + '''  theoVai: {
    bk: [["{B} ơi, tập sau quay gì đây?", "Sắp tới dịp lễ, làm chuỗi tri ân theo tập!", "Hay đó, anh Dương chắc thích!"], ["{B} viết hook nhanh ghê!", "Ba giây đầu là quan trọng nhất mà!", "Chuẩn bài TikTok luôn!"], ["{B} có ý tưởng tập khởi nghiệp chưa?", "Có rồi: ca dọn nhà mới xây!", "Nghe đã thấy hấp dẫn!"]],
    lich: [["{B} ơi, tuần này quay mấy tập?", "Ba tập, kịp đăng trước dịp lễ!", "Nhớ nhắc anh sạc pin nhé!"], ["{B} xếp giờ đăng chưa?", "Tối 8 giờ là giờ vàng!", "Ok, chốt lịch!"]],
    pt: [["{B} ơi, tập hôm qua bao nhiêu view?", "Anh nhập số là tớ phân tích liền!", "Chờ tin vui nhé!"], ["{B} thấy hook nào ăn khách nhất?", "Hook kiểu câu hỏi giữ người xem lâu hơn!", "Ghi lại cho Hoa với!"], ["{B} ơi, anh Dương có dặn gì không?", "Số liệu phải thật, không bịa, không nhắc tiền!", "Rõ, làm chuẩn chỉnh!"]]
''' + s[j:]
# mèo mách mẹo làm video dọn dẹp
i = s.index('const VG_MEO_MEO = ['); j = s.index('];', i) + 2
s = s[:i] + '''const VG_MEO_MEO = ["3 giây đầu quyết định người xem có lướt qua không — mở bằng cảnh bừa nhất hoặc câu hỏi.", "Ô 1 và ô 6 quay CÙNG MỘT CHỖ thì màn trước / sau mới đã mắt.",
  "Mỗi cảnh đứng yên 1–2 giây đầu và cuối — app nối cảnh mượt hơn nhiều.", "Quay dọc, bật chống rung, lau ống kính trước khi quay.",
  "Việc thiện nguyện: không nói chữ miễn phí, không nhắc tiền — để việc tốt tự nói.", "Đăng đều giờ cố định, người xem quen giờ sẽ chờ tập mới.",
  "Nhập view, like, follow sau mỗi tập để Vy chỉ ra hook nào ăn khách.", "Làm theo tập có số (Tập 1, 2, 3…) người xem dễ theo dõi cả series.",
  "Ở nghĩa trang: xin phép ban quản trang, nói nhỏ nhẹ, không quay cận tên và ảnh trên bia.", "Quay cạnh cửa sổ buổi sáng, ánh sáng tự nhiên là đẹp nhất."];''' + s[j:]
thay('const A = py - 6 * s - 14 * s, ten = "XƯỞNG AFFILIATE", slogan = "VIDEO HAY · CHỐT ĐƠN NHANH";',
     'const A = py - 6 * s - 14 * s, ten = "XƯỞNG DỌN DẸP", slogan = "DỌN SẠCH · TRI ÂN · LAN TOẢ";')
thay('{ const t = "SẢN PHẨM ĐỘI ĐỀ XUẤT" + (hang.length ? " · " + hang.length + " món" : "");',
     '{ const t = "Ý TƯỞNG TẬP MỚI CỦA HOA" + (hang.length ? " · " + hang.length + " tập" : "");')
thay('c.fillText("Chưa có sản phẩm — đội tìm xong là tự lên kệ", W / 2, y0 + 24 * s); return;',
     'c.fillText("Chưa có ý tưởng tập — Hoa soạn xong là tự lên kệ", W / 2, y0 + 24 * s); return;')
s = s.replace('c.fillStyle = "#7c3aed"; c.fillRect(x0, y0 + 56 * s, x1 - x0, 12 * s);', 'c.fillStyle = "#0f766e"; c.fillRect(x0, y0 + 56 * s, x1 - x0, 12 * s);')
s = s.replace('"Xem sản phẩm mới trên kệ…"', '"Xem ý tưởng tập mới trên kệ…"')
s = s.replace('"Hoa hồng về! " + vgTien(m.tien) + " 💰"', '"Tin vui! 🎉"')
# đội 3 người: bố cục 3 cột (máy rộng) / 2 cột (điện thoại); bàn trống cuối hàng không vẽ đèn
thay('cot = W >= 600 ? (VP_DOI.length > 4 ? 3 : 4) : 2,', 'cot = Math.min(VP_DOI.length, W >= 600 ? (VP_DOI.length > 4 ? 3 : 4) : 2),')
thay('{ const b = ban[r * B.cot + k]; diem.push([b.cx, b.cy - 30 * s, 95 * s]); }', '{ const b = ban[r * B.cot + k]; if (b) diem.push([b.cx, b.cy - 30 * s, 95 * s]); }')
left = re.findall(r'hoa hồng|chốt đơn|Shopee|Kling|nguồn hàng|sản phẩm win', s, flags=re.I)
(d / 'game_dd.js').write_text(s, encoding='utf-8')
print('xong game_dd.js', len(s), 'ký tự; còn chữ affiliate:', sorted(set(left)))
