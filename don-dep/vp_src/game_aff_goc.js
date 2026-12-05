/* ---------- Văn phòng hoạt hình (chuyển từ Văn phòng AI VIEGREEN, 02/12/2026) ---------- */
const VG_MAU_NV = { san: "#0d9488", win: "#ea580c", nh: "#16a34a", bk: "#e11d48", lich: "#d97706", pt: "#7c3aed" };
const VP_DOI = Object.entries(VPN).map(([k, n]) => ({ k, ten: n.ten, vai: n.vai, mau: VG_MAU_NV[k] || "#7c3aed" }));
let vpNv = "";
const VPD = { get ds() { return VP.ds; } };
const ngayVN = s => s ? String(s).slice(8, 10) + "/" + String(s).slice(5, 7) + "/" + String(s).slice(0, 4) : "";
const vgCanAnh = x => x.tt === "cho" && (["sp", "kb", "viec", "live"].includes(x.loai) || (x.loai === "lich" && (vpNd(x).ngay || "") <= vpNgay()));
const vpDs = () => VP.ds.filter(x => !["yc", "tn", "nho", "so"].includes(x.loai) && x.tt !== "cu").slice().sort(vpMoi)
  .map(x => ({ ma: x.id, nv: x.nv, tieu: x.tieu, tt: x.tt, ngay: String(x.tg).slice(0, 10), luc: String(x.tg).slice(8, 10) + "/" + String(x.tg).slice(5, 7) + " " + String(x.tg).slice(11, 16), loai: vgCanAnh(x) ? "viec" : x.loai }));
const vpYc = () => [];
const vgTn = () => VP.ds.filter(x => x.loai === "tn");
const VGD = {
  get homNay() { return vpNgay(); },
  get hang() { return VP.ds.filter(x => x.loai === "sp" && x.tt !== "bo" && x.tt !== "cu").sort(vpMoi).slice(0, 30).map(x => ({ ten: vpNd(x).ten || x.tieu, giaBan: soTien(vpNd(x).gia), id: x.id })); },
  get bg() { return VP.ds.filter(x => x.loai === "so" && !String(x.id).startsWith("tam")).map(x => ({ id: x.id, ten: vpNd(x).sp || "", don: +vpNd(x).don || 0, hh: +vpNd(x).hh || 0 })); }
};
const VG_AM = {bat: false, ctx: null, moc: null};
try { VG_AM.bat = localStorage.getItem("vg-am") === "1"; } catch (e) {}
function amCtx() {
  try {
    if (!VG_AM.ctx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; VG_AM.ctx = new AC(); }
    if (VG_AM.ctx.state === "suspended") VG_AM.ctx.resume();
    return VG_AM.ctx;
  } catch (e) { return null; }
}
function amGo() {
  const c = amCtx(); if (!c || c.state !== "running") return;
  const n = Math.floor(c.sampleRate * 0.03), buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 4);
  const src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
  src.buffer = buf; f.type = "bandpass"; f.frequency.value = 2200 + Math.random() * 1600; f.Q.value = 1.4; g.gain.value = 0.035 + Math.random() * 0.02;
  src.connect(f); f.connect(g); g.connect(c.destination); src.start();
}
function amMeo() {
  const c = amCtx(); if (!c) return;
  const t = c.currentTime, o = c.createOscillator(), g = c.createGain(); o.type = "triangle";
  o.frequency.setValueAtTime(520, t); o.frequency.linearRampToValueAtTime(820, t + 0.18); o.frequency.linearRampToValueAtTime(430, t + 0.55);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.12, t + 0.05); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.6);
  o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.65);
}
function amMung() {
  const c = amCtx(); if (!c) return;
  const t = c.currentTime;
  [523.25, 659.25, 783.99, 1046.5].forEach((hz, k) => {
    const o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.value = hz; const tre = k * 0.11;
    g.gain.setValueAtTime(0.0001, t + tre); g.gain.exponentialRampToValueAtTime(0.14, t + tre + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + tre + 0.7);
    o.connect(g); g.connect(c.destination); o.start(t + tre); o.stop(t + tre + 0.75);
  });
}
function amTing() {
  const c = amCtx(); if (!c) return;
  const t = c.currentTime;
  [[880, 0], [1318.5, 0.12]].forEach(([hz, tre]) => {
    const o = c.createOscillator(), g = c.createGain(); o.type = "sine"; o.frequency.value = hz;
    g.gain.setValueAtTime(0.0001, t + tre); g.gain.exponentialRampToValueAtTime(0.16, t + tre + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + tre + 0.9);
    o.connect(g); g.connect(c.destination); o.start(t + tre); o.stop(t + tre + 1);
  });
}


/* ===== Văn phòng AI kiểu tranh minh hoạ: nhân viên AI làm việc, đi lại trong văn phòng (01/12/2026) ===== */
const VG = {nguoi: null, khoa: "", lan: 0};
try { window.addEventListener("resize", () => { clearTimeout(VG.hen); VG.hen = setTimeout(() => { if (BUOC === "vp" && document.getElementById("vp-cv")) vpChoi(); }, 250); }); } catch (e) {}
const VG_VIEC = {san: ["Đang lướt xu hướng TikTok Shop…", "Chấm điểm sản phẩm…"], win: ["Đang soi sản phẩm win…", "Đếm video viral của món này…"], nh: ["Đang so shop bán rẻ, uy tín…", "Xem đánh giá shop…"], bk: ["Đang viết câu mở đầu…", "Soạn prompt Kling…"], lich: ["Đang xếp lịch đăng…", "Soạn câu trả lời live…"], pt: ["Đang đọc số liệu…", "Viết bản tin cho anh…"]};
const VG_KIEU = [
  {da: "#f2cfae", toc: "#2b1d16", kieu: "dai", quan: "#253147", giay: "#3b2a22"},
  {da: "#e9b98f", toc: "#1d1a18", kieu: "ngan", quan: "#253147", giay: "#222"},
  {da: "#f5d3b4", toc: "#4a2e20", kieu: "bob", quan: "#253147", giay: "#2b2b2b"},
  {da: "#dba67c", toc: "#151311", kieu: "dung", quan: "#253147", giay: "#1d1d1d"},
  {da: "#f0c7a3", toc: "#3a2418", kieu: "duoi", quan: "#253147", giay: "#3a2a20"},
  {da: "#f3d0b2", toc: "#24170f", kieu: "buoi", quan: "#253147", giay: "#2a2020"}
];
const VG_AO = "#6d28d9", VG_AO2 = "#5b21b6";
let VG_ANH = null;
function vgAnhLogo() {
  if (VG_ANH) return VG_ANH.complete && VG_ANH.naturalWidth ? VG_ANH : null;
  return null;
  VG_ANH = new Image(); VG_ANH.src = im.src; return null;
}
function vgLogo(c, x, y, r) {
  c.fillStyle = "#fff"; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill();
  c.fillStyle = "#ff3b6b"; c.beginPath(); c.moveTo(x - r * 0.3, y - r * 0.45); c.lineTo(x + r * 0.5, y); c.lineTo(x - r * 0.3, y + r * 0.45); c.closePath(); c.fill();
}
const VG_CHUYEN = {
  theoVai: {
    san: [["{B} ơi, hôm nay săn được món gì hot?", "Đồ giữ ấm đang lên mạnh lắm!", "Mùa rét này chắc nổ đơn!"], ["{B} tìm hàng ở đâu mà nhanh thế?", "Bí quyết là bám theo mùa với dịp lễ!", "Học được chiêu hay rồi!"]],
    win: [["{B} ơi, món này win không?", "Bán chạy, nhiều video triệu view, giá dễ mua!", "Vậy chốt đưa anh duyệt!"], ["{B} soi sản phẩm kỹ ghê!", "Phải đủ 5 tiêu chí mới gọi là win!", "Chuẩn!"]],
    nh: [["{B} ơi, shop nào bán món này uy tín?", "Shop Mall, 4,9 sao, bán hơn chục nghìn!", "Khách mua yên tâm rồi!"], ["{B} so giá mấy shop rồi?", "Ba shop, chọn shop rẻ mà giao nhanh!", "Tuyệt vời!"]],
    bk: [["{B} ơi, câu mở đầu hôm nay sao rồi?", "Có 3 câu, câu nào cũng giật!", "Đăng thử xem câu nào nhiều view nhé!"], ["{B} viết kịch bản nhanh ghê!", "Ba giây đầu là quan trọng nhất đó!", "Chuẩn bài TikTok luôn!"]],
    lich: [["{B} ơi, tối nay đăng mấy video?", "Đúng giờ vàng, 8 rưỡi tối!", "Nhớ ghim bình luận nhé!"], ["{B} soạn kịch bản live chưa?", "Đang soạn, có cả câu trả lời bình luận!", "Live chắc vui lắm đây!"]],
    pt: [["{B} ơi, anh Dương có dặn gì không?", "Anh dặn số liệu phải thật, không bịa!", "Rõ, làm chuẩn chỉnh!"], ["{B} xem số view hôm qua chưa?", "Anh nhập số là tớ phân tích liền!", "Chờ tin vui nhé!"]]
  },
  chung: [["Uống cà phê không {B}?", "Cho tớ một ly ít đường!", "Ok, có ngay!"], ["Hôm nay trời đẹp ghê!", "Đẹp thế này quay video ngoài trời là chuẩn!", "Ánh sáng tự nhiên là đẹp nhất!"],
    ["{B} ơi, tớ vừa xong một việc khó!", "Giỏi quá, chiều mời trà đá nhé!"], ["Làm việc với {B} vui thật!", "Tớ cũng thế, team mình là nhất!"],
    ["{B} ăn bánh không? Tớ mang nhiều lắm.", "Cho tớ một miếng, cảm ơn nha!"], ["Cố lên {B}, sắp xong rồi!", "Ừ, làm xong là thảnh thơi!"],
    ["{B} xem video kia triệu view chưa?", "Xem rồi, mở đầu hay thật!", "Học hỏi để làm hay hơn nhé!"]],
  sang: [["Chào buổi sáng {B}!", "Chào cậu, hôm nay chiến nào!"], ["{B} ăn sáng chưa?", "Ăn rồi, bánh mì pate ngon lắm!"]],
  trua: [["Trưa nay ăn gì đây {B}?", "Cơm tấm hay bún chả?", "Bún chả đi, tớ thèm lắm!"], ["{B} đi ăn trưa cùng không?", "Đi chứ, đợi tớ nộp nốt báo cáo!"]],
  chieu: [["Sắp tan làm rồi {B} ơi!", "Xong nốt việc rồi về thôi!"], ["Tối nay {B} làm gì?", "Lướt TikTok xem xu hướng mới!"]],
  tet: [["Tết này {B} về quê không?", "Có chứ, nhớ bánh chưng mẹ gói lắm!", "Nhớ mang lên cho cả văn phòng nhé!"], ["Năm mới chúc {B} an khang thịnh vượng!", "Chúc cậu vạn sự như ý!"],
    ["Mùa Tết chắc đơn nổ lắm {B} nhỉ?", "Nổ lắm, mình chuẩn bị video từ giờ nhé!"]]
};
function vgChonChuyen(a, b) {
  const g = vgGioVN(), kho = [];
  (VG_CHUYEN.theoVai[VP_DOI[b].k] || []).forEach(x => kho.push(x, x));
  VG_CHUYEN.chung.forEach(x => kho.push(x));
  if (g < 9.5) VG_CHUYEN.sang.forEach(x => kho.push(x, x));
  if (g >= 10.8 && g < 11.6) VG_CHUYEN.trua.forEach(x => kho.push(x, x, x));
  if (g >= 16.3) VG_CHUYEN.chieu.forEach(x => kho.push(x, x));
  if (vgMuaTet()) VG_CHUYEN.tet.forEach(x => kho.push(x, x, x));
  const le = vgDipLe(), troi = vgLayTroi(), kt = troi ? vgKieuTroi(troi.ma) : "";
  const LE = {hoa: [["Chúc {B} ngày lễ thật vui nhé!", "Cảm ơn cậu, hoa trên bàn đẹp quá!"], ["Hôm nay {B} được tặng hoa chưa?", "Có rồi, cả văn phòng tặng đấy!"]],
    co: [["Nghỉ lễ {B} đi đâu chơi?", "Về quê thăm bố mẹ!", "Nhớ mang đặc sản lên nhé!"], ["Văn phòng treo cờ đẹp ghê {B} nhỉ!", "Đúng không khí ngày lễ luôn!"]],
    tt: [["Trung thu {B} ăn bánh nướng hay bánh dẻo?", "Bánh dẻo nhân thập cẩm!", "Chiều nay cả văn phòng phá cỗ nhé!"], ["{B} rước đèn ông sao không?", "Có chứ, tối nay dẫn cháu đi!"]],
    gs: [["Giáng sinh vui vẻ {B}!", "Merry Christmas nha!"], ["Cây thông văn phòng mình đẹp ghê {B}!", "Tối về tớ cũng trang trí một cây!"]]};
  if (le && LE[le.k]) LE[le.k].forEach(x => kho.push(x, x, x));
  if (kt === "mua" || kt === "giong") kho.push(["Trời mưa rồi {B} ơi!", "Hôm nay quay video trong nhà thôi!"], ["Mưa thế này {B} có quay ngoài trời không?", "Thôi, quay góc bàn cho ấm cúng!"]);
  if (kt === "nang" && troi && troi.nd >= 33) kho.push(["Nắng nóng quá {B} nhỉ?", "Đồ làm mát chắc bán chạy lắm đây!"]);
  if (troi && troi.nd <= 15) kho.push(["Lạnh quá {B} ơi!", "Pha cốc trà gừng cho ấm nào!"]);
  if (kt === "suong") kho.push(["Sáng nay sương mù dày {B} ạ.", "Đi xe nhớ bật đèn, chạy chậm nhé!"]);
  try {
    const ds = (VPD && VPD.ds) || [], cho = ds.filter(x => x.loai === "viec" && x.tt === "cho").length;
    if (cho) kho.push(["Anh Dương còn " + cho + " việc chờ duyệt đó {B}.", "Để tớ nhắc khéo trong bản tin!"]);
    const hs = ds.filter(x => x.loai === "yc" && x.tt === "cho" && x.nv === VP_DOI[b].k && (x.viec || {}).tu === VP_DOI[a].k).length;
    if (hs) kho.push(["{B} ơi, hồ sơ tớ đưa xem chưa?", "Đang làm đây, xong báo liền!", "Cảm ơn cậu nhiều!"], ["{B} ơi, hồ sơ tớ đưa xem chưa?", "Đang làm đây, xong báo liền!"]);
  } catch (e) {}
  const m = kho[Math.floor(Math.random() * kho.length)] || ["Chào {B}!", "Chào cậu!"];
  return m.map(t => t.replace("{B}", VP_DOI[b].ten).replace("{A}", VP_DOI[a].ten));
}
const VG_TROI_URL = "https:\/\/api.open-meteo.com/v1/forecast?latitude=21.186&longitude=106.076&current=temperature_2m,weather_code,is_day&timezone=Asia%2FBangkok";
function vgLayTroi() {
  if (window.VG_TROI) return window.VG_TROI;
  const tr = VG.troi;
  if ((!tr || Date.now() - tr.luc > 20 * 60000) && !VG.dangLayTroi && Date.now() - (VG.thuTroi || 0) > 5 * 60000) {
    VG.dangLayTroi = true; VG.thuTroi = Date.now();
    try { fetch(VG_TROI_URL).then(r => { if (!r.ok) throw new Error("http " + r.status); return r.json(); }).then(j => { const c0 = j && j.current; if (c0) VG.troi = {luc: Date.now(), ma: +c0.weather_code, nd: Math.round(+c0.temperature_2m)}; }).catch(() => {}).finally(() => { VG.dangLayTroi = false; }); } catch (e) { VG.dangLayTroi = false; }
  }
  return VG.troi || null;
}
function vgKieuTroi(ma) { if (ma === undefined || ma === null) return ""; if (ma === 0) return "nang"; if (ma <= 2) return "itmay"; if (ma === 3) return "may"; if (ma === 45 || ma === 48) return "suong"; if (ma >= 95) return "giong"; if ((ma >= 51 && ma <= 67) || (ma >= 80 && ma <= 82)) return "mua"; return "may"; }
const VG_TROI_CHU = {nang: ["☀", "Nắng"], itmay: ["⛅", "Ít mây"], may: ["☁", "Nhiều mây"], suong: ["🌫", "Sương mù"], mua: ["🌧", "Mưa"], giong: ["⛈", "Giông"]};
const VG_TT = {2026: "2026-09-25", 2027: "2027-09-15", 2028: "2028-10-03", 2029: "2029-09-22", 2030: "2030-09-12", 2031: "2031-10-01"};
function vgDipLe() {
  if (vgMuaTet()) return null;
  const d = vgBayGio(), m = d.getMonth() + 1, ng0 = d.getDate(), md = m * 100 + ng0;
  const tt0 = VG_TT[d.getFullYear()]; if (tt0) { const kc = (d - new Date(tt0 + "T00:00:00")) / 864e5; if (kc >= -5 && kc < 2) return {k: "tt", bang: "VUI TẾT TRUNG THU", mau: "#ea580c"}; }
  if (md >= 307 && md <= 308) return {k: "hoa", bang: "CHÚC MỪNG NGÀY QUỐC TẾ PHỤ NỮ 8/3", mau: "#db2777"};
  if (md >= 428 && md <= 501) return {k: "co", bang: "MỪNG 30/4 – 1/5", mau: "#b91c1c"};
  if (md >= 831 && md <= 902) return {k: "co", bang: "MỪNG QUỐC KHÁNH 2/9", mau: "#b91c1c"};
  if (md >= 1019 && md <= 1020) return {k: "hoa", bang: "CHÚC MỪNG NGÀY PHỤ NỮ VIỆT NAM 20/10", mau: "#db2777"};
  if (md >= 1119 && md <= 1120) return {k: "hoa", bang: "TRI ÂN NGÀY NHÀ GIÁO VIỆT NAM 20/11", mau: "#0f766e"};
  if (md >= 1220 && md <= 1226) return {k: "gs", bang: "MERRY CHRISTMAS", mau: "#15803d"};
  return null;
}
const VG_MEO_MEO = ["3 giây đầu quyết định người xem có lướt qua không — mở bằng câu hỏi, con số hoặc nỗi khổ.",
  "Đăng thử một video với 3 câu mở đầu khác nhau, giữ lại câu nhiều view nhất.", "Giờ vàng đăng video: 11:30–12:30 và 19:30–22:00.",
  "Kiểm giá và % hoa hồng trong trang Affiliate trước khi làm video — giá trên web có thể đã đổi.", "Clip AI phải giống sản phẩm thật: sai màu, sai hình dễ bị khách báo cáo.",
  "Ghim bình luận có mã giảm giá để người xem dễ chốt đơn.", "Không nói chữa bệnh, cam kết kết quả hay hạ thấp hãng khác — dễ bị gỡ video.",
  "Nhập view, đơn, hoa hồng sau mỗi video để Mai chỉ ra kiểu video nào ăn khách.", "Phụ đề giúp người xem tắt tiếng vẫn hiểu — app đã bật sẵn.",
  "Quay cạnh cửa sổ buổi sáng cho màu sản phẩm thật nhất."];
const vgTien = n => n >= 1e6 ? (Math.round(n / 1e5) / 10).toString().replace(".", ",") + " triệu" : Number(n || 0).toLocaleString("vi-VN") + " đ";
function vgTrangThai() {
  const ds = vpDs(), hn = VGD.homNay;
  return VP_DOI.map(a => {
    const cua = ds.filter(x => x.nv === a.k), cuoi = cua[0];
    const hs = vpYc().filter(x => x.tt === "cho" && x.nv === a.k).length, tn = vgTn().filter(x => x.tt === "cho" && x.nv === a.k).length;
    return {lam: !!(cuoi && cuoi.ngay === hn), cho: cua.filter(x => x.loai === "viec" && x.tt === "cho").length, tieu: cuoi ? cuoi.tieu : "", hs, tn};
  });
}
function vgRR(c, x, y, w, h, r) { r = Math.min(r, w / 2, h / 2); c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function vgBoCuc(W) {
  const ben = W >= 820, cot = W >= 600 ? (VP_DOI.length > 4 ? 3 : 4) : 2, hang = Math.ceil(VP_DOI.length / cot), DW = ben ? W * 0.72 : W;
  const dw = Math.min(DW / cot * 0.74, 150), s = dw / 150;
  const tuong = Math.round(150 * s), rowH = 178 * s, top0 = tuong + 56 * s;
  const H0 = Math.round(top0 + hang * rowH - 14 * s);
  const ban = VP_DOI.map((a, i) => {
    const c0 = i % cot, r0 = Math.floor(i / cot), cx = DW * (c0 + 0.5) / cot, top = top0 + r0 * rowH, cy = top + 92 * s;
    return {cx, top, cy, ay: cy + 28 * s, hang: r0};
  });
  const cuoi = ban[ban.length - 1].ay;
  let hop, sofa, zDay;
  if (ben) {
    const zx = DW + 6 * s, zw = W - zx - 10 * s;
    hop = {x: zx, y: tuong + 12 * s, w: zw, h: ban[0].ay - 16 * s - (tuong + 12 * s), ay: ban[0].ay};
    sofa = {x: zx, y: ban[0].ay + 14 * s, w: zw, h: H0 - 8 * s - (ban[0].ay + 14 * s), ay: ban[ban.length - 1].ay};
    zDay = H0;
  } else {
    const zy = cuoi + 16 * s, zh = 170 * s, giua = 26 * s;
    hop = {x: W * 0.04, y: zy, w: W * 0.5 - W * 0.04 - giua / 2, h: zh, ay: cuoi};
    sofa = {x: W * 0.5 + giua / 2, y: zy, w: W * 0.96 - W * 0.5 - giua / 2, h: zh, ay: cuoi};
    zDay = zy + zh;
  }
  const keY = zDay + (ben ? 10 : 34) * s, H = Math.round(keY + 100 * s);
  const khe = [DW * 0.03 + 32 * s]; for (let k = 1; k < cot; k++) khe.push(DW * k / cot); khe.push(ben ? DW - 6 * s : W * 0.97 - 32 * s);
  if (!ben) khe.push(W * 0.5);
  const ayKe = ben ? cuoi + 22 * s : keY - 14 * s;
  const ghe = [];
  { const tw = Math.min(hop.w * 0.56, 150 * s), cx = hop.x + hop.w / 2, cy = hop.y + hop.h * 0.55;
    hop.ban = {cx, cy, tw, th: 34 * s};
    [-0.33, 0, 0.33].forEach(f => { ghe.push({x: cx + f * tw, y: cy - 24 * s, tren: 1}); ghe.push({x: cx + f * tw, y: cy + 30 * s, tren: 0}); }); }
  hop.ghe = ghe;
  const diemHop = [{x: hop.ban.cx - hop.ban.tw * 0.62, y: hop.ban.cy + 8 * s}, {x: hop.ban.cx + hop.ban.tw * 0.62, y: hop.ban.cy + 8 * s}, {x: hop.ban.cx - hop.ban.tw * 0.2, y: hop.ban.cy + 44 * s}];
  const diemSofa = [{x: sofa.x + sofa.w * 0.3, y: sofa.y + sofa.h * 0.62}, {x: sofa.x + sofa.w * 0.62, y: sofa.y + sofa.h * 0.62}];
  return {W, H, s, cot, hang, tuong, ban, khe, ayTren: tuong + 18 * s, keY, ayKe, DW, ben, hop, sofa,
    diem: [{x: W * 0.06 + 14 * s, ten: "nuoc"}, {x: (ben ? DW : W) * 0.94 - 26 * s, ten: "in"}, {x: DW * 0.5 - 40 * s, ten: "bang"}, {x: W * 0.3, ten: "ke", y: ayKe}, {x: (ben ? DW : W) * 0.7, ten: "ke", y: ayKe}]
      .concat(diemHop.map(d => Object.assign({ten: "hop", ay: hop.ay}, d)), diemSofa.map(d => Object.assign({ten: "sofa", ay: sofa.ay}, d)))};
}
function vgVua(c, txt, w, wt, z, fam) { fam = fam || "Be Vietnam Pro, system-ui, sans-serif"; c.font = wt + " " + z + "px " + fam; while (z > 6 && c.measureText(txt).width > w) { z -= 0.5; c.font = wt + " " + z + "px " + fam; } return z; }
function vgBayGio() { if (window.VG_THU) { const d = new Date(window.VG_THU); if (!isNaN(d)) return d; } return new Date(Date.now() + (new Date().getTimezoneOffset() + 420) * 60000); }
function vgGioVN() { const d = vgBayGio(); return d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600; }
function vgCoMat(i) {
  const d = vgBayGio(), g = d.getHours() + d.getMinutes() / 60 + d.getSeconds() / 3600;
  if (d.getDay() === 0) return {co: false, ly: "cn"};
  const den = 7 + i * 0.07, trua = 11.5 + i * 0.03, chieu = 12.95 + i * 0.03, ve = 17.5 + i * 0.08;
  if (g >= den && g < trua) return {co: true};
  if (g >= chieu && g < ve) return {co: true};
  return {co: false, ly: g >= trua && g < chieu ? "trua" : g >= ve ? "ve" : "som"};
}
const VG_TET = {2027: "2027-02-06", 2028: "2028-01-26", 2029: "2029-02-13", 2030: "2030-02-03", 2031: "2031-01-23", 2032: "2032-02-11"};
function vgMuaTet() {
  const d = vgBayGio(), m1 = VG_TET[d.getFullYear()] || VG_TET[d.getFullYear() + 1]; if (!m1) return false;
  const t = new Date(m1 + "T00:00:00"), kc = (d - t) / 864e5;
  return kc >= -21 && kc <= 10;
}
function vgHoSo(c, x, y, w, h, s) {
  c.fillStyle = "rgba(0,0,0,.15)"; vgRR(c, x + 1 * s, y + 1.5 * s, w, h, 1.5 * s); c.fill();
  c.fillStyle = "#e0a93a"; vgRR(c, x + 1 * s, y - 2 * s, w * 0.42, 4 * s, 1.5 * s); c.fill();
  c.fillStyle = "#f2c14e"; vgRR(c, x, y, w, h, 1.5 * s); c.fill();
  c.fillStyle = "#fff"; c.fillRect(x + w * 0.18, y + h * 0.28, w * 0.64, h * 0.16); c.fillStyle = "rgba(160,100,20,.35)"; c.fillRect(x + w * 0.18, y + h * 0.58, w * 0.5, h * 0.08);
}
function vgNguoi(c, k, x, y, s, huong, pha, dang, cam) {
  const st = VG_KIEU[k], ao = VG_AO, nhan = VP_DOI[k].mau, di = pha !== null, sw = di ? Math.sin(pha) : 0, sau = huong === "sau";
  c.fillStyle = "rgba(0,0,0,.16)"; c.beginPath(); c.ellipse(x, y, 13 * s, 3.6 * s, 0, 0, 7); c.fill();
  [-1, 1].forEach(b => {
    const nhac = di ? Math.max(0, b * sw) * 3.2 * s : 0, lx = x + b * 4.6 * s + (di ? b * sw * 1.2 * s : 0);
    c.fillStyle = st.quan; vgRR(c, lx - 3.6 * s, y - 25 * s, 7.2 * s, 23 * s - nhac, 3 * s); c.fill();
    c.fillStyle = st.giay; c.beginPath(); c.ellipse(lx + (huong === "trai" ? -1.5 : huong === "phai" ? 1.5 : 0) * s, y - 2.6 * s - nhac, 4.6 * s, 2.6 * s, 0, 0, 7); c.fill();
  });
  const tay = (b) => {
    const g = di ? b * sw * 0.55 : 0.06 * b;
    c.save(); c.translate(x + b * 10.5 * s, y - 46 * s); c.rotate(g);
    c.fillStyle = ao; vgRR(c, -3.2 * s, 0, 6.4 * s, 13 * s, 3 * s); c.fill();
    c.fillStyle = st.da; vgRR(c, -2.8 * s, 11 * s, 5.6 * s, 8 * s, 2.8 * s); c.fill();
    c.restore();
  };
  if (!sau) { tay(-1); tay(1); }
  c.fillStyle = ao; vgRR(c, x - 11 * s, y - 50 * s, 22 * s, 27 * s, 7 * s); c.fill();
  c.fillStyle = "rgba(0,0,0,.08)"; vgRR(c, x + 1 * s, y - 50 * s, 10 * s, 27 * s, 6 * s); c.fill();
  c.fillStyle = "rgba(0,0,0,.25)"; c.fillRect(x - 11 * s, y - 25.5 * s, 22 * s, 2.2 * s);
  if (sau) { tay(-1); tay(1); c.fillStyle = nhan; c.fillRect(x - 5 * s, y - 50 * s, 10 * s, 2.2 * s); vgLogo(c, x, y - 40 * s, 4.2 * s); }
  c.fillStyle = st.da; c.fillRect(x - 3 * s, y - 54 * s, 6 * s, 5 * s);
  if (!sau) {
    c.fillStyle = "rgba(255,255,255,.92)"; c.beginPath(); c.moveTo(x - 4.5 * s, y - 50 * s); c.lineTo(x + 4.5 * s, y - 50 * s); c.lineTo(x, y - 44 * s); c.closePath(); c.fill();
    c.strokeStyle = nhan; c.lineWidth = 1.8 * s; c.beginPath(); c.moveTo(x - 5.5 * s, y - 50.5 * s); c.lineTo(x, y - 43.5 * s); c.lineTo(x + 5.5 * s, y - 50.5 * s); c.stroke();
    vgLogo(c, x - 5.2 * s, y - 39.5 * s, 2.9 * s);
    c.fillStyle = "#fff"; c.fillRect(x + 2.5 * s, y - 41.5 * s, 6 * s, 3.6 * s); c.fillStyle = nhan; c.fillRect(x + 2.5 * s, y - 41.5 * s, 6 * s, 1.1 * s);
  }
  vgDau(c, k, x, y - 63 * s, s, huong, dang);
  if (cam) {
    if (sau) vgHoSo(c, x + 8 * s, y - 42 * s, 9 * s, 12 * s, s);
    else { vgHoSo(c, x - 9 * s, y - 40 * s, 18 * s, 13 * s, s); c.fillStyle = VG_KIEU[k].da; c.beginPath(); c.arc(x - 8 * s, y - 33 * s, 2.6 * s, 0, 7); c.arc(x + 8 * s, y - 33 * s, 2.6 * s, 0, 7); c.fill(); }
  }
}
function vgDau(c, k, x, y, s, huong, dang) {
  const st = VG_KIEU[k], sau = huong === "sau", nu = st.kieu !== "ngan" && st.kieu !== "dung";
  const lech = huong === "trai" ? -2.2 * s : huong === "phai" ? 2.2 * s : 0, toc = st.toc;
  const bong = (cx, cy, rx, ry, g0, g1) => { c.strokeStyle = "rgba(255,255,255,.22)"; c.lineWidth = 1.3 * s; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, g0, g1); c.stroke(); };
  c.fillStyle = toc;
  if (nu && !sau && (st.kieu === "dai" || st.kieu === "bob")) { const dl = (st.kieu === "dai" ? 27 : 15) * s; vgRR(c, x - 13 * s, y - 7 * s, 6.5 * s, dl, 3.2 * s); c.fill(); vgRR(c, x + 6.5 * s, y - 7 * s, 6.5 * s, dl, 3.2 * s); c.fill(); }
  if (st.kieu === "duoi") { c.beginPath(); c.moveTo(x + 7 * s, y - 9 * s); c.quadraticCurveTo(x + 19 * s, y - 4 * s, x + 14 * s, y + 13 * s); c.quadraticCurveTo(x + 11 * s, y + 3 * s, x + 6 * s, y - 2 * s); c.fill(); }
  c.fillStyle = st.da; c.beginPath(); c.ellipse(x - 10.4 * s, y + 1.5 * s, 2.3 * s, 3 * s, 0, 0, 7); c.ellipse(x + 10.4 * s, y + 1.5 * s, 2.3 * s, 3 * s, 0, 0, 7); c.fill();
  c.beginPath(); c.moveTo(x - 10.5 * s, y - 2 * s); c.quadraticCurveTo(x - 10.5 * s, y + 9 * s, x, y + 11.5 * s); c.quadraticCurveTo(x + 10.5 * s, y + 9 * s, x + 10.5 * s, y - 2 * s);
  c.arc(x, y - 2 * s, 10.5 * s, 0, Math.PI, true); c.fill();
  if (nu && !sau) { c.fillStyle = "#e9c46a"; c.beginPath(); c.arc(x - 10.6 * s, y + 4.8 * s, 0.9 * s, 0, 7); c.arc(x + 10.6 * s, y + 4.8 * s, 0.9 * s, 0, 7); c.fill(); }
  c.fillStyle = toc;
  if (sau) {
    c.beginPath(); c.arc(x, y - 1.5 * s, 11.2 * s, 0, 7); c.fill();
    if (st.kieu === "dai") { vgRR(c, x - 11.5 * s, y - 2 * s, 23 * s, 24 * s, 7 * s); c.fill(); }
    if (st.kieu === "bob") { vgRR(c, x - 12 * s, y - 2 * s, 24 * s, 13 * s, 6 * s); c.fill(); }
    if (st.kieu === "duoi") { c.beginPath(); c.ellipse(x, y + 12 * s, 3.8 * s, 8 * s, 0, 0, 7); c.fill(); c.fillStyle = "#0f766e"; c.fillRect(x - 2.5 * s, y + 3 * s, 5 * s, 2 * s); }
    if (st.kieu === "buoi") { c.beginPath(); c.arc(x, y - 8 * s, 5.5 * s, 0, 7); c.fill(); }
    bong(x - 2 * s, y - 4 * s, 7 * s, 6 * s, 3.6, 4.6);
    return;
  }
  c.fillStyle = toc;
  if (st.kieu === "ngan") {
    c.beginPath(); c.moveTo(x - 11 * s, y + 1 * s); c.quadraticCurveTo(x - 12 * s, y - 13 * s, x + 1 * s, y - 14.5 * s); c.quadraticCurveTo(x + 13 * s, y - 14 * s, x + 11.5 * s, y + 1 * s);
    c.quadraticCurveTo(x + 9 * s, y - 6 * s, x + 2 * s, y - 7 * s); c.quadraticCurveTo(x - 6 * s, y - 8 * s, x - 9 * s, y - 3 * s); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x - 3 * s, y - 14 * s); c.quadraticCurveTo(x + 8 * s, y - 18 * s, x + 11 * s, y - 9 * s); c.quadraticCurveTo(x + 6 * s, y - 13 * s, x - 3 * s, y - 11 * s); c.fill();
  } else if (st.kieu === "dung") {
    c.beginPath(); c.moveTo(x - 10.8 * s, y); c.quadraticCurveTo(x - 11 * s, y - 12 * s, x - 2 * s, y - 15 * s); c.quadraticCurveTo(x + 6 * s, y - 19 * s, x + 11 * s, y - 11 * s);
    c.quadraticCurveTo(x + 12 * s, y - 5 * s, x + 10.8 * s, y); c.quadraticCurveTo(x + 7 * s, y - 8 * s, x - 1 * s, y - 8.5 * s); c.quadraticCurveTo(x - 8 * s, y - 8 * s, x - 10.8 * s, y); c.fill();
    c.fillStyle = "rgba(0,0,0,.18)"; c.fillRect(x - 11 * s, y - 2 * s, 2 * s, 5 * s); c.fillRect(x + 9 * s, y - 2 * s, 2 * s, 5 * s); c.fillStyle = toc;
  } else {
    c.beginPath(); c.ellipse(x, y - 4.5 * s, 11.6 * s, 8.2 * s, 0, Math.PI, 0); c.fill();
    c.beginPath(); c.moveTo(x - 11 * s, y - 3 * s); c.quadraticCurveTo(x - 4 * s, y - 12 * s, x + 6 * s, y - 9 * s); c.quadraticCurveTo(x + 1 * s, y - 5 * s, x - 5 * s, y - 3 * s); c.quadraticCurveTo(x - 8 * s, y - 1 * s, x - 11 * s, y + 2 * s); c.fill();
    if (st.kieu === "dai" || st.kieu === "bob") { const dl = (st.kieu === "dai" ? 13 : 10) * s; vgRR(c, x - 11.8 * s, y - 5 * s, 2.8 * s, dl, 1.4 * s); c.fill(); vgRR(c, x + 9 * s, y - 5 * s, 2.8 * s, dl, 1.4 * s); c.fill(); }
    if (st.kieu === "buoi") { c.beginPath(); c.arc(x, y - 14 * s, 5.2 * s, 0, 7); c.fill(); bong(x, y - 14 * s, 3.4 * s, 3 * s, 3.6, 4.8); }
  }
  bong(x - 1 * s, y - 7 * s, 8 * s, 5 * s, 3.5, 4.6);
  const nham = dang === "ngu" || (Date.now() % 4200 < 140);
  [-1, 1].forEach(b => {
    const ex = x + b * 4.2 * s + lech, ey = y + 0.8 * s;
    c.strokeStyle = toc; c.lineWidth = (nu ? 0.9 : 1.3) * s; c.beginPath(); c.moveTo(ex - 2.2 * s, ey - 3.6 * s + (b < 0 ? 0.3 : 0) * s); c.quadraticCurveTo(ex, ey - 4.6 * s, ex + 2.2 * s, ey - 3.6 * s); c.stroke();
    if (nham) { c.strokeStyle = "#3a2a22"; c.lineWidth = 1 * s; c.beginPath(); c.arc(ex, ey - 0.6 * s, 1.9 * s, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); return; }
    c.fillStyle = "#fff"; c.beginPath(); c.ellipse(ex, ey, 2.3 * s, 1.9 * s, 0, 0, 7); c.fill();
    c.fillStyle = "#4a2c1d"; c.beginPath(); c.arc(ex + lech * 0.25, ey + 0.1 * s, 1.45 * s, 0, 7); c.fill();
    c.fillStyle = "#140c08"; c.beginPath(); c.arc(ex + lech * 0.25, ey + 0.1 * s, 0.75 * s, 0, 7); c.fill();
    c.fillStyle = "#fff"; c.beginPath(); c.arc(ex + lech * 0.25 + 0.6 * s, ey - 0.6 * s, 0.45 * s, 0, 7); c.fill();
    c.strokeStyle = "#2a1a12"; c.lineWidth = (nu ? 1.1 : 0.7) * s; c.beginPath(); c.ellipse(ex, ey, 2.3 * s, 1.9 * s, 0, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
    if (nu) { c.beginPath(); c.moveTo(ex + b * 2.2 * s, ey - 0.8 * s); c.lineTo(ex + b * 3 * s, ey - 1.7 * s); c.stroke(); }
  });
  c.strokeStyle = "rgba(150,90,60,.45)"; c.lineWidth = 0.8 * s; c.beginPath(); c.moveTo(x + lech * 0.6, y + 2.5 * s); c.quadraticCurveTo(x + lech * 0.6 + 1 * s, y + 4.8 * s, x + lech * 0.6 - 0.6 * s, y + 5.2 * s); c.stroke();
  c.fillStyle = "rgba(240,120,120,.2)"; c.beginPath(); c.ellipse(x - 6.2 * s + lech, y + 5 * s, 2.4 * s, 1.5 * s, 0, 0, 7); c.ellipse(x + 6.2 * s + lech, y + 5 * s, 2.4 * s, 1.5 * s, 0, 0, 7); c.fill();
  if (nu) { c.fillStyle = "#d9626b"; c.beginPath(); c.moveTo(x + lech - 2.6 * s, y + 7.3 * s); c.quadraticCurveTo(x + lech, y + 6.4 * s, x + lech + 2.6 * s, y + 7.3 * s); c.quadraticCurveTo(x + lech, y + 9.6 * s, x + lech - 2.6 * s, y + 7.3 * s); c.fill(); }
  else { c.strokeStyle = "#8a4a3a"; c.lineWidth = 1 * s; c.beginPath(); c.arc(x + lech, y + 6 * s, 2.6 * s, 0.2 * Math.PI, 0.8 * Math.PI); c.stroke(); }
}
function vpChoi() {
  const cv = document.getElementById("vp-cv"); if (!cv) return;
  const hopCv = cv.parentElement, pw = hopCv.clientWidth;
  if (pw < 120) { clearTimeout(VG.choRong); VG.choRong = setTimeout(() => { if (document.getElementById("vp-cv") === cv) vpChoi(); }, 250); return; }
  try {
    if (VG.ro) VG.ro.disconnect();
    VG.ro = new ResizeObserver(() => { const w = hopCv.clientWidth - 16; if (cv.isConnected && Math.abs(w - (VG.rongVe || 0)) > 2) { clearTimeout(VG.hen); VG.hen = setTimeout(() => { if (document.getElementById("vp-cv") === cv) vpChoi(); }, 120); } });
    VG.ro.observe(hopCv);
  } catch (e) {}
  const css = pw - 16; VG.rongVe = css;
  const B = vgBoCuc(css), {W, H, s} = B, dpr = window.devicePixelRatio || 1;
  cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); cv.style.width = "100%"; cv.style.height = "auto"; cv.style.aspectRatio = W + " / " + H;
  const c = cv.getContext("2d"); c.setTransform(dpr, 0, 0, dpr, 0, 0);
  const tt = vgTrangThai(), ban = B.ban;
  if (!VG.nguoi || VG.khoa !== W + "x" + H) {
    VG.khoa = W + "x" + H; VG.hopDang = null;
    VG.nguoi = VP_DOI.map((a, i) => ({i, x: ban[i].cx, y: ban[i].cy, dich: [], cho: 2 + Math.random() * 6, ngoi: true, pha: 0, noi: "", noiCon: 0, huong: "truoc", vang: !vgCoMat(i).co}));
  }
  const ng = VG.nguoi, lap = Math.random;
  const san = document.createElement("canvas"); san.width = cv.width; san.height = cv.height;
  (function veSan() {
    const g = san.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const vh = 16 * s;
    for (let y = B.tuong, n = 0; y < H; y += vh, n++) {
      g.fillStyle = n % 2 ? "#e4cfac" : "#e9d6b6"; g.fillRect(0, y, W, vh);
      g.fillStyle = "rgba(120,80,40,.13)"; g.fillRect(0, y, W, 1);
      for (let x = (n * 53 % 97) * s; x < W; x += 110 * s) g.fillRect(x, y, 1, vh);
    }
    const bong = g.createLinearGradient(0, B.tuong, 0, B.tuong + 40 * s); bong.addColorStop(0, "rgba(60,40,20,.18)"); bong.addColorStop(1, "rgba(60,40,20,0)");
    g.fillStyle = bong; g.fillRect(0, B.tuong, W, 40 * s);
    for (let r = 0; r < B.hang; r++) {
      const b0 = ban[r * B.cot], y0 = b0.top + 30 * s, y1 = b0.cy + 20 * s, x0 = B.DW * 0.035, x1 = B.ben ? B.DW - 4 * s : W * 0.955;
      g.fillStyle = "rgba(0,0,0,.06)"; vgRR(g, x0 + 2 * s, y0 + 3 * s, x1 - x0, y1 - y0, 8 * s); g.fill();
      const tm = g.createLinearGradient(0, y0, 0, y1); tm.addColorStop(0, "#7d918b"); tm.addColorStop(1, "#6f8580"); g.fillStyle = tm; vgRR(g, x0, y0, x1 - x0, y1 - y0, 8 * s); g.fill();
      g.strokeStyle = "rgba(255,255,255,.16)"; g.lineWidth = 1.2 * s; vgRR(g, x0 + 6 * s, y0 + 6 * s, x1 - x0 - 12 * s, y1 - y0 - 12 * s, 5 * s); g.stroke();
      g.strokeStyle = "rgba(255,255,255,.07)"; g.lineWidth = 1;
      for (let x = x0 + 24 * s; x < x1; x += 24 * s) { g.beginPath(); g.moveTo(x, y0 + 2); g.lineTo(x, y1 - 2); g.stroke(); }
      for (let y = y0 + 24 * s; y < y1; y += 24 * s) { g.beginPath(); g.moveTo(x0 + 2, y); g.lineTo(x1 - 2, y); g.stroke(); }
      g.strokeStyle = "#6f7a76"; g.lineWidth = 1.5 * s; vgRR(g, x0, y0, x1 - x0, y1 - y0, 8 * s); g.stroke();
    }
  })();
  const toi = document.createElement("canvas"); toi.width = cv.width; toi.height = cv.height;
  (function () { const g = toi.getContext("2d"); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const rg = g.createRadialGradient(W / 2, H * 0.42, Math.min(W, H) * 0.35, W / 2, H * 0.42, Math.hypot(W, H) * 0.62); rg.addColorStop(0, "rgba(40,28,15,0)"); rg.addColorStop(1, "rgba(40,28,15,.2)");
    g.fillStyle = rg; g.fillRect(0, 0, W, H);
    const ln = g.createLinearGradient(0, B.tuong, 0, B.tuong + 70 * s); ln.addColorStop(0, "rgba(255,250,235,.12)"); ln.addColorStop(1, "rgba(255,250,235,0)"); g.fillStyle = ln; g.fillRect(0, B.tuong, W, 70 * s); })();
  function noi(n, chu, giay) { n.noi = chu; n.noiCon = giay || 4; }
  const lanDi = n => ((n.i % 3) - 1) * 12 * s;
  function diTam(n, toi) {
    const b = ban[n.i], L = lanDi(n), veGhe = Math.abs(toi.x - b.cx) < 1 && Math.abs(toi.y - b.cy) < 1;
    const tuGhe = n.ngoi || (Math.abs(n.y - b.cy) < 1 && Math.abs(n.x - b.cx) < 1), tuAy = tuGhe ? b.ay + L : n.y, denAy = toi.ay + L;
    const tx = veGhe ? toi.x : toi.x + L * 1.2, ty = veGhe ? toi.y : toi.y + (toi.y === toi.ay ? L : 0);
    const gx = B.khe.reduce((m, k) => Math.abs(k - (n.x + tx) / 2) < Math.abs(m - (n.x + tx) / 2) ? k : m, B.khe[0]) + L;
    n.dich = [{x: n.x, y: tuAy}];
    if (Math.abs(tuAy - denAy) > 1) n.dich.push({x: gx, y: tuAy}, {x: gx, y: denAy});
    n.dich.push({x: tx, y: denAy}, {x: tx, y: ty});
    n.ngoi = false; n.ket = 0;
  }
  function biChan(n, nx, ny) {
    const hx = Math.sign(nx - n.x), hy = Math.sign(ny - n.y);
    return ng.some(m => {
      if (m === n || m.vang || (m.ngoi && !m.dich.length)) return false;
      const ddx = m.x - n.x, ddy = m.y - n.y, truoc = hx ? ddx * hx : ddy * hy, ngang = hx ? Math.abs(ddy) : Math.abs(ddx);
      return truoc > 0 && truoc < 30 * s && ngang < 10 * s;
    });
  }
  let daThay = {}; try { (JSON.parse(localStorage.getItem("vg-giao-da") || "[]")).forEach(m => { daThay[m] = 1; }); } catch (e) {}
  vpYc().forEach(x => { if (x.tt === "cho" && !daThay[x.ma]) { const d = VP_DOI.findIndex(a => a.k === x.nv); if (d >= 0 && tt[d].hs > 0) tt[d].hs--; } });
  const luuThay = () => { try { localStorage.setItem("vg-giao-da", JSON.stringify(Object.keys(daThay).slice(-300))); } catch (e) {} };
  const cat = (t, n) => t.length > n ? t.slice(0, n - 1) + "…" : t;
  function batDauGiao() {
    const viec = vpYc().filter(x => x.tt === "cho" && !daThay[x.ma]).reverse();
    for (const x of viec) {
      const tuK = (x.viec || {}).tu || "tl", tu = VP_DOI.findIndex(a => a.k === tuK), den = VP_DOI.findIndex(a => a.k === x.nv);
      if (tu < 0) { daThay[x.ma] = 1; continue; }
      const n = ng[tu]; if (n.dich.length || n.giao || n.vang || n.roi) continue;
      daThay[x.ma] = 1; luuThay();
      const anh = !(x.viec || {}).tu, tieu = cat(x.tieu, 42);
      if (den < 0 || den === tu) {
        n.giao = {pha: "trao", den: -1}; n.ngoi = false; n.y = ban[tu].ay; n.huong = "truoc"; n.cho = 4.5;
        noi(n, (anh ? (den < 0 ? "Anh giao cả đội: " : "Anh giao em: ") : "") + tieu, 4.5);
        continue;
      }
      n.giao = {pha: "di", den, chu: (anh ? "Anh giao " + VP_DOI[den].ten + ": " : "Gửi " + VP_DOI[den].ten + " hồ sơ: ") + tieu};
      const bj = ban[den]; diTam(n, {x: bj.cx + 30 * s, y: bj.ay - 4 * s, ay: bj.ay});
      noi(n, anh ? "Mang hồ sơ anh giao cho " + VP_DOI[den].ten + "…" : "Mang hồ sơ sang " + VP_DOI[den].ten + "…", 2.5);
    }
  }
  let hen = 0, henChuyen = 12 + Math.random() * 15, henMung = 2;
  const hoa = [], mung = VG.mung || (VG.mung = {cho: [], dang: null});
  function xetMung() {
    const bg = VGD.bg;
    let da = null; try { da = JSON.parse(localStorage.getItem("vg-mung") || "null"); } catch (e) {}
    const moi = [];
    bg.forEach(b => {
      if (+b.don > 0) moi.push({k: "c:" + b.id, loai: "chot", so: b.id, khach: b.ten || "", don: +b.don, tien: +b.hh || 0});
      if (+b.hh > 0) moi.push({k: "t:" + b.id + ":" + b.hh, loai: "thu", so: b.id, khach: b.ten || "", tien: +b.hh, tong: +b.hh});
    });
    if (!da) { try { localStorage.setItem("vg-mung", JSON.stringify(moi.map(m => m.k).slice(-400))); } catch (e) {} return; }
    const co = {}; da.forEach(k => { co[k] = 1; });
    const chua = moi.filter(m => !co[m.k]); if (!chua.length) return;
    chua.forEach(m => {
      if (m.loai === "thu") { const truoc = da.filter(k => k.indexOf("t:" + m.so + ":") === 0).map(k => +k.slice(("t:" + m.so + ":").length) || 0); const cu = truoc.length ? Math.max.apply(null, truoc) : 0; m.tien = m.tong - cu; if (m.tien <= 0) { da.push(m.k); return; } }
      da.push(m.k); if (mung.cho.length < 5) mung.cho.push(m);
    });
    try { localStorage.setItem("vg-mung", JSON.stringify(da.slice(-400))); } catch (e) {}
  }
  function batMung(m) {
    mung.dang = {m, con: 7};
    const mau = ["#f87171", "#facc15", "#34d399", "#60a5fa", "#f472b6", "#a78bfa", "#fb923c"];
    for (let q = 0; q < 140; q++) hoa.push({x: W * (0.1 + Math.random() * 0.8), y: -10 - Math.random() * H * 0.5, vx: (Math.random() - 0.5) * 60 * s, vy: (40 + Math.random() * 80) * s, g: Math.random() * 6, vg: (Math.random() - 0.5) * 8, m: mau[q % mau.length], w: (3 + Math.random() * 3) * s, con: 6 + Math.random() * 2});
    const kd = ng[VP_DOI.findIndex(a => a.k === (m.loai === "chot" ? "bk" : "pt"))] || ng[0];
    noi(kd, m.loai === "chot" ? "Có " + m.don + " đơn mới! " + (m.khach ? m.khach.slice(0, 30) + " " : "") + "🎉" : "Hoa hồng về! " + vgTien(m.tien) + " 💰", 6);
    const reo = ["Tuyệt vời!", "Yeah! 🎉", "Giỏi quá!", "Hoan hô!", "Cố lên cả đội!", "Tối nay liên hoan nhé!"];
    ng.forEach((n, j) => { if (n === kd || n.vang) return; n.nhay = 2.4 + j * 0.15; if (Math.random() < 0.55) noi(n, reo[(j + Math.floor(Math.random() * 6)) % reo.length], 3.5); });
    if (VG_AM.bat) try { amMung(); } catch (e) {}
  }
  VG.thuMung = (loai) => batMung({loai: loai || "chot", so: "THU", khach: "Video thử", don: 3, tien: 150000});
  const meo = VG.meo && VG.meo.khoa === VG.khoa ? VG.meo : (VG.meo = {khoa: VG.khoa, x: B.DW * 0.5, y: B.ayTren + 8 * s, dich: null, cho: 3, ngu: 0, huong: 1, pha: 0, noi: "", noiCon: 0});
  const ghSofa = () => { const so = B.sofa; return {x: so.x + so.w * 0.14 + so.w * 0.72 * 0.32, y: so.y + so.h * 0.2 + 26 * s}; };
  function tickMeo(dt) {
    if (meo.noiCon > 0) meo.noiCon -= dt;
    if (meo.ngu > 0) { meo.ngu -= dt; if (meo.ngu <= 0) { meo.cho = 0.5; } return; }
    if (meo.dich) {
      const dx = meo.dich.x - meo.x, dy = meo.dich.y - meo.y, d = Math.hypot(dx, dy), v = 34 * s * dt;
      meo.pha += dt * 9; if (Math.abs(dx) > 0.5) meo.huong = dx > 0 ? 1 : -1;
      if (d <= v) { meo.x = meo.dich.x; meo.y = meo.dich.y; const sofa = meo.dich.sofa; meo.dich = null; meo.cho = 2 + Math.random() * 5; if (sofa) meo.ngu = 25 + Math.random() * 35; }
      else { meo.x += dx / d * v; meo.y += dy / d * v; }
      return;
    }
    if ((meo.cho -= dt) > 0) return;
    const r = Math.random();
    if (r < 0.25) { const g = ghSofa(); meo.dich = {x: g.x, y: g.y, sofa: 1}; }
    else if (r < 0.6) { const b = ban[Math.floor(Math.random() * ban.length)]; meo.dich = {x: b.cx + (Math.random() < 0.5 ? -1 : 1) * (40 + Math.random() * 30) * s, y: b.ay + 6 * s}; }
    else { const ys = [B.ayTren + 8 * s].concat(ban.map(b => b.ay + 6 * s)); meo.dich = {x: B.DW * (0.08 + Math.random() * 0.84), y: ys[Math.floor(Math.random() * ys.length)]}; }
  }
  function cheoMeo(n) {
    if (!coTheNoi(n) || meo.ngu > 0) return;
    const cau = ["Mướp ơi, lại đây!", "Mướp lại đi tuần à?", "Mướp ngoan, chiều chị cho cá nhé!", "Mướp đừng nằm lên bàn phím!", "Hôm nay Mướp trực văn phòng hả?"];
    noi(n, cau[Math.floor(Math.random() * cau.length)], 3.2); meo.noi = "Meo~"; meo.noiCon = 2.2;
  }
  const coTheNoi = n => n && !n.vang && !n.roi && !n.hoi && !n.giao && n.hop == null && tt[n.i].lam;
  const nutHop = () => { const b = document.querySelector("[data-vp-hop]"); if (b) { b.textContent = VG.hopDang ? "✋ Kết thúc họp" : "🗣 Họp cả đội"; b.classList.toggle("bat", !!VG.hopDang); } };
  function veChoHop(n) {
    const hp = B.hop, bn = hp.ban, g = hp.ghe[n.hop], gan = (g.y - bn.cy) * (hp.ay - bn.cy) > 0;
    if (gan) diTam(n, {x: g.x, y: g.y, ay: hp.ay});
    else { const sx = g.x <= bn.cx ? bn.cx - bn.tw / 2 - 16 * s : bn.cx + bn.tw / 2 + 16 * s; diTam(n, {x: sx, y: g.y, ay: hp.ay}); }
    n.dich.push({x: g.x, y: g.y});
  }
  function tanHop(chu) {
    VG.hopDang = null;
    ng.forEach(n => { if (n.hop == null) return; n.hop = null; if (n.vang || n.roi) return; const b = ban[n.i]; n.dich = []; diTam(n, {x: b.cx, y: b.cy, ay: b.ay}); });
    if (chu) { const ct = ng.find(n => !n.vang && !n.roi) ; if (ct) noi(ct, chu, 3); }
    nutHop();
  }
  VG.batHop = () => {
    if (VG.hopDang) { tanHop("Tạm dừng họp, mọi người về làm việc nhé!"); return true; }
    const co = ng.filter(n => !n.vang && !n.roi);
    if (!co.length) return false;
    VG.hopDang = {pha: "tap", t: 0, k: -1, cho: 0, dong: null};
    co.forEach(n => { n.hoi = null; n.giao = null; n.tham = null; n.ngoi = false; n.hop = n.i; n.dich = []; veChoHop(n); noi(n, ["Vào họp thôi!", "Em đến ngay!", "Mang sổ đi họp…", "Đi họp nào!"][n.i % 4], 2.5); });
    ng.forEach(n => { if (n.hoi && n.hoi.phu !== undefined) n.hoi = null; });
    if (meo && !meo.ngu) meo.dich = {x: B.hop.ban.cx + B.hop.ban.tw * 0.5 + 22 * s, y: B.hop.ban.cy + 4 * s};
    nutHop(); return true;
  };
  function tickHop(dt) {
    const hp = VG.hopDang; if (!hp) return;
    hp.t += dt;
    const co = ng.filter(n => n.hop != null && !n.vang);
    if (!co.length) { tanHop(); return; }
    if (hp.pha === "tap") { if (co.every(n => !n.dich.length) || hp.t > 30) { hp.pha = "hop"; hp.cho = 0.6; } return; }
    if ((hp.cho -= dt) > 0) return;
    if (!hp.dong) {
      const ct = co.find(n => VP_DOI[n.i].k === "tl") || co[0];
      hp.dong = [[ct, "Bắt đầu họp giao ban nhé cả đội!"]];
      co.filter(n => n !== ct).concat([ct]).forEach(n => {
        const st = tt[n.i], ten = VP_DOI[n.i].vai;
        const bc = st.cho ? st.cho + " việc chờ anh duyệt" + (st.tieu ? ": " + st.tieu : "") : st.tieu ? "Đang làm: " + st.tieu : "Phần " + ten.toLowerCase() + " ổn, không tồn gì!";
        hp.dong.push([n, bc]);
      });
      hp.dong.push([ct, "Cảm ơn cả đội, về làm việc thôi! 👏"]);
    }
    hp.k++;
    if (hp.k >= hp.dong.length) { tanHop(); return; }
    const [n, chu] = hp.dong[hp.k]; if (n.hop != null && !n.vang) noi(n, chu, 3.8); hp.cho = 3.6;
    if (hp.k === hp.dong.length - 1) hp.cho = 2.6;
  }
  function batChuyen(a, b) {
    if (!coTheNoi(a) || !coTheNoi(ng[b]) || a.i === b) return false;
    a.hoi = {voi: b, dong: vgChonChuyen(a.i, b), k: 0, t: 0.3}; ng[b].hoi = {phu: a.i};
    a.cho = Math.max(a.cho, a.hoi.dong.length * 2.9 + 1); if (!ng[b].dich.length) ng[b].cho = Math.max(ng[b].cho, a.hoi.dong.length * 2.9 + 1);
    return true;
  }
  VG.batChuyen = (i, j) => batChuyen(ng[i], j);
  function tickChuyen(n, dt) {
    const h = n.hoi; if (!h || h.phu !== undefined) return;
    const ban2 = ng[h.voi];
    if (ban2.vang || n.vang) { n.hoi = null; if (ban2.hoi && ban2.hoi.phu === n.i) ban2.hoi = null; return; }
    if ((h.t -= dt) > 0) return;
    if (h.k >= h.dong.length) { n.hoi = null; if (ban2.hoi && ban2.hoi.phu === n.i) ban2.hoi = null; return; }
    noi(h.k % 2 === 0 ? n : ban2, h.dong[h.k], 3.1); h.k++; h.t = 2.9;
  }
  function capNhat(dt) {
    if ((hen -= dt) <= 0) { hen = 1.5; try { batDauGiao(); } catch (e) {} }
    if ((henMung -= dt) <= 0) { henMung = 5; try { xetMung(); } catch (e) {} }
    if (mung.dang) { if ((mung.dang.con -= dt) <= 0) mung.dang = null; } else if (mung.cho.length) batMung(mung.cho.shift());
    for (let q = hoa.length - 1; q >= 0; q--) { const p = hoa[q]; p.x += p.vx * dt; p.y += p.vy * dt; p.g += p.vg * dt; p.vx *= 0.995; if ((p.con -= dt) <= 0 || p.y > H + 10) hoa.splice(q, 1); }
    ng.forEach(n => { if (n.nhay > 0) n.nhay -= dt; });
    tickMeo(dt);
    try { tickHop(dt); } catch (e) {}
    if (!meo.ngu && Math.random() < dt / 70) { const gan = ng.filter(n => !n.vang && Math.hypot(n.x - meo.x, n.y - meo.y) < 90 * s); if (gan.length) cheoMeo(gan[Math.floor(Math.random() * gan.length)]); }
    if ((henChuyen -= dt) <= 0) {
      henChuyen = 25 + Math.random() * 25;
      const ngoi = ng.filter(n => coTheNoi(n) && n.ngoi && !n.dich.length), a = ngoi[Math.floor(Math.random() * ngoi.length)];
      if (a) { const ke = ngoi.filter(m => m !== a && ban[m.i].hang === ban[a.i].hang && Math.abs(ban[m.i].cx - ban[a.i].cx) < B.DW / B.cot * 1.2); if (ke.length) batChuyen(a, ke[Math.floor(Math.random() * ke.length)].i); }
    }
    ng.forEach(n => tickChuyen(n, dt));
    ng.forEach(n => {
      const st = tt[n.i], b = ban[n.i];
      if (n.noiCon > 0) n.noiCon -= dt;
      const lich = vgCoMat(n.i), cua = {x: -18 * s, y: B.ayTren, ay: B.ayTren};
      if (!lich.co) {
        if (n.vang) return;
        if (!n.roi && !(n.giao && n.giao.pha === "di")) { n.roi = true; n.giao = null; diTam(n, cua); noi(n, lich.ly === "trua" ? "Đi ăn trưa đây…" : "Hết giờ, mai gặp nhé!", 3); }
        if (n.roi && !n.dich.length) { n.vang = true; n.roi = false; n.ngoi = false; return; }
      } else if (n.vang) {
        n.vang = false; n.roi = false; n.x = cua.x; n.y = cua.y; n.ngoi = false; n.cho = 1;
        diTam(n, {x: b.cx, y: b.cy, ay: b.ay}); noi(n, lich.ly === undefined && vgGioVN() < 12 ? "Chào buổi sáng!" : "Vào làm thôi!", 3);
      } else if (n.roi) { n.roi = false; }
      if (n.hop != null && !lich.co) n.hop = null;
      if (n.hop != null && !n.dich.length) { const g = B.hop.ghe[n.hop]; n.ngoi = false; n.huong = g.tren ? "truoc" : "sau"; return; }
      if (!n.dich.length && n.giao && n.giao.pha === "trao") {
        n.cho -= dt; if (n.cho <= 0) { n.giao = null; diTam(n, {x: b.cx, y: b.cy, ay: b.ay}); }
        return;
      }
      if (!st.lam && !n.dich.length && !n.giao && !n.roi) {
        if (Math.abs(n.x - b.cx) > 1 || Math.abs(n.y - b.cy) > 1) { diTam(n, {x: b.cx, y: b.cy, ay: b.ay}); return; }
        n.ngoi = true; n.huong = "sau";
        if (n.noiCon <= 0 && lap() < dt * 0.12) noi(n, "Zzz… chưa tới giờ làm", 3);
        return;
      }
      if (n.dich.length) {
        const d = n.dich[0], dx = d.x - n.x, dy = d.y - n.y, v = 52 * s * dt;
        if (n.dich.length > 1 || Math.abs(dx) + Math.abs(dy) > 20 * s) {
          const nx = Math.abs(dx) > v ? n.x + Math.sign(dx) * v : n.x, ny = Math.abs(dx) > v ? n.y : n.y + Math.sign(dy) * v;
          if (biChan(n, nx, ny) && (n.ket = (n.ket || 0) + dt) < 2.2) return;
          if (!biChan(n, nx, ny)) n.ket = 0;
        }
        if (Math.abs(dx) <= v && Math.abs(dy) <= v) { n.x = d.x; n.y = d.y; n.dich.shift(); if (!n.dich.length) { n.cho = 2.5 + lap() * 4; n.ngoi = Math.abs(n.x - b.cx) < 1 && Math.abs(n.y - b.cy) < 1; n.huong = n.ngoi ? "sau" : "truoc";
          if (n.tham !== undefined && n.tham !== null && !n.giao) { const j = n.tham; n.tham = null; n.huong = "trai"; batChuyen(n, j); }
          else if (!n.ngoi && !n.giao && lap() < 0.6) { const gan = ng.find(m => m !== n && !m.vang && !(m.ngoi && !m.dich.length) && !m.dich.length && Math.hypot(m.x - n.x, m.y - n.y) < 60 * s); if (gan) batChuyen(n, gan.i); }
          if (n.giao && n.giao.pha === "di") { const nh = ng[n.giao.den]; n.giao.pha = "trao"; n.cho = 4.2; n.huong = "trai"; noi(n, n.giao.chu, 4.2); setTimeout(() => noi(nh, "Em nhận rồi ạ, để em làm!", 3), 1400); tt[n.giao.den].hs = (tt[n.giao.den].hs || 0) + 1; } } }
        else if (Math.abs(dx) > v) { n.x += Math.sign(dx) * v; n.huong = dx > 0 ? "phai" : "trai"; }
        else { n.y += Math.sign(dy) * v; n.huong = dy > 0 ? "truoc" : "sau"; }
        n.pha += dt * 11;
        return;
      }
      n.cho -= dt;
      if (n.cho > 0) {
        if (!n.hoi && n.noiCon <= 0 && lap() < dt * 0.25) {
          const vc = VG_VIEC[VP_DOI[n.i].k] || ["Đang làm…"];
          noi(n, st.cho && lap() < 0.55 ? st.cho + " việc chờ anh duyệt!" : (st.tieu && lap() < 0.4 ? st.tieu : vc[Math.floor(lap() * vc.length)]), 4.5);
        }
        return;
      }
      if (n.ngoi) {
        const k = lap();
        if (k < 0.45) { const p = B.diem[Math.floor(lap() * B.diem.length)]; diTam(n, {x: p.x, y: p.y || B.ayTren, ay: p.ay || p.y || B.ayTren}); noi(n, p.ten === "hop" ? "Vào phòng họp trao đổi…" : p.ten === "sofa" ? "Nghỉ tay 5 phút…" : p.ten === "nuoc" ? "Đi lấy cốc nước…" : p.ten === "in" ? "In báo cáo cho anh…" : p.ten === "ke" ? (VP_DOI[n.i].k === "kho" ? "Xếp lại hàng trên kệ…" : "Xem sản phẩm mới trên kệ…") : "Xem bảng tin công ty…", 3); n.cho = 2 + lap() * 3; }
        else if (k < 0.65) { let j = Math.floor(lap() * VP_DOI.length); if (j === n.i) j = (j + 1) % VP_DOI.length; const bj = ban[j]; diTam(n, {x: bj.cx + 30 * s, y: bj.ay - 4 * s, ay: bj.ay}); n.tham = j; noi(n, "Sang chỗ " + VP_DOI[j].ten + " một chút…", 2.5); }
        else n.cho = 4 + lap() * 7;
      } else diTam(n, {x: b.cx, y: b.cy, ay: b.ay});
    });
  }
  function veTuong(t) {
    const gio = vgGioVN(), dem = gio < 5.5 || gio >= 18.5, chieu = gio >= 16.5 && gio < 18.5, T = B.tuong;
    const tg = c.createLinearGradient(0, 0, 0, T); tg.addColorStop(0, dem ? "#e2e4df" : "#faf8f3"); tg.addColorStop(1, dem ? "#d6d9d2" : "#efebe2");
    c.fillStyle = tg; c.fillRect(0, 0, W, T);
    c.fillStyle = "#e3e7e5"; c.fillRect(0, 0, W, 7 * s); c.fillStyle = "#d2d8d5"; c.fillRect(0, 7 * s, W, 1.2 * s);
    for (let x = W * 0.08; x < W; x += W * 0.21) { c.fillStyle = dem ? "#fff7d6" : "#ffffff"; vgRR(c, x - 14 * s, 1.8 * s, 28 * s, 3.4 * s, 1.5 * s); c.fill(); }
    { const y0 = T - 26 * s, gg = c.createLinearGradient(0, y0, 0, T); gg.addColorStop(0, "#c89c6e"); gg.addColorStop(1, "#b0835a"); c.fillStyle = gg; c.fillRect(0, y0, W, 26 * s);
      c.fillStyle = "rgba(90,55,25,.22)"; for (let x = 0; x < W; x += 7 * s) c.fillRect(x, y0 + 2 * s, 1.1 * s, 22 * s);
      c.fillStyle = "rgba(255,240,215,.18)"; for (let x = 2.5 * s; x < W; x += 7 * s) c.fillRect(x, y0 + 2 * s, 1 * s, 22 * s);
      c.fillStyle = "#8a5d39"; c.fillRect(0, y0 - 1 * s, W, 3 * s); c.fillStyle = "rgba(255,255,255,.25)"; c.fillRect(0, y0 - 1 * s, W, 0.8 * s);
      c.fillStyle = "#0f766e"; c.fillRect(0, y0 - 4.5 * s, W, 2 * s);
      c.fillStyle = "#3d3a35"; c.fillRect(0, T - 4 * s, W, 4 * s); }
    const ba = B.cot === 3, DW = B.DW, rw = ba ? DW * 0.13 : DW * 0.25, rh = T * 0.5, wy = T * 0.16;
    const xs = ba ? [0.09, 0.24, 0.76, 0.91].map(f => DW * f - rw / 2) : [DW * 0.17 - rw / 2, DW * 0.83 - rw / 2];
    VG.cua = {xs, rw, dem, chieu};
    xs.forEach((wx, wi) => {
      const tr = c.createLinearGradient(0, wy, 0, wy + rh);
      if (dem) { tr.addColorStop(0, "#14233f"); tr.addColorStop(1, "#2b3f63"); } else if (chieu) { tr.addColorStop(0, "#f7b267"); tr.addColorStop(1, "#fde2b5"); } else { tr.addColorStop(0, "#86c5ec"); tr.addColorStop(1, "#d6eefc"); }
      c.save(); c.beginPath(); c.rect(wx, wy, rw, rh); c.clip();
      c.fillStyle = tr; c.fillRect(wx, wy, rw, rh);
      if (dem) { c.fillStyle = "rgba(255,255,255,.8)"; for (let i = 0; i < 6; i++) c.fillRect(wx + ((i * 37 + wi * 13) % 100) * rw / 100, wy + ((i * 23) % 40) * rh / 100, 1.3, 1.3); }
      else { c.fillStyle = "rgba(255,255,255,.85)"; const mx = wx + ((t * 6 + wi * 70) % (rw + 60)) - 30; c.beginPath(); c.ellipse(mx, wy + rh * 0.3, 14 * s, 5 * s, 0, 0, 7); c.ellipse(mx + 10 * s, wy + rh * 0.26, 10 * s, 6 * s, 0, 0, 7); c.fill(); }
      { const tr2 = vgLayTroi(), kt2 = tr2 ? vgKieuTroi(tr2.ma) : "";
        if (kt2 === "may" || kt2 === "mua" || kt2 === "giong") { c.fillStyle = dem ? "rgba(20,25,35,.35)" : "rgba(110,120,135,.42)"; c.fillRect(wx, wy, rw, rh); c.fillStyle = dem ? "rgba(70,80,95,.7)" : "rgba(200,206,214,.92)"; for (let q = 0; q < 3; q++) { const mx2 = wx + ((t * 4 + q * 47 + wi * 31) % (rw + 50)) - 25; c.beginPath(); c.ellipse(mx2, wy + rh * (0.18 + q * 0.12), 16 * s, 6 * s, 0, 0, 7); c.ellipse(mx2 + 11 * s, wy + rh * (0.14 + q * 0.12), 11 * s, 7 * s, 0, 0, 7); c.fill(); } }
        if (kt2 === "itmay" && !dem) { c.fillStyle = "rgba(255,255,255,.75)"; const mx3 = wx + ((t * 3 + wi * 53) % (rw + 50)) - 25; c.beginPath(); c.ellipse(mx3, wy + rh * 0.5, 12 * s, 4 * s, 0, 0, 7); c.fill(); }
        if (kt2 === "suong") { c.fillStyle = "rgba(235,240,242,.55)"; c.fillRect(wx, wy, rw, rh); }
      }
      for (let i = 0; i < 7; i++) {
        const bw2 = rw / 7, bh = rh * (0.22 + ((i * 41 + wi * 17) % 30) / 100);
        c.fillStyle = dem ? "#0d1628" : "rgba(70,110,120,.5)"; c.fillRect(wx + i * bw2, wy + rh - bh, bw2 - 1, bh);
        if (dem) { c.fillStyle = "rgba(255,214,120,.8)"; for (let j = 0; j < 3; j++) if ((i + j + wi) % 2) c.fillRect(wx + i * bw2 + 3, wy + rh - bh + 4 + j * 6, 2, 2); }
      }
      { const tr2 = vgLayTroi(), kt2 = tr2 ? vgKieuTroi(tr2.ma) : "";
        if (kt2 === "mua" || kt2 === "giong") { c.strokeStyle = "rgba(210,225,245,.75)"; c.lineWidth = 1; for (let q = 0; q < 16; q++) { const rx = wx + ((q * 37 * s + wi * 19) % rw), ry = wy + ((t * 260 * s + q * 41 * s) % (rh + 20 * s)) - 10 * s; c.beginPath(); c.moveTo(rx, ry); c.lineTo(rx - 3 * s, ry + 9 * s); c.stroke(); } }
        if (kt2 === "giong" && (t % 6.5) < 0.12) { c.fillStyle = "rgba(255,255,255,.75)"; c.fillRect(wx, wy, rw, rh); }
      }
      c.fillStyle = "rgba(255,255,255,.18)"; c.beginPath(); c.moveTo(wx + rw * 0.15, wy); c.lineTo(wx + rw * 0.35, wy); c.lineTo(wx + rw * 0.05, wy + rh); c.lineTo(wx - rw * 0.15, wy + rh); c.fill();
      c.restore();
      c.strokeStyle = "#5f6b67"; c.lineWidth = 2.6 * s; c.strokeRect(wx, wy, rw, rh);
      c.lineWidth = 1.6 * s; c.beginPath(); c.moveTo(wx + rw / 2, wy); c.lineTo(wx + rw / 2, wy + rh); c.stroke();
      c.fillStyle = "#d9dfdc"; c.fillRect(wx - 4 * s, wy + rh, rw + 8 * s, 3.5 * s);
    });
    const fw = ba ? Math.min(DW * 0.32, 330 * s) : DW * 0.3, fx = DW / 2 - fw / 2, fh = T - 24 * s;
    const fg = c.createLinearGradient(0, 0, 0, fh); fg.addColorStop(0, "#3b1f63"); fg.addColorStop(1, "#28144a");
    c.fillStyle = fg; c.fillRect(fx, 8 * s, fw, fh - 8 * s);
    for (let x = fx + 5 * s, k = 0; x < fx + fw - 2 * s; x += 7 * s, k++) { c.fillStyle = k % 2 ? "rgba(255,255,255,.035)" : "rgba(0,0,0,.08)"; c.fillRect(x, 8 * s, 3 * s, fh - 8 * s); }
    [0.25, 0.75].forEach(f => { const lx = fx + fw * f, gr = c.createRadialGradient(lx, 8 * s, 0, lx, 8 * s, fh * 0.9); gr.addColorStop(0, dem ? "rgba(255,240,200,.34)" : "rgba(255,250,230,.22)"); gr.addColorStop(1, "rgba(255,250,230,0)"); c.fillStyle = gr; c.fillRect(fx, 8 * s, fw, fh - 8 * s); });
    c.fillStyle = "#c9a46a"; c.fillRect(fx - 2 * s, 8 * s, 2 * s, fh - 8 * s); c.fillRect(fx + fw, 8 * s, 2 * s, fh - 8 * s);
    const ph = Math.min(28 * s, fh * 0.24), pw = Math.min(fw - 14 * s, Math.max(fw * 0.7, 150 * s)), px = DW / 2 - pw / 2, py = fh - ph - 7 * s;
    const A = py - 6 * s - 14 * s, ten = "XƯỞNG AFFILIATE", slogan = "VIDEO HAY · CHỐT ĐƠN NHANH";
    let lr = Math.min(A * 0.42, 24 * s);
    const conCho = fw * 0.9 - lr * 2.6, ngang = conCho >= 95 * s;
    if (!ngang) lr = Math.min(A * 0.3, 19 * s);
    const lx = ngang ? fx + fw * 0.05 + lr : DW / 2, ly = ngang ? 14 * s + A / 2 : 14 * s + lr;
    c.fillStyle = "rgba(0,0,0,.25)"; vgRR(c, lx - lr + 1.5 * s, ly - lr + 2.5 * s, lr * 2, lr * 2, lr * 0.42); c.fill();
    c.fillStyle = "#fff"; vgRR(c, lx - lr, ly - lr, lr * 2, lr * 2, lr * 0.42); c.fill();
    const im = vgAnhLogo(); if (im) c.drawImage(im, lx - lr * 0.86, ly - lr * 0.86, lr * 1.72, lr * 1.72); else vgLogo(c, lx, ly, lr * 0.8);
    c.textBaseline = "middle"; c.fillStyle = "#ffffff";
    if (ngang) {
      c.textAlign = "left"; const tx = lx + lr * 1.35, tw = fx + fw * 0.96 - tx;
      const cz = vgVua(c, ten, tw, "800", Math.min(24 * s, A * 0.42)); c.fillText(ten, tx, ly - cz * 0.3);
      vgVua(c, slogan, tw, "600", Math.max(6, cz * 0.36)); c.fillStyle = "#b5e07a"; c.fillText(slogan, tx, ly + cz * 0.62);
    } else {
      c.textAlign = "center"; const cz = vgVua(c, ten, fw * 0.86, "800", Math.min(18 * s, A - lr * 2 - 2 * s)); c.fillText(ten, DW / 2, ly + lr + cz * 0.7);
    }
    {
      const d = vgBayGio();
      const hh = String(d.getHours()).padStart(2, "0"), mm = String(d.getMinutes()).padStart(2, "0"), cham = d.getSeconds() % 2 === 0;
      const thu = ["Chủ nhật", "Thứ Hai", "Thứ Ba", "Thứ Tư", "Thứ Năm", "Thứ Sáu", "Thứ Bảy"][d.getDay()] + " " + String(d.getDate()).padStart(2, "0") + "/" + String(d.getMonth() + 1).padStart(2, "0");
      c.fillStyle = "rgba(0,0,0,.3)"; vgRR(c, px + 1.5 * s, py + 2.5 * s, pw, ph, 6 * s); c.fill();
      c.fillStyle = "#0b1412"; vgRR(c, px, py, pw, ph, 6 * s); c.fill();
      c.strokeStyle = "#c9a46a"; c.lineWidth = 1.2 * s; c.stroke();
      const MONO = "ui-monospace, Consolas, Menlo, monospace";
      let cz = Math.round(ph * 0.74), tz = Math.round(ph * 0.32), wGio, wThu;
      for (let k = 0; k < 30; k++) { c.font = "800 " + cz + "px " + MONO; wGio = c.measureText("88:88").width; c.font = "700 " + tz + "px Be Vietnam Pro, system-ui, sans-serif"; wThu = c.measureText(thu).width; if (wGio + 8 * s + wThu <= pw - 14 * s) break; cz *= 0.93; tz *= 0.93; }
      const x0 = DW / 2 - (wGio + 8 * s + wThu) / 2;
      c.save(); c.shadowColor = "rgba(120,255,200,.75)"; c.shadowBlur = 7 * s;
      c.fillStyle = "#8ff5cf"; c.font = "800 " + cz + "px " + MONO; c.textAlign = "left"; c.fillText(hh + (cham ? ":" : " ") + mm, x0, py + ph / 2 + 1 * s);
      c.restore();
      c.fillStyle = "#cfe9df"; c.font = "700 " + tz + "px Be Vietnam Pro, system-ui, sans-serif"; c.textAlign = "left"; c.fillText(thu, x0 + wGio + 8 * s, py + ph / 2 + 1 * s);
    }
    if (B.ben) veTV(B.hop.x + B.hop.w / 2, T * 0.42, Math.min(B.hop.w * 0.5, 130 * s), dem);
    return dem;
  }
  function gheHop(x, y, tren) {
    const k = s * 1.1;
    c.fillStyle = "rgba(0,0,0,.14)"; c.beginPath(); c.ellipse(x, y + 2 * k, 11 * k, 3 * k, 0, 0, 7); c.fill();
    c.fillStyle = "#3a404b"; c.beginPath(); c.ellipse(x, y - 4 * k, 10 * k, 3.6 * k, 0, 0, 7); c.fill();
    c.fillStyle = "#2b2f36"; vgRR(c, x - 9 * k, tren ? y - 20 * k : y - 18 * k, 18 * k, 14 * k, 4 * k); c.fill();
    c.fillStyle = "rgba(255,255,255,.08)"; vgRR(c, x - 7 * k, (tren ? y - 19 * k : y - 17 * k), 14 * k, 3 * k, 2 * k); c.fill();
  }
  const ngoiHop = n => n.hop != null && !n.dich.length && !n.vang;
  function veNgoiHop(n, mat) {
    const g = B.hop.ghe[n.hop], x = g.x, y = g.y, k = s * 1.12, st2 = VG_KIEU[n.i], noiNay = n.noiCon > 0, go = noiNay ? Math.sin(Date.now() / 130) * 0.8 * k : 0;
    c.fillStyle = VG_AO;
    vgRR(c, x - 14 * k, y - 42 * k + go, 6 * k, 15 * k, 3 * k); c.fill(); vgRR(c, x + 8 * k, y - 42 * k - go, 6 * k, 15 * k, 3 * k); c.fill();
    vgRR(c, x - 11 * k, y - 46 * k, 22 * k, 30 * k, 7 * k); c.fill();
    c.fillStyle = "rgba(0,0,0,.08)"; vgRR(c, x + 1 * k, y - 46 * k, 10 * k, 30 * k, 6 * k); c.fill();
    if (mat) { c.fillStyle = "#fff"; c.beginPath(); c.moveTo(x - 4 * k, y - 46 * k); c.lineTo(x, y - 41 * k); c.lineTo(x + 4 * k, y - 46 * k); c.fill(); vgLogo(c, x - 5 * k, y - 36 * k, 2.6 * k); c.fillStyle = st2.da; vgRR(c, x - 13 * k, y - 29 * k, 5 * k, 4 * k, 2 * k); c.fill(); vgRR(c, x + 8 * k, y - 29 * k, 5 * k, 4 * k, 2 * k); c.fill(); }
    else { c.fillStyle = VP_DOI[n.i].mau; c.fillRect(x - 5 * k, y - 46 * k, 10 * k, 2.2 * k); vgLogo(c, x, y - 39.5 * k, 3.6 * k); }
    c.fillStyle = st2.da; c.fillRect(x - 3 * k, y - 50 * k, 6 * k, 5 * k);
    vgDau(c, n.i, x, y - 58 * k, k, mat ? "truoc" : "sau", "");
  }
  function veVung(dem) {
    const h = B.hop, so = B.sofa, bn = h.ban;
    c.fillStyle = "#dfe4e2"; vgRR(c, h.x, h.y, h.w, h.h, 6 * s); c.fill();
    c.strokeStyle = "rgba(255,255,255,.35)"; c.lineWidth = 1; for (let x = h.x + 18 * s; x < h.x + h.w; x += 18 * s) { c.beginPath(); c.moveTo(x, h.y + 2); c.lineTo(x, h.y + h.h - 2); c.stroke(); }
    h.ghe.filter(g => g.tren).forEach(g => gheHop(g.x, g.y, 1));
    ng.forEach(n => { if (ngoiHop(n) && h.ghe[n.hop].tren) veNgoiHop(n, true); });
    c.fillStyle = "rgba(0,0,0,.14)"; c.beginPath(); c.ellipse(bn.cx, bn.cy + bn.th * 0.75, bn.tw * 0.55, 6 * s, 0, 0, 7); c.fill();
    const tg = c.createLinearGradient(0, bn.cy - bn.th / 2, 0, bn.cy + bn.th / 2); tg.addColorStop(0, "#caa074"); tg.addColorStop(1, "#d9b38a");
    c.fillStyle = tg; vgRR(c, bn.cx - bn.tw / 2, bn.cy - bn.th / 2, bn.tw, bn.th, bn.th / 2); c.fill();
    c.fillStyle = "#9c7048"; vgRR(c, bn.cx - bn.tw / 2, bn.cy + bn.th / 2 - 3 * s, bn.tw, 8 * s, 4 * s); c.fill();
    c.fillStyle = "#fff"; c.fillRect(bn.cx - bn.tw * 0.25, bn.cy - 5 * s, 16 * s, 11 * s); c.fillRect(bn.cx + bn.tw * 0.12, bn.cy - 3 * s, 14 * s, 10 * s);
    c.fillStyle = "#1f2937"; vgRR(c, bn.cx - 6 * s, bn.cy - 7 * s, 18 * s, 12 * s, 1.5 * s); c.fill(); c.fillStyle = "#7dd3c0"; c.fillRect(bn.cx - 5 * s, bn.cy - 6 * s, 16 * s, 8 * s);
    c.fillStyle = "#16a34a"; c.beginPath(); c.arc(bn.cx + bn.tw * 0.38, bn.cy - 2 * s, 4 * s, 0, 7); c.fill();
    if (!B.ben) veTV(h.x + h.w / 2, h.y + 22 * s, Math.min(h.w * 0.42, 110 * s), dem);
    [-0.25, 0.25].forEach(f => {
      const lx = bn.cx + f * bn.tw, ly = bn.cy - 30 * s;
      const g = c.createRadialGradient(lx, bn.cy, 0, lx, bn.cy, 40 * s); g.addColorStop(0, dem ? "rgba(255,220,150,.3)" : "rgba(255,245,220,.18)"); g.addColorStop(1, "rgba(255,245,220,0)"); c.fillStyle = g; c.fillRect(lx - 40 * s, bn.cy - 40 * s, 80 * s, 80 * s);
      c.strokeStyle = "#3b4246"; c.lineWidth = 1; c.beginPath(); c.moveTo(lx, h.y); c.lineTo(lx, ly); c.stroke();
      c.fillStyle = "#1f2a27"; c.beginPath(); c.moveTo(lx - 9 * s, ly + 6 * s); c.quadraticCurveTo(lx, ly - 6 * s, lx + 9 * s, ly + 6 * s); c.closePath(); c.fill();
      c.fillStyle = dem ? "#ffe39a" : "#fff3cf"; c.beginPath(); c.ellipse(lx, ly + 6 * s, 7 * s, 2 * s, 0, 0, 7); c.fill();
    });
    c.fillStyle = "rgba(0,0,0,.05)"; vgRR(c, so.x, so.y, so.w, so.h, 6 * s); c.fill();
    const rx = so.x + so.w * 0.1, ry = so.y + so.h * 0.22, rw2 = so.w * 0.8, rh2 = so.h * 0.66;
    c.fillStyle = "#e9e1cf"; vgRR(c, rx, ry, rw2, rh2, 10 * s); c.fill(); c.strokeStyle = "#0f766e"; c.lineWidth = 2 * s; vgRR(c, rx + 6 * s, ry + 6 * s, rw2 - 12 * s, rh2 - 12 * s, 7 * s); c.stroke();
    const sx = so.x + so.w * 0.14, sw = so.w * 0.72, sy = so.y + so.h * 0.2;
    c.fillStyle = "rgba(0,0,0,.15)"; vgRR(c, sx + 3 * s, sy + 4 * s, sw, 40 * s, 10 * s); c.fill();
    c.fillStyle = "#6b7684"; vgRR(c, sx, sy, sw, 22 * s, 9 * s); c.fill();
    c.fillStyle = "#7f8a98"; vgRR(c, sx + 6 * s, sy + 14 * s, sw - 12 * s, 22 * s, 7 * s); c.fill();
    c.fillStyle = "#5c6673"; vgRR(c, sx - 4 * s, sy + 6 * s, 14 * s, 32 * s, 6 * s); c.fill(); vgRR(c, sx + sw - 10 * s, sy + 6 * s, 14 * s, 32 * s, 6 * s); c.fill();
    [["#0f766e", 0.22], ["#8cc63f", 0.5], ["#f2c14e", 0.76]].forEach(([m, f]) => { c.fillStyle = m; vgRR(c, sx + sw * f - 9 * s, sy + 4 * s, 18 * s, 15 * s, 5 * s); c.fill(); });
    const bx = so.x + so.w * 0.5, by = sy + 62 * s;
    c.fillStyle = "rgba(0,0,0,.14)"; c.beginPath(); c.ellipse(bx, by + 9 * s, 30 * s, 6 * s, 0, 0, 7); c.fill();
    c.fillStyle = "#b98a5e"; c.beginPath(); c.ellipse(bx, by, 28 * s, 12 * s, 0, 0, 7); c.fill(); c.fillStyle = "#c99d70"; c.beginPath(); c.ellipse(bx, by - 2 * s, 26 * s, 10 * s, 0, 0, 7); c.fill();
    c.fillStyle = "#fff"; c.fillRect(bx - 16 * s, by - 6 * s, 12 * s, 8 * s); c.fillStyle = "#0f766e"; c.fillRect(bx - 16 * s, by - 6 * s, 12 * s, 2 * s);
    c.fillStyle = "#c06a3a"; vgRR(c, bx + 5 * s, by - 8 * s, 8 * s, 7 * s, 1.5 * s); c.fill(); c.fillStyle = "#34a868"; c.beginPath(); c.ellipse(bx + 9 * s, by - 12 * s, 5 * s, 4 * s, 0, 0, 7); c.fill();
    const lx = so.x + so.w - 16 * s, ly = so.y + so.h * 0.3;
    c.strokeStyle = "#2b2f36"; c.lineWidth = 2 * s; c.beginPath(); c.moveTo(lx, ly); c.lineTo(lx, ly + 52 * s); c.stroke();
    c.fillStyle = "#2b2f36"; c.beginPath(); c.ellipse(lx, ly + 52 * s, 7 * s, 2.5 * s, 0, 0, 7); c.fill();
    c.fillStyle = dem ? "#ffe9a8" : "#f3ead6"; c.beginPath(); c.moveTo(lx - 9 * s, ly + 2 * s); c.lineTo(lx + 9 * s, ly + 2 * s); c.lineTo(lx + 6 * s, ly - 10 * s); c.lineTo(lx - 6 * s, ly - 10 * s); c.closePath(); c.fill();
    if (dem) { const gr = c.createRadialGradient(lx, ly, 0, lx, ly, 60 * s); gr.addColorStop(0, "rgba(255,220,140,.35)"); gr.addColorStop(1, "rgba(255,220,140,0)"); c.fillStyle = gr; c.fillRect(lx - 60 * s, ly - 60 * s, 120 * s, 120 * s); }
    const px = so.x + 14 * s, py = so.y + so.h - 4 * s;
    c.fillStyle = "rgba(0,0,0,.14)"; c.beginPath(); c.ellipse(px, py, 12 * s, 3.5 * s, 0, 0, 7); c.fill();
    c.fillStyle = "#e7e5e4"; vgRR(c, px - 9 * s, py - 18 * s, 18 * s, 18 * s, 3 * s); c.fill();
    [[-8, -40, -0.5], [7, -42, 0.5], [0, -52, 0], [-4, -30, -0.9], [6, -28, 0.9]].forEach(([dx, dy, g]) => { c.fillStyle = g ? "#2f9e5b" : "#3cb371"; c.beginPath(); c.ellipse(px + dx * s, py + dy * s, 6 * s, 14 * s, g, 0, 7); c.fill(); });
  }
  function veHopTruoc() {
    const h = B.hop;
    ng.forEach(n => { if (ngoiHop(n) && !h.ghe[n.hop].tren) veNgoiHop(n, false); });
    h.ghe.filter(g => !g.tren).forEach(g => gheHop(g.x, g.y, 0));
    c.fillStyle = "rgba(200,230,240,.2)"; c.fillRect(h.x, h.y + h.h - 30 * s, h.w, 30 * s);
    c.strokeStyle = "#5f6b67"; c.lineWidth = 2.4 * s; c.beginPath();
    c.moveTo(h.x, h.y); c.lineTo(h.x, h.y + h.h); c.lineTo(h.x + h.w * 0.28, h.y + h.h); c.moveTo(h.x + h.w * 0.45, h.y + h.h); c.lineTo(h.x + h.w, h.y + h.h); c.lineTo(h.x + h.w, h.y); c.stroke();
    c.fillStyle = "rgba(255,255,255,.55)"; c.fillRect(h.x + h.w * 0.5, h.y + h.h - 18 * s, h.w * 0.46, 9 * s);
    c.fillStyle = "#0f766e"; vgVua(c, "PHÒNG HỌP", h.w * 0.42, "800", Math.max(8, 8 * s)); c.textAlign = "center"; c.textBaseline = "middle";
    c.fillText("PHÒNG HỌP", h.x + h.w * 0.73, h.y + h.h - 13.5 * s);
    if (VG.hopDang) { const tx = "● ĐANG HỌP", fz = Math.max(9, 9.5 * s); c.font = "800 " + fz + "px Be Vietnam Pro, system-ui, sans-serif"; const w = c.measureText(tx).width + 14;
      c.fillStyle = (Date.now() % 1400 < 900) ? "#dc2626" : "#b91c1c"; vgRR(c, h.x + 8 * s, h.y + h.h - 22 * s, w, fz + 8, (fz + 8) / 2); c.fill();
      c.fillStyle = "#fff"; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(tx, h.x + 8 * s + 7, h.y + h.h - 22 * s + (fz + 8) / 2 + 0.5); }
    c.fillStyle = "rgba(255,255,255,.18)"; c.beginPath(); c.moveTo(h.x + h.w * 0.05, h.y + h.h - 30 * s); c.lineTo(h.x + h.w * 0.12, h.y + h.h - 30 * s); c.lineTo(h.x + h.w * 0.06, h.y + h.h); c.lineTo(h.x - h.w * 0.01, h.y + h.h); c.fill();
  }
  function veTV(cx, cy, w, dem) {
    const h = w * 0.56, x = cx - w / 2, y = cy - h / 2;
    c.fillStyle = "rgba(0,0,0,.18)"; vgRR(c, x + 2 * s, y + 3 * s, w, h, 3 * s); c.fill();
    c.fillStyle = "#111418"; vgRR(c, x, y, w, h, 3 * s); c.fill();
    const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, "#0f3b35"); g.addColorStop(1, "#0b2723"); c.fillStyle = g; c.fillRect(x + 3 * s, y + 3 * s, w - 6 * s, h - 6 * s);
    const cho = tt.reduce((a, q) => a + q.cho, 0), hs = tt.reduce((a, q) => a + (q.hs || 0), 0);
    const tw = w - 14 * s, t1 = "HÔM NAY " + ngayVN(VGD.homNay).slice(0, 5), t2 = "Việc chờ anh: " + cho, t3 = "Tin nhắn chờ đội: " + vgTn().filter(x => x.tt === "cho").length;
    c.textAlign = "left"; c.textBaseline = "top";
    c.fillStyle = "#b5e07a"; vgVua(c, t1, tw, "800", w * 0.085); c.fillText(t1, x + 7 * s, y + 6 * s);
    c.fillStyle = "#fff"; const z2 = Math.min(vgVua(c, t2, tw * 0.62, "700", w * 0.075), vgVua(c, t3, tw * 0.62, "700", w * 0.075));
    c.font = "700 " + z2 + "px Be Vietnam Pro, system-ui, sans-serif"; c.fillText(t2, x + 7 * s, y + h * 0.38); c.fillText(t3, x + 7 * s, y + h * 0.6);
    for (let i = 0; i < 6; i++) { const bh = h * (0.12 + ((i * 37) % 23) / 100); c.fillStyle = i === 5 ? "#8cc63f" : "rgba(140,198,63,.55)"; c.fillRect(x + w * 0.66 + i * w * 0.05, y + h * 0.84 - bh, w * 0.035, bh); }
    c.fillStyle = "#2b3036"; c.fillRect(cx - 2 * s, y + h, 4 * s, 3 * s);
  }
  const VG_MAU_SP = ["#2563eb", "#0ea5e9", "#db2777", "#16a34a", "#f59e0b", "#7c3aed", "#0f766e", "#dc2626"];
  const vgGia = n => !n ? "" : n >= 1e6 ? (Math.round(n / 1e5) / 10 + "tr").replace(".", ",") : Math.round(n / 1000) + "k";
  function veSanPham(h, x, yDay, sp) {
    const ten = String(h.ten || ""), mau = VG_MAU_SP[[...ten].reduce((a, ch) => a + ch.charCodeAt(0), 0) % VG_MAU_SP.length];
    const can = /can|20 ?l|bình|thùng/i.test(ten + " " + (h.dv || "")), chai = /chai|lọ|5 ?l|1 ?l|500|ml/i.test(ten + " " + (h.dv || ""));
    c.fillStyle = "rgba(0,0,0,.18)"; c.beginPath(); c.ellipse(x, yDay, 11 * sp, 2.5 * sp, 0, 0, 7); c.fill();
    if (can) {
      c.fillStyle = mau; vgRR(c, x - 11 * sp, yDay - 30 * sp, 22 * sp, 30 * sp, 3 * sp); c.fill();
      c.strokeStyle = mau; c.lineWidth = 2.6 * sp; c.beginPath(); c.moveTo(x - 6 * sp, yDay - 30 * sp); c.lineTo(x - 6 * sp, yDay - 36 * sp); c.lineTo(x + 3 * sp, yDay - 36 * sp); c.lineTo(x + 3 * sp, yDay - 30 * sp); c.stroke();
      c.fillStyle = "#e5e7eb"; c.fillRect(x + 5 * sp, yDay - 35 * sp, 4.5 * sp, 5 * sp);
      c.fillStyle = "#fff"; vgRR(c, x - 8.5 * sp, yDay - 23 * sp, 17 * sp, 14 * sp, 1.5 * sp); c.fill();
      vgLogo(c, x, yDay - 17.5 * sp, 4.2 * sp);
      c.fillStyle = "rgba(255,255,255,.25)"; c.fillRect(x - 9.5 * sp, yDay - 28 * sp, 2 * sp, 26 * sp);
    } else if (chai) {
      c.fillStyle = mau; vgRR(c, x - 7 * sp, yDay - 26 * sp, 14 * sp, 26 * sp, 4 * sp); c.fill();
      c.beginPath(); c.moveTo(x - 7 * sp, yDay - 22 * sp); c.quadraticCurveTo(x - 6 * sp, yDay - 31 * sp, x - 2.5 * sp, yDay - 32 * sp); c.lineTo(x + 2.5 * sp, yDay - 32 * sp); c.quadraticCurveTo(x + 6 * sp, yDay - 31 * sp, x + 7 * sp, yDay - 22 * sp); c.fill();
      c.fillStyle = "#f8fafc"; c.fillRect(x - 3 * sp, yDay - 36 * sp, 6 * sp, 5 * sp);
      c.fillStyle = "#fff"; vgRR(c, x - 5.5 * sp, yDay - 19 * sp, 11 * sp, 12 * sp, 1.5 * sp); c.fill();
      vgLogo(c, x, yDay - 13.5 * sp, 3.6 * sp);
      c.fillStyle = "rgba(255,255,255,.28)"; c.fillRect(x - 5.5 * sp, yDay - 24 * sp, 1.6 * sp, 20 * sp);
    } else {
      c.fillStyle = mau; vgRR(c, x - 10 * sp, yDay - 24 * sp, 20 * sp, 24 * sp, 2 * sp); c.fill();
      c.fillStyle = "rgba(0,0,0,.15)"; c.fillRect(x + 4 * sp, yDay - 24 * sp, 6 * sp, 24 * sp);
      c.fillStyle = "#fff"; vgRR(c, x - 7.5 * sp, yDay - 18 * sp, 12 * sp, 11 * sp, 1.5 * sp); c.fill();
      vgLogo(c, x - 1.5 * sp, yDay - 12.5 * sp, 3.6 * sp);
    }
    const g = vgGia(+h.giaBan || 0);
    if (g) {
      c.font = "800 " + Math.max(8, Math.round(8 * sp)) + "px system-ui, sans-serif"; const w = c.measureText(g).width + 7 * sp;
      c.fillStyle = "#fde047"; vgRR(c, x - w / 2, yDay + 3 * sp, w, 11 * sp, 2 * sp); c.fill();
      c.fillStyle = "#1f2937"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(g, x, yDay + 8.8 * sp);
    }
  }
  function veKe(t) {
    const y0 = B.keY, x0 = W * 0.065, x1 = W * 0.935, sp = Math.max(0.9, s * 1.45), hang = VGD.hang.filter(h => h && h.ten);
    c.fillStyle = "rgba(0,0,0,.12)"; c.beginPath(); c.ellipse(W / 2, y0 + 92 * s, (x1 - x0) / 2 + 10 * s, 7 * s, 0, 0, 7); c.fill();
    const tg = c.createLinearGradient(0, y0 + 50 * s, 0, y0 + 92 * s); tg.addColorStop(0, "#f4f5f3"); tg.addColorStop(1, "#dfe3e0");
    c.fillStyle = tg; vgRR(c, x0, y0 + 50 * s, x1 - x0, 42 * s, 4 * s); c.fill();
    c.fillStyle = "#7c3aed"; c.fillRect(x0, y0 + 56 * s, x1 - x0, 12 * s);
    c.fillStyle = "#fff"; c.font = "800 " + Math.max(9, Math.round(10 * s)) + "px Be Vietnam Pro, system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
    { const t = "SẢN PHẨM ĐỘI ĐỀ XUẤT" + (hang.length ? " · " + hang.length + " món" : ""); vgVua(c, t, (x1 - x0) * 0.9, "800", Math.max(9, 10 * s)); c.fillText(t, W / 2, y0 + 62.5 * s); }
    c.fillStyle = "#c8a57a"; c.fillRect(x0, y0 + 50 * s, x1 - x0, 2.5 * s);
    c.fillStyle = "rgba(190,225,235,.25)"; vgRR(c, x0 + 4 * s, y0 - 6 * s, x1 - x0 - 8 * s, 56 * s, 3 * s); c.fill();
    c.strokeStyle = "rgba(150,190,200,.55)"; c.lineWidth = 1.2; c.stroke();
    c.fillStyle = "rgba(255,255,255,.7)"; c.fillRect(x0 + 6 * s, y0 + 35 * s, x1 - x0 - 12 * s, 2.5 * s);
    if (!hang.length) {
      c.fillStyle = "#64748b"; c.font = "600 " + Math.max(10, Math.round(11 * s)) + "px Be Vietnam Pro, system-ui, sans-serif";
      c.fillText("Chưa có sản phẩm — đội tìm xong là tự lên kệ", W / 2, y0 + 24 * s); return;
    }
    const buoc = 40 * sp, so = Math.max(1, Math.floor((x1 - x0 - 30 * s) / buoc)), hien = hang.slice(0, so), bd = W / 2 - (hien.length - 1) * buoc / 2;
    VG.keHop = [];
    hien.forEach((h, i) => {
      const x = bd + i * buoc, yd = y0 + 34 * s; veSanPham(h, x, yd, sp);
      VG.keHop.push({x0: x - buoc / 2, x1: x + buoc / 2, h});
      const het = +h.ton <= 0, it = h.min && +h.ton <= +h.min;
      if (het || it) { c.fillStyle = het ? "#dc2626" : "#f59e0b"; c.beginPath(); c.arc(x + 11 * sp, yd - 33 * sp, 4.2 * sp, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 1.2 * sp; c.stroke(); c.fillStyle = "#fff"; c.font = "900 " + Math.round(6 * sp) + "px system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("!", x + 11 * sp, yd - 32.8 * sp); }
    });
    if (hang.length > so) { c.fillStyle = "#0f766e"; c.font = "800 " + Math.round(10 * s) + "px system-ui, sans-serif"; c.textAlign = "right"; c.fillText("+" + (hang.length - so), x1 - 8 * s, y0 + 6 * s); }
    const sang = (t * 0.25) % 1.6 - 0.3;
    if (sang > 0 && sang < 1) { const gx = x0 + (x1 - x0) * sang, gr = c.createLinearGradient(gx - 30 * s, 0, gx + 30 * s, 0); gr.addColorStop(0, "rgba(255,255,255,0)"); gr.addColorStop(0.5, "rgba(255,255,255,.28)"); gr.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = gr; c.fillRect(gx - 30 * s, y0 - 6 * s, 60 * s, 56 * s); }
  }
  function veDenTran(dem) {
    const diem = [];
    for (let r = 0; r < B.hang; r++) for (let k = 0; k < B.cot; k++) { const b = ban[r * B.cot + k]; diem.push([b.cx, b.cy - 30 * s, 95 * s]); }
    diem.push([B.hop.x + B.hop.w / 2, B.hop.y + B.hop.h / 2, Math.min(B.hop.w, B.hop.h) * 0.7], [B.sofa.x + B.sofa.w / 2, B.sofa.y + B.sofa.h / 2, Math.min(B.sofa.w, B.sofa.h) * 0.7]);
    diem.forEach(([x, y, r]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, dem ? "rgba(255,226,160,.22)" : "rgba(255,250,235,.16)"); g.addColorStop(1, "rgba(255,250,235,0)"); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); });
  }
  function veCayCao(x, y) {
    const k = s * 1.05;
    c.fillStyle = "rgba(0,0,0,.16)"; c.beginPath(); c.ellipse(x, y + 1 * k, 12 * k, 3.5 * k, 0, 0, 7); c.fill();
    c.fillStyle = "#f2f2ef"; vgRR(c, x - 9 * k, y - 22 * k, 18 * k, 22 * k, 3 * k); c.fill(); c.fillStyle = "#d8d8d2"; c.fillRect(x - 9 * k, y - 22 * k, 18 * k, 3 * k);
    c.strokeStyle = "#5b4630"; c.lineWidth = 1.6 * k; c.beginPath(); c.moveTo(x, y - 22 * k); c.lineTo(x, y - 52 * k); c.stroke();
    [[-9, -58, -0.6, "#2f9e5b"], [8, -62, 0.6, "#2f9e5b"], [0, -72, 0, "#3cb371"], [-11, -46, -1.1, "#3cb371"], [10, -44, 1.1, "#2f9e5b"], [-4, -64, -0.3, "#45c27e"], [5, -52, 0.4, "#45c27e"]].forEach(([dx, dy, g, m]) => { c.fillStyle = m; c.beginPath(); c.ellipse(x + dx * k, y + dy * k, 5.5 * k, 13 * k, g, 0, 7); c.fill(); });
  }
  function veLongDen(x, y, r, t, k) {
    const lac = Math.sin(t * 1.3 + k) * 0.06;
    c.save(); c.translate(x, 0); c.rotate(lac);
    c.strokeStyle = "#7a5a1a"; c.lineWidth = 1; c.beginPath(); c.moveTo(0, 8 * s); c.lineTo(0, y - r); c.stroke();
    c.fillStyle = "#b91c1c"; c.beginPath(); c.ellipse(0, y, r * 0.95, r, 0, 0, 7); c.fill();
    c.fillStyle = "#dc2626"; c.beginPath(); c.ellipse(0, y, r * 0.55, r, 0, 0, 7); c.fill();
    c.fillStyle = "#f5c542"; c.fillRect(-r * 0.45, y - r - 2 * s, r * 0.9, 3 * s); c.fillRect(-r * 0.45, y + r - 1 * s, r * 0.9, 3 * s);
    c.strokeStyle = "#f5c542"; c.lineWidth = 1.2; for (let j = -2; j <= 2; j++) { c.beginPath(); c.moveTo(j * 1.6 * s, y + r + 2 * s); c.lineTo(j * 2 * s, y + r + 10 * s); c.stroke(); }
    c.restore();
  }
  function veCanhHoa(x, y, mau, mau2, h) {
    c.fillStyle = "rgba(0,0,0,.15)"; c.beginPath(); c.ellipse(x, y, 16 * s, 4 * s, 0, 0, 7); c.fill();
    c.fillStyle = "#9b2c2c"; vgRR(c, x - 13 * s, y - 20 * s, 26 * s, 20 * s, 4 * s); c.fill(); c.fillStyle = "#f5c542"; c.fillRect(x - 13 * s, y - 16 * s, 26 * s, 2 * s);
    c.strokeStyle = "#5b3a24"; c.lineWidth = 2.2 * s; c.lineCap = "round";
    const canh = [[0, -h], [-14, -h * 0.75], [12, -h * 0.82], [-6, -h * 0.5], [9, -h * 0.45]];
    canh.forEach(([dx, dy]) => { c.beginPath(); c.moveTo(x, y - 20 * s); c.quadraticCurveTo(x + dx * 0.3 * s, y + dy * 0.5 * s, x + dx * s, y + dy * s); c.stroke(); });
    c.lineCap = "butt";
    canh.forEach(([dx, dy], j) => { for (let q = 0; q < 6; q++) { const tt2 = 0.45 + q * 0.11, px = x + dx * s * tt2, py = y - 20 * s + (dy * s + 20 * s) * tt2; c.fillStyle = q % 2 ? mau : mau2; c.beginPath(); c.arc(px + ((q * 7 + j * 3) % 5 - 2) * s, py, 2.6 * s, 0, 7); c.fill(); } });
  }
  function veTet(t) {
    if (!vgMuaTet()) return;
    const T = B.tuong, DW = B.DW, fw = B.cot === 3 ? Math.min(DW * 0.32, 330 * s) : DW * 0.3, fx = DW / 2 - fw / 2;
    for (let k = 0; k < 4; k++) { const x = B.ben ? [0.17, 0.34, 0.66, 0.83][k] * DW : [0.1, 0.33, 0.67, 0.9][k] * W; veLongDen(x, T * 0.32 + (k % 2) * 6 * s, 9 * s, t, k); }
    const cd = (x, chu) => { const w = 13 * s, h = (T - 34 * s) * 0.86; c.fillStyle = "#b91c1c"; vgRR(c, x - w / 2, 12 * s, w, h, 2 * s); c.fill(); c.strokeStyle = "#f5c542"; c.lineWidth = 1; vgRR(c, x - w / 2 + 2, 14 * s, w - 4, h - 4 * s, 1.5 * s); c.stroke();
      c.fillStyle = "#fde68a"; c.textAlign = "center"; c.textBaseline = "middle"; const z = Math.min(8.5 * s, h / (chu.length + 1)); c.font = "800 " + z + "px Be Vietnam Pro, system-ui, sans-serif"; [...chu].forEach((ch, j) => c.fillText(ch, x, 14 * s + (j + 1) * (h - 6 * s) / (chu.length + 1))); };
    cd(fx - 11 * s, "AN KHANG"); cd(fx + fw + 11 * s, "THỊNH VƯỢNG");
    const bw = Math.min(fw * 0.9, 210 * s), bx = DW / 2 - bw / 2;
    c.fillStyle = "#b91c1c"; c.beginPath(); c.moveTo(bx, 9 * s); c.lineTo(bx + bw, 9 * s); c.lineTo(bx + bw - 6 * s, 15 * s); c.lineTo(bx + bw, 21 * s); c.lineTo(bx, 21 * s); c.lineTo(bx + 6 * s, 15 * s); c.closePath(); c.fill();
    c.fillStyle = "#fde68a"; vgVua(c, "CHÚC MỪNG NĂM MỚI", bw - 20 * s, "800", 9 * s); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("CHÚC MỪNG NĂM MỚI", DW / 2, 15.5 * s);
  }
  function veBangRon(chu, mau, mauChu) {
    const DW = B.DW, fw = B.cot === 3 ? Math.min(DW * 0.32, 330 * s) : DW * 0.3, bw = Math.min(fw * 0.96, 240 * s), bx = DW / 2 - bw / 2;
    c.fillStyle = mau; c.beginPath(); c.moveTo(bx, 9 * s); c.lineTo(bx + bw, 9 * s); c.lineTo(bx + bw - 6 * s, 15 * s); c.lineTo(bx + bw, 21 * s); c.lineTo(bx, 21 * s); c.lineTo(bx + 6 * s, 15 * s); c.closePath(); c.fill();
    c.fillStyle = mauChu || "#fff7d6"; vgVua(c, chu, bw - 18 * s, "800", 8.5 * s); c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(chu, DW / 2, 15.5 * s);
  }
  function veSao(x, y, r, mau) { c.fillStyle = mau; c.beginPath(); for (let q = 0; q < 10; q++) { const g = -Math.PI / 2 + q * Math.PI / 5, rr = q % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(g) * rr, y + Math.sin(g) * rr); } c.closePath(); c.fill(); }
  function veLe(t) {
    const le = vgDipLe(); if (!le) return;
    const T = B.tuong;
    if (le.k === "co") {
      c.strokeStyle = "#7a5a1a"; c.lineWidth = 1; c.beginPath(); c.moveTo(0, 10 * s); c.quadraticCurveTo(W / 2, 22 * s, W, 10 * s); c.stroke();
      for (let x = 14 * s, q = 0; x < W - 10 * s; x += 26 * s, q++) { const u = x / W, y = 10 * s + 12 * s * 4 * u * (1 - u) * 0.98; c.fillStyle = "#da251d"; c.fillRect(x - 7 * s, y, 14 * s, 10 * s); veSao(x, y + 5 * s, 3.2 * s, "#ffde00"); }
    }
    if (le.k === "tt") for (let k = 0; k < 4; k++) { const x = (B.ben ? [0.17, 0.34, 0.66, 0.83][k] * B.DW : [0.1, 0.33, 0.67, 0.9][k] * W), lac = Math.sin(t * 1.4 + k) * 3 * s, y = T * 0.34 + (k % 2) * 6 * s;
      c.strokeStyle = "#7a5a1a"; c.lineWidth = 1; c.beginPath(); c.moveTo(x, 8 * s); c.lineTo(x + lac, y - 10 * s); c.stroke(); veSao(x + lac, y, 11 * s, k % 2 ? "#facc15" : "#ef4444"); veSao(x + lac, y, 5 * s, "#fff7d6"); }
    veBangRon(le.bang, le.mau);
  }
  function veLeSan(t) {
    const le = vgDipLe(); if (!le) return;
    if (le.k === "gs") {
      const x = B.ben ? B.sofa.x + B.sofa.w * 0.12 : W * 0.5, y = B.ben ? B.sofa.y + B.sofa.h * 0.2 : B.hop.y - 6 * s;
      c.fillStyle = "rgba(0,0,0,.15)"; c.beginPath(); c.ellipse(x, y, 16 * s, 4 * s, 0, 0, 7); c.fill();
      c.fillStyle = "#7c2d12"; c.fillRect(x - 3 * s, y - 10 * s, 6 * s, 10 * s);
      [[0, 26], [-3, 18], [-6, 10]].forEach(([dy, w], q) => { c.fillStyle = q % 2 ? "#15803d" : "#166534"; c.beginPath(); c.moveTo(x - w * s, y - 10 * s - q * 13 * s); c.lineTo(x + w * s, y - 10 * s - q * 13 * s); c.lineTo(x, y - 30 * s - q * 13 * s); c.closePath(); c.fill(); });
      for (let q = 0; q < 10; q++) { c.fillStyle = ["#f87171", "#facc15", "#60a5fa", "#f472b6"][(q + Math.floor(t * 2)) % 4]; c.beginPath(); c.arc(x + ((q * 7) % 13 - 6) * 2 * s, y - 14 * s - (q * 5 % 34) * s, 1.8 * s, 0, 7); c.fill(); }
      veSao(x, y - 66 * s, 6 * s, "#facc15");
    }
    if (le.k === "tt") { const bn = B.hop.ban; c.fillStyle = "#b45309"; vgRR(c, bn.cx + bn.tw * 0.18, bn.cy - 9 * s, 16 * s, 11 * s, 2 * s); c.fill(); c.fillStyle = "#facc15"; c.beginPath(); c.arc(bn.cx + bn.tw * 0.18 + 8 * s, bn.cy - 3.5 * s, 3.5 * s, 0, 7); c.fill(); }
  }
  function veHoaBan(i) {
    const le = vgDipLe(); if (!le || le.k !== "hoa") return;
    const b = ban[i], x = b.cx - 44 * s, y = b.top + 8 * s;
    c.fillStyle = "rgba(190,230,240,.85)"; vgRR(c, x - 4 * s, y - 8 * s, 8 * s, 10 * s, 2 * s); c.fill();
    c.strokeStyle = "#15803d"; c.lineWidth = 1.2 * s; [[-4, -20], [0, -24], [4, -19]].forEach(([dx, dy]) => { c.beginPath(); c.moveTo(x, y - 6 * s); c.lineTo(x + dx * s, y + dy * s); c.stroke(); });
    [[-4, -20], [0, -24], [4, -19]].forEach(([dx, dy], q) => { c.fillStyle = q === 1 ? "#e11d48" : "#f43f5e"; c.beginPath(); c.arc(x + dx * s, y + dy * s, 3.2 * s, 0, 7); c.fill(); c.fillStyle = "rgba(255,255,255,.35)"; c.beginPath(); c.arc(x + dx * s - 0.8 * s, y + dy * s - 0.8 * s, 1.2 * s, 0, 7); c.fill(); });
  }
  function veChipTroi() {
    const tr = vgLayTroi(); if (!tr) return;
    const k = vgKieuTroi(tr.ma), ct = VG_TROI_CHU[k] || ["☁", ""], chu = ct[0] + " " + tr.nd + "°C · " + ct[1] + " · Bắc Ninh";
    c.font = "700 " + Math.max(10, Math.round(10 * s)) + "px Be Vietnam Pro, system-ui, sans-serif"; const w = c.measureText(chu).width + 16, x0 = B.diem[0].x + 14 * s;
    c.fillStyle = "rgba(255,255,255,.92)"; vgRR(c, x0, B.tuong - 30 * s, w, 20 * s, 10 * s); c.fill(); c.strokeStyle = "rgba(0,0,0,.1)"; c.lineWidth = 1; c.stroke();
    c.fillStyle = "#1f2937"; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(chu, x0 + 8, B.tuong - 20 * s);
  }
  function veTetSan() {
    if (!vgMuaTet()) return;
    veCanhHoa(B.DW * 0.03 + 52 * s, B.tuong + 10 * s, "#facc15", "#fde047", 64);
    veCanhHoa((B.ben ? B.DW : W) * 0.94 - 70 * s, B.tuong + 10 * s, "#f472b6", "#fbcfe8", 60);
  }
  function veNgoaiGio() {
    if (ng.some(n => !n.vang)) return;
    const l = vgCoMat(0).ly, chu = l === "cn" ? "Chủ nhật · văn phòng nghỉ" : l === "trua" ? "Nghỉ trưa · 11:30 – 13:00" : "Ngoài giờ làm · 7:00 – 17:30";
    c.font = "700 " + Math.max(11, 12 * s) + "px Be Vietnam Pro, system-ui, sans-serif"; const w = c.measureText(chu).width + 26, x = 12, y = B.tuong + 10 * s;
    c.fillStyle = "rgba(15,30,28,.78)"; vgRR(c, x, y, w, 26, 13); c.fill();
    c.fillStyle = "#fde68a"; c.beginPath(); c.arc(x + 13, y + 13, 4, 0, 7); c.fill();
    c.fillStyle = "#fff"; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(chu, x + 22, y + 13.5);
  }
  function veNang() {
    const cu = VG.cua; if (!cu || cu.dem) return;
    const y0 = B.tuong, y1 = Math.min(H, B.tuong + 190 * s), lech = (cu.chieu ? 70 : 40) * s;
    cu.xs.forEach(wx => {
      const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, cu.chieu ? "rgba(255,200,120,.22)" : "rgba(255,248,215,.26)"); g.addColorStop(1, "rgba(255,248,215,0)");
      c.fillStyle = g; c.beginPath(); c.moveTo(wx, y0); c.lineTo(wx + cu.rw, y0); c.lineTo(wx + cu.rw + lech, y1); c.lineTo(wx + lech * 0.6, y1); c.closePath(); c.fill();
    });
  }
  function veDoVat(dem) {
    const fy = B.tuong + 6 * s, wx = B.diem[0].x - 14 * s;
    c.fillStyle = "rgba(0,0,0,.12)"; c.beginPath(); c.ellipse(wx + 11 * s, fy + 2 * s, 14 * s, 3 * s, 0, 0, 7); c.fill();
    c.fillStyle = "#f4f7f8"; vgRR(c, wx, fy - 46 * s, 22 * s, 46 * s, 3 * s); c.fill(); c.strokeStyle = "#c7d0d4"; c.lineWidth = 1; c.stroke();
    c.fillStyle = "rgba(110,190,240,.8)"; vgRR(c, wx + 3 * s, fy - 72 * s, 16 * s, 26 * s, 6 * s); c.fill();
    c.fillStyle = "#e5484d"; c.fillRect(wx + 5 * s, fy - 36 * s, 3 * s, 3 * s); c.fillStyle = "#2f6fdb"; c.fillRect(wx + 14 * s, fy - 36 * s, 3 * s, 3 * s);
    const px = B.diem[1].x - 10 * s;
    c.fillStyle = "rgba(0,0,0,.12)"; c.beginPath(); c.ellipse(px + 22 * s, fy + 2 * s, 28 * s, 3.5 * s, 0, 0, 7); c.fill();
    c.fillStyle = "#b98a5e"; vgRR(c, px, fy - 30 * s, 46 * s, 30 * s, 2 * s); c.fill(); c.fillStyle = "#a47650"; c.fillRect(px + 22 * s, fy - 27 * s, 1.5 * s, 24 * s);
    c.fillStyle = "#5c6670"; vgRR(c, px + 4 * s, fy - 50 * s, 38 * s, 20 * s, 3 * s); c.fill(); c.fillStyle = "#fff"; c.fillRect(px + 10 * s, fy - 56 * s, 26 * s, 7 * s); c.fillStyle = "#8ef0c8"; c.fillRect(px + 33 * s, fy - 45 * s, 4 * s, 2 * s);
    [[W * 0.025, H - 6 * s], [W * 0.975, H - 6 * s]].forEach(([x, y]) => {
      c.fillStyle = "rgba(0,0,0,.14)"; c.beginPath(); c.ellipse(x, y, 13 * s, 3.5 * s, 0, 0, 7); c.fill();
      c.fillStyle = "#c06a3a"; vgRR(c, x - 10 * s, y - 20 * s, 20 * s, 20 * s, 3 * s); c.fill();
      [[-9, -42, -0.5], [8, -44, 0.5], [0, -54, 0], [-4, -32, -0.9], [6, -30, 0.9]].forEach(([dx, dy, g]) => { c.fillStyle = g ? "#2f9e5b" : "#3cb371"; c.beginPath(); c.ellipse(x + dx * s, y + dy * s, 6 * s, 15 * s, g, 0, 7); c.fill(); });
    });
    if (dem) { c.fillStyle = "rgba(20,30,60,.16)"; c.fillRect(0, 0, W, H); }
  }
  function veBan(i, t, dem) {
    const b = ban[i], st = tt[i], cx = b.cx, y = b.top, a = VP_DOI[i];
    c.fillStyle = "rgba(0,0,0,.13)"; c.beginPath(); c.ellipse(cx, y + 92 * s, 80 * s, 8 * s, 0, 0, 7); c.fill();
    c.fillStyle = "#4b5457"; c.fillRect(cx - 71 * s, y + 58 * s, 3.5 * s, 32 * s); c.fillRect(cx + 67.5 * s, y + 58 * s, 3.5 * s, 32 * s); c.fillRect(cx - 71 * s, y + 86 * s, 12 * s, 2.5 * s); c.fillRect(cx + 59 * s, y + 86 * s, 12 * s, 2.5 * s);
    c.fillStyle = "#245a4f"; vgRR(c, cx - 74 * s, y - 18 * s, 148 * s, 20 * s, 3 * s); c.fill();
    c.fillStyle = "#2f6f62"; vgRR(c, cx - 72 * s, y - 16 * s, 144 * s, 16 * s, 2 * s); c.fill();
    c.fillStyle = "rgba(255,255,255,.07)"; for (let k = 0; k < 9; k++) c.fillRect(cx - 70 * s + k * 16 * s, y - 15 * s, 1, 14 * s);
    const mt = c.createLinearGradient(0, y, 0, y + 48 * s); mt.addColorStop(0, "#f1f2f0"); mt.addColorStop(1, "#fbfbfa");
    c.fillStyle = mt; vgRR(c, cx - 75 * s, y, 150 * s, 48 * s, 3 * s); c.fill();
    c.strokeStyle = "rgba(0,0,0,.08)"; c.lineWidth = 1; c.stroke();
    c.fillStyle = "#dfe3e1"; vgRR(c, cx - 75 * s, y + 46 * s, 150 * s, 14 * s, 2 * s); c.fill();
    c.fillStyle = "#c8a57a"; c.fillRect(cx - 75 * s, y + 46 * s, 150 * s, 2.2 * s);
    c.fillStyle = "#0f766e"; c.fillRect(cx - 75 * s, y + 57 * s, 150 * s, 1.6 * s);
    c.fillStyle = "#2a2f37"; c.fillRect(cx - 3 * s, y + 4 * s, 6 * s, 16 * s); c.beginPath(); c.ellipse(cx, y + 20 * s, 13 * s, 3.2 * s, 0, 0, 7); c.fill();
    c.fillStyle = "#1c2128"; vgRR(c, cx - 31 * s, y - 36 * s, 62 * s, 42 * s, 4 * s); c.fill();
    const sx = cx - 28 * s, sy = y - 33 * s, sw2 = 56 * s, sh = 34 * s, vang = ng[i].vang;
    if (vang) { c.fillStyle = "#151a20"; c.fillRect(sx, sy, sw2, sh); c.fillStyle = "rgba(255,255,255,.06)"; c.beginPath(); c.moveTo(sx, sy); c.lineTo(sx + sw2 * 0.45, sy); c.lineTo(sx + sw2 * 0.2, sy + sh); c.lineTo(sx, sy + sh); c.fill(); }
    else if (st.lam) {
      const mg = c.createLinearGradient(0, sy, 0, sy + sh); mg.addColorStop(0, "#f7fbff"); mg.addColorStop(1, "#e3eef8"); c.fillStyle = mg; c.fillRect(sx, sy, sw2, sh);
      c.fillStyle = a.mau; c.fillRect(sx, sy, sw2, 5 * s);
      const cuon = (t * 6 + i * 9) % 12;
      for (let l = 0; l < 5; l++) { const ly = sy + 8 * s + ((l * 6 * s + cuon * s) % (24 * s)); c.fillStyle = l % 2 ? "#c9d6e3" : "#9fb4c9"; c.fillRect(sx + 4 * s, ly, (20 + ((l * 13 + i * 7) % 26)) * s, 2.2 * s); }
      c.fillStyle = a.mau; c.globalAlpha = 0.35; c.fillRect(sx + 38 * s, sy + 10 * s, 13 * s, 18 * s); c.globalAlpha = 1;
      if (dem) { c.fillStyle = "rgba(150,220,255,.12)"; c.beginPath(); c.ellipse(cx, y + 30 * s, 60 * s, 30 * s, 0, 0, 7); c.fill(); }
    } else { c.fillStyle = "#26314a"; c.fillRect(sx, sy, sw2, sh); c.fillStyle = "rgba(255,255,255,.5)"; c.beginPath(); c.arc(sx + sw2 / 2 + Math.sin(t * 0.8 + i) * 18 * s, sy + sh / 2 + Math.cos(t * 0.6 + i) * 9 * s, 1.6 * s, 0, 7); c.fill(); }
    c.fillStyle = "#eceff2"; vgRR(c, cx - 22 * s, y + 27 * s, 44 * s, 10 * s, 2 * s); c.fill(); c.fillStyle = "#c5ccd3"; for (let r = 0; r < 3; r++) c.fillRect(cx - 19 * s, y + 29 * s + r * 2.6 * s, 38 * s, 1 * s);
    c.fillStyle = "#e8ecef"; c.beginPath(); c.ellipse(cx + 31 * s, y + 32 * s, 3.6 * s, 5 * s, 0, 0, 7); c.fill();
    c.fillStyle = "#fff"; vgRR(c, cx - 64 * s, y + 18 * s, 24 * s, 17 * s, 1 * s); c.fill(); c.fillStyle = "#f4f6f8"; vgRR(c, cx - 62 * s, y + 15 * s, 24 * s, 17 * s, 1 * s); c.fill(); c.fillStyle = "#c9d1d9"; c.fillRect(cx - 58 * s, y + 20 * s, 15 * s, 1.2 * s); c.fillRect(cx - 58 * s, y + 24 * s, 12 * s, 1.2 * s);
    c.fillStyle = a.mau; vgRR(c, cx - 60 * s, y + 2 * s, 9 * s, 11 * s, 2 * s); c.fill(); c.strokeStyle = a.mau; c.lineWidth = 1.4 * s; c.beginPath(); c.arc(cx - 50 * s, y + 7 * s, 3 * s, -1.4, 1.4); c.stroke();
    if (st.lam) { c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 1 * s; for (let k = 0; k < 2; k++) { c.beginPath(); const hx = cx - 57.5 * s + k * 4 * s; c.moveTo(hx, y); c.quadraticCurveTo(hx + Math.sin(t * 3 + k) * 2.5 * s, y - 5 * s, hx, y - 10 * s); c.stroke(); } }
    c.fillStyle = "#c06a3a"; vgRR(c, cx + 50 * s, y + 4 * s, 12 * s, 10 * s, 2 * s); c.fill();
    [[-3, -6, -0.5], [3, -7, 0.5], [0, -10, 0]].forEach(([dx, dy, g]) => { c.fillStyle = "#34a868"; c.beginPath(); c.ellipse(cx + 56 * s + dx * s, y + 4 * s + dy * s, 3 * s, 7 * s, g, 0, 7); c.fill(); });
    for (let h = 0; h < Math.min(3, st.hs || 0); h++) vgHoSo(c, cx + 34 * s - h * 1.5 * s, y + 30 * s - h * 3.2 * s, 20 * s, 14 * s, s);
    if ((st.hs || 0) > 3) { c.fillStyle = "#b45309"; c.font = "700 " + Math.round(8 * s) + "px system-ui, sans-serif"; c.textAlign = "left"; c.fillText("+" + (st.hs - 3), cx + 56 * s, y + 36 * s); }
    if (st.tn) {
      const ix = cx - 31 * s, iy = y - 40 * s;
      c.fillStyle = "#2563eb"; vgRR(c, ix - 9 * s, iy - 7 * s, 18 * s, 13 * s, 4 * s); c.fill();
      c.beginPath(); c.moveTo(ix - 3 * s, iy + 6 * s); c.lineTo(ix - 6 * s, iy + 10 * s); c.lineTo(ix + 1 * s, iy + 6 * s); c.fill();
      c.fillStyle = "#fff"; [-4, 0, 4].forEach(dx => { c.beginPath(); c.arc(ix + dx * s, iy - 0.5 * s, 1.3 * s, 0, 7); c.fill(); });
    }
    if (st.cho) {
      c.fillStyle = "#e5484d"; c.beginPath(); c.arc(cx + 31 * s, y - 36 * s, 8.5 * s, 0, 7); c.fill(); c.strokeStyle = "#fff"; c.lineWidth = 1.6 * s; c.stroke();
      c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.font = "800 " + Math.round(9.5 * s) + "px system-ui, sans-serif"; c.fillText(String(st.cho), cx + 31 * s, y - 35.6 * s);
    }
  }
  function veGhe(i, n, t) {
    const k = s * 1.45;
    const b = ban[i], x = b.cx, y = b.cy, st = tt[i], ngoi = n.ngoi && !n.dich.length && !n.vang;
    c.fillStyle = "rgba(0,0,0,.15)"; c.beginPath(); c.ellipse(x, y + 1 * k, 16 * k, 4 * k, 0, 0, 7); c.fill();
    c.strokeStyle = "#2b2f36"; c.lineWidth = 2.4 * k; [-1, -0.35, 0.35, 1].forEach(q => { c.beginPath(); c.moveTo(x, y - 6 * k); c.lineTo(x + q * 13 * k, y); c.stroke(); });
    c.fillStyle = "#2b2f36"; c.fillRect(x - 1.6 * k, y - 14 * k, 3.2 * k, 9 * k);
    c.fillStyle = "#3a404b"; c.beginPath(); c.ellipse(x, y - 15 * k, 14 * k, 4.5 * k, 0, 0, 7); c.fill();
    if (ngoi) {
      const ngu = !st.lam, go = !ngu ? Math.sin(t * 14 + i) * 0.7 * k : 0, st2 = VG_KIEU[i];
      c.fillStyle = VG_AO;
      vgRR(c, x - 14 * k, y - 42 * k + go, 6 * k, 15 * k, 3 * k); c.fill(); vgRR(c, x + 8 * k, y - 42 * k - go, 6 * k, 15 * k, 3 * k); c.fill();
      vgRR(c, x - 11 * k, y - 46 * k, 22 * k, 30 * k, 7 * k); c.fill();
      c.fillStyle = "rgba(0,0,0,.08)"; vgRR(c, x + 1 * k, y - 46 * k, 10 * k, 30 * k, 6 * k); c.fill();
      c.fillStyle = VP_DOI[i].mau; c.fillRect(x - 5 * k, y - 46 * k, 10 * k, 2.2 * k);
      vgLogo(c, x, y - 39.5 * k, 3.6 * k);
      c.fillStyle = st2.da; c.fillRect(x - 3 * k, y - 50 * k, 6 * k, 5 * k);
      vgDau(c, i, x + (ngu ? 2 * k : 0), y - 58 * k + (ngu ? 6 * k : 0), k, "sau", ngu ? "ngu" : "");
      if (ngu) { c.fillStyle = "#5b6b8c"; c.font = "700 " + Math.round(10 * k) + "px system-ui, sans-serif"; c.textAlign = "left"; const z = (t * 0.8 + i * 0.3) % 1; c.globalAlpha = 1 - z; c.fillText("z", x + 12 * k + z * 8 * k, y - 70 * k - z * 16 * k); c.fillText("Z", x + 18 * k + z * 6 * k, y - 80 * k - z * 14 * k); c.globalAlpha = 1; }
    }
    c.fillStyle = "#30353f"; vgRR(c, x - 13 * k, y - 37 * k, 26 * k, 22 * k, 6 * k); c.fill();
    c.fillStyle = "rgba(255,255,255,.1)"; vgRR(c, x - 11 * k, y - 35 * k, 22 * k, 5 * k, 3 * k); c.fill();
    const a = VP_DOI[i], chu = a.ten + " · " + a.vai, fz = Math.max(10, Math.round(10.5 * s));
    vgVua(c, chu, B.DW / B.cot - 24, "700", fz); const lw = c.measureText(chu).width + 14;
    c.fillStyle = vpNv === a.k ? a.mau : "rgba(255,255,255,.92)"; vgRR(c, x - lw / 2, y + 6 * s, lw, fz + 7, (fz + 7) / 2); c.fill();
    c.strokeStyle = a.mau; c.lineWidth = 1.2; c.stroke();
    c.fillStyle = vpNv === a.k ? "#fff" : a.mau; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(chu, x, y + 6 * s + (fz + 7) / 2 + 0.5);
  }
  function veBong(n) {
    if (n.noiCon <= 0 || !n.noi || n.vang) return;
    const fz = Math.max(11, Math.round(11 * s));
    c.font = "600 " + fz + "px Be Vietnam Pro, system-ui, sans-serif";
    const toiDa = ngoiHop(n) ? 64 : 38, tx0 = n.noi.length > toiDa ? n.noi.slice(0, toiDa - 1) + "…" : n.noi;
    let tx = tx0; while (c.measureText(tx).width + 16 > W - 8 && tx.length > 8) tx = tx.slice(0, -2) + "…";
    const w = c.measureText(tx).width + 16, h = fz + 12;
    const ngoi = n.ngoi && !n.dich.length, dau = ngoiHop(n) ? n.y - 74 * s * 1.12 : n.y - (ngoi ? 80 : 88) * s * 1.45;
    const x = Math.max(4, Math.min(W - w - 4, n.x - w / 2)), y = Math.max(4, dau - h - 6);
    c.globalAlpha = Math.min(1, n.noiCon * 3);
    c.fillStyle = "rgba(0,0,0,.12)"; vgRR(c, x + 1, y + 2, w, h, 9); c.fill();
    c.fillStyle = "#fff"; vgRR(c, x, y, w, h, 9); c.fill(); c.strokeStyle = VP_DOI[n.i].mau; c.lineWidth = 1.4; c.stroke();
    c.beginPath(); c.moveTo(n.x - 5, y + h - 0.5); c.lineTo(n.x + 5, y + h - 0.5); c.lineTo(n.x, y + h + 6); c.closePath(); c.fillStyle = "#fff"; c.fill();
    c.fillStyle = "#1d2b28"; c.textAlign = "left"; c.textBaseline = "middle"; c.fillText(tx, x + 8, y + h / 2 + 0.5);
    c.globalAlpha = 1;
  }
  function veMeo(t) {
    const x = meo.x, y = meo.y, k = s * 1.1, h = meo.huong, ngu = meo.ngu > 0, di = !!meo.dich, chan = di ? Math.sin(meo.pha) * 2 * k : 0;
    const cam = "#e8a24a", soc = "#b8691f", bung = "#fbe3c0";
    c.fillStyle = "rgba(0,0,0,.16)"; c.beginPath(); c.ellipse(x, y + 1 * k, 12 * k, 3 * k, 0, 0, 7); c.fill();
    if (ngu) {
      c.fillStyle = cam; c.beginPath(); c.ellipse(x, y - 5 * k, 11 * k, 6.5 * k, 0, 0, 7); c.fill();
      c.strokeStyle = cam; c.lineWidth = 3.2 * k; c.lineCap = "round"; c.beginPath(); c.arc(x, y - 4 * k, 10 * k, 0.2, 1.9); c.stroke(); c.lineCap = "butt";
      c.fillStyle = soc; [-5, 0, 5].forEach(dx => { c.fillRect(x + dx * k - 1 * k, y - 11 * k, 2 * k, 4 * k); });
      c.fillStyle = cam; c.beginPath(); c.arc(x - 8 * k * h, y - 6 * k, 5.2 * k, 0, 7); c.fill();
      c.beginPath(); c.moveTo(x - 11.5 * k * h, y - 9 * k); c.lineTo(x - 12.5 * k * h, y - 14 * k); c.lineTo(x - 8.5 * k * h, y - 10.5 * k); c.fill();
      c.beginPath(); c.moveTo(x - 6 * k * h, y - 10 * k); c.lineTo(x - 4.5 * k * h, y - 14.5 * k); c.lineTo(x - 3.5 * k * h, y - 9 * k); c.fill();
      c.strokeStyle = "#5a3a1a"; c.lineWidth = 0.9 * k; [-1, 1].forEach(b => { c.beginPath(); c.arc(x - 8 * k * h + b * 2 * k, y - 6 * k, 1.2 * k, 0.1 * Math.PI, 0.9 * Math.PI); c.stroke(); });
      const z = (t * 0.6) % 1; c.globalAlpha = 1 - z; c.fillStyle = "#5b6b8c"; c.font = "700 " + Math.round(8 * k) + "px system-ui, sans-serif"; c.textAlign = "left"; c.fillText("z", x + 6 * k + z * 6 * k, y - 14 * k - z * 12 * k); c.globalAlpha = 1;
      return;
    }
    c.strokeStyle = cam; c.lineWidth = 2.6 * k; c.lineCap = "round"; c.beginPath(); c.moveTo(x - 9 * k * h, y - 8 * k); c.quadraticCurveTo(x - 16 * k * h, y - 12 * k + Math.sin(t * 3) * 2 * k, x - 14 * k * h, y - 20 * k + Math.sin(t * 3) * 3 * k); c.stroke(); c.lineCap = "butt";
    c.fillStyle = soc; [[-6, chan], [-2, -chan], [4, -chan], [8, chan]].forEach(([dx, dc]) => { vgRR(c, x + dx * k * h - 1.4 * k, y - 5 * k + Math.max(0, dc) * 0.3, 2.8 * k, 5.5 * k, 1.2 * k); c.fill(); });
    c.fillStyle = cam; c.beginPath(); c.ellipse(x, y - 8 * k, 10.5 * k, 5.2 * k, 0, 0, 7); c.fill();
    c.fillStyle = bung; c.beginPath(); c.ellipse(x + 1 * k * h, y - 6 * k, 6 * k, 2.4 * k, 0, 0, 7); c.fill();
    c.fillStyle = soc; [-4, 0, 4].forEach(dx => { c.fillRect(x + dx * k - 0.9 * k, y - 13 * k, 1.8 * k, 4 * k); });
    const hx = x + 10 * k * h, hy = y - 13 * k;
    c.fillStyle = cam; c.beginPath(); c.arc(hx, hy, 5.6 * k, 0, 7); c.fill();
    c.beginPath(); c.moveTo(hx - 5 * k, hy - 2 * k); c.lineTo(hx - 4.5 * k, hy - 8.5 * k); c.lineTo(hx - 0.5 * k, hy - 4.5 * k); c.fill();
    c.beginPath(); c.moveTo(hx + 5 * k, hy - 2 * k); c.lineTo(hx + 4.5 * k, hy - 8.5 * k); c.lineTo(hx + 0.5 * k, hy - 4.5 * k); c.fill();
    c.fillStyle = "#f4a6a6"; c.beginPath(); c.moveTo(hx - 4 * k, hy - 3 * k); c.lineTo(hx - 3.8 * k, hy - 6.5 * k); c.lineTo(hx - 1.6 * k, hy - 4.2 * k); c.fill(); c.beginPath(); c.moveTo(hx + 4 * k, hy - 3 * k); c.lineTo(hx + 3.8 * k, hy - 6.5 * k); c.lineTo(hx + 1.6 * k, hy - 4.2 * k); c.fill();
    c.fillStyle = bung; c.beginPath(); c.ellipse(hx + 1 * k * h, hy + 2 * k, 3.2 * k, 2.2 * k, 0, 0, 7); c.fill();
    const nham = (t % 3.7) < 0.15;
    [-1, 1].forEach(b => { const ex = hx + b * 2.2 * k + 0.8 * k * h, ey = hy - 0.6 * k; if (nham) { c.strokeStyle = "#3a2410"; c.lineWidth = 0.8 * k; c.beginPath(); c.moveTo(ex - 1 * k, ey); c.lineTo(ex + 1 * k, ey); c.stroke(); } else { c.fillStyle = "#2f5d1e"; c.beginPath(); c.ellipse(ex, ey, 1.1 * k, 1.4 * k, 0, 0, 7); c.fill(); c.fillStyle = "#111"; c.fillRect(ex - 0.3 * k, ey - 1 * k, 0.6 * k, 2 * k); } });
    c.fillStyle = "#e57373"; c.beginPath(); c.arc(hx + 1 * k * h, hy + 1.4 * k, 0.8 * k, 0, 7); c.fill();
    c.strokeStyle = "rgba(255,255,255,.8)"; c.lineWidth = 0.5 * k; [-1, 1].forEach(b => { c.beginPath(); c.moveTo(hx + b * 2.5 * k, hy + 2 * k); c.lineTo(hx + b * 7.5 * k, hy + 1 * k); c.stroke(); });
    if (meo.noiCon > 0 && meo.noi) { c.font = "700 " + Math.max(10, Math.round(10 * s)) + "px Be Vietnam Pro, system-ui, sans-serif"; const w = c.measureText(meo.noi).width + 12; c.globalAlpha = Math.min(1, meo.noiCon * 3); c.fillStyle = "#fff7ed"; vgRR(c, hx - w / 2, hy - 30 * k, w, 15 * k, 7 * k); c.fill(); c.strokeStyle = "#e8a24a"; c.lineWidth = 1.2; c.stroke(); c.fillStyle = "#9a3412"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(meo.noi, hx, hy - 22.5 * k); c.globalAlpha = 1; }
  }
  function veMung() {
    hoa.forEach(p => { c.save(); c.translate(p.x, p.y); c.rotate(p.g); c.globalAlpha = Math.min(1, p.con); c.fillStyle = p.m; c.fillRect(-p.w / 2, -p.w * 0.3, p.w, p.w * 0.6); c.restore(); });
    const d = mung.dang; if (!d) return;
    const m = d.m, chu = (m.loai === "chot" ? "🎉 CÓ " + m.don + " ĐƠN MỚI" : "💰 HOA HỒNG VỀ · " + vgTien(m.tien)) + (m.khach ? " · " + m.khach : "");
    const a = Math.min(1, d.con * 1.5, (7 - d.con) * 3), fz = Math.max(13, Math.round(15 * s));
    vgVua(c, chu, W - 40, "800", fz); const w = Math.min(W - 20, c.measureText(chu).width + 34), x = W / 2 - w / 2, y = B.tuong + 18 * s;
    c.globalAlpha = a; c.fillStyle = "rgba(0,0,0,.2)"; vgRR(c, x + 2, y + 3, w, fz + 18, (fz + 18) / 2); c.fill();
    const gr = c.createLinearGradient(x, 0, x + w, 0); gr.addColorStop(0, m.loai === "chot" ? "#0f766e" : "#b45309"); gr.addColorStop(1, m.loai === "chot" ? "#16a34a" : "#eab308");
    c.fillStyle = gr; vgRR(c, x, y, w, fz + 18, (fz + 18) / 2); c.fill(); c.strokeStyle = "#fff7d6"; c.lineWidth = 2; c.stroke();
    c.fillStyle = "#fff"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(chu, W / 2, y + (fz + 18) / 2 + 1); c.globalAlpha = 1;
  }
  const lan = ++VG.lan;
  let truoc = performance.now();
  function khung(bay) {
    if (!cv.isConnected || lan !== VG.lan) return;
    const dt = Math.min(0.1, (bay - truoc) / 1000), t = bay / 1000; truoc = bay;
    capNhat(dt);
    if (VG_AM.bat && !document.hidden) { const go = ng.filter(n => !n.vang && n.ngoi && !n.dich.length && tt[n.i].lam).length; if (go && lap() < dt * go * 1.4) amGo(); }
    c.clearRect(0, 0, W, H);
    c.drawImage(san, 0, 0, W, H);
    const dem = veTuong(t);
    veTet(t);
    veLe(t);
    veNang();
    veDenTran(dem);
    veVung(dem);
    veDoVat(dem);
    veChipTroi();
    veTetSan();
    veLeSan(t);
    const lop = [];
    ban.forEach((b, i) => lop.push({y: b.top + 62.1 * s, f: () => veHoaBan(i)}));
    lop.push({y: meo.y, f: () => veMeo(t)});
    ban.forEach((b, i) => { lop.push({y: b.top + 62 * s, f: () => veBan(i, t, dem)}); lop.push({y: b.cy, f: () => veGhe(i, ng[i], t)}); });
    lop.push({y: B.hop.y + B.hop.h, f: veHopTruoc});
    for (let r = 0; r < B.hang; r++) for (let k = 1; k < B.cot; k++) { const x = B.DW * k / B.cot - 30 * s, y = ban[r * B.cot].top + 44 * s; lop.push({y, f: () => veCayCao(x, y)}); }
    ng.forEach(n => { if (!n.vang && !(n.ngoi && !n.dich.length) && !ngoiHop(n)) lop.push({y: n.y + 0.1, f: () => vgNguoi(c, n.i, n.x, n.y - (n.nhay > 0 ? Math.abs(Math.sin(n.nhay * 7)) * 9 * s : 0), s * 1.45, n.huong, n.dich.length ? n.pha : null, "", n.giao && n.giao.pha === "di")}); });
    lop.sort((p, q) => p.y - q.y).forEach(o => o.f());
    veKe(t);
    c.drawImage(toi, 0, 0, W, H);
    ng.forEach(veBong);
    veMung();
    veNgoaiGio();
    requestAnimationFrame(khung);
  }
  cv.onclick = e => {
    const bx = cv.getBoundingClientRect(), x = (e.clientX - bx.left) * W / bx.width, y = (e.clientY - bx.top) * H / bx.height;
    if (y > B.keY - 8 * s) { const sp0 = (VG.keHop || []).find(o => x >= o.x0 && x <= o.x1 && y < B.keY + 52 * s); if (sp0) vpSanPham(sp0.h); else vpKeHang(); return; }
    if (Math.hypot(meo.x - x, meo.y - 10 * s - y) < 24 * s) {
      const thuc = meo.ngu > 0; meo.ngu = 0; meo.dich = null; meo.cho = 3; meo.noi = thuc ? "Meo… (ngáp)" : "Meo!"; meo.noiCon = 2.5;
      if (VG_AM.bat) try { amMeo(); } catch (e2) {}
      if (typeof bao === "function") bao("🐱 Mướp mách: " + VG_MEO_MEO[Math.floor(Math.random() * VG_MEO_MEO.length)]);
      return;
    }
    let tot = -1, kc = 1e9;
    ng.forEach(n => { const d = Math.hypot(n.x - x, n.y - 50 * s - y); if (d < kc) { kc = d; tot = n.i; } });
    ban.forEach((b, i) => { const d = Math.hypot(b.cx - x, b.top + 20 * s - y); if (d < kc) { kc = d; tot = i; } });
    if (tot >= 0 && kc < 70 * s) vpHoSo(VP_DOI[tot].k);
  };
  requestAnimationFrame(khung);
}
