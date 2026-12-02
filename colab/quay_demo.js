/* Quay video live mẫu (chỉ để anh xem thử): màn hình live của app + lớp mô phỏng giao diện người xem (bình luận, tim, số người xem). */
window.quayDemo = async function () {
  const W = 720, H = 1280, cv = document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d');
  const SP = 'o7bk9htgb5c', KEYS = [SP + '__gt', 'chung__gia', 'chung__ship'];
  const CH = window.DEMO || {}, ext = CH.ext || 'mp4';
  for (const k of KEYS) { const b = await (await fetch('demo/' + k + '.' + ext + '?t=' + Date.now())).blob(); MCC.set(k, new Blob([b], { type: 'video/' + ext })); }
  mcIdle(); mcVe();
  if (!DS.find(d => d.id === SP)) {   // máy mới (Colab): tự tạo sản phẩm máy hút bụi có ảnh thật
    const p = duAnMoi();
    Object.assign(p, { id: SP, ten: 'Máy hút bụi cầm tay không dây mini', gia: '493.050', giaGoc: '', diem: ['Không dây, cầm một tay', 'Hút được vụn nhỏ trong khe bàn phím, ghế ô tô', 'Sạc USB, cất gọn trong ngăn kéo'] });
    for (const [i, u] of (CH.anh || []).entries()) { try { const b = await (await fetch(u)).blob(); const f = await nenAnh(new File([b], 'sp' + i + '.jpg', { type: b.type })); p.media.push({ id: uid(), loai: 'anh', blob: f, ten: f.name }); } catch (e) {} }
    try { await DB.luu(p); } catch (e) {} DS.unshift(p);
  }
  sangBuoc('live');
  LVC.ds = [SP, ...LVC.ds.filter(i => i !== SP)]; LVC.so = {}; LVC.tuDoc = false; LVC.tuXoay = false; LVC.nhac = 'nhe'; LVC.am = 10; LVC.mc = 'nu'; LVC.mau = 'do';
  lvGui({ mau: 'do', mc: 'nu', kenh: 'Shop Gia Dụng Xinh', chay: '🔥 Bấm giỏ hàng góc trái để đặt · Freeship đơn từ 99k · Thả tim ủng hộ shop nha ❤' });
  // âm thanh: tiếng MC + nhạc nền → luồng ghi
  const ctx = ac(), dest = ctx.createMediaStreamDestination();
  if (!MCP.el) MCP.el = Object.assign(document.createElement('video'), { playsInline: true });
  if (!MCP.src) { MCP.src = ctx.createMediaElementSource(MCP.el); MCP.src.connect(ctx.destination); }
  MCP.src.connect(dest);
  // lớp mô phỏng người xem
  const BL = [], TIM = []; let xem = 1186;
  const bl = (ten, nd, mau) => BL.push({ ten, nd, mau: mau || '#ffd84d', t: performance.now() });
  const veLop = now => {
    const u = W / 100;
    xem += Math.random() < 0.08 ? Math.round(Math.random() * 6) : 0;
    x.save(); x.textBaseline = 'middle';
    x.font = `700 ${3.1 * u}px ${FONT}`; const tx = '👁 ' + xem.toLocaleString('vi-VN'), tw = x.measureText(tx).width + 4 * u;
    x.fillStyle = 'rgba(0,0,0,.35)'; rr(x, W - 5 * u - tw, H * 0.05 + 5.5 * u, tw, 6 * u, 3 * u); x.fill(); x.fillStyle = '#fff'; x.textAlign = 'left'; x.fillText(tx, W - 3 * u - tw, H * 0.05 + 8.6 * u);
    // bình luận (góc dưới trái, như app xem live)
    const ds = BL.slice(-4), y0 = H * 0.69;
    ds.forEach((b, i) => {
      const a = Math.min(1, (now - b.t) / 300); x.globalAlpha = a * (0.55 + 0.45 * (i + 1) / ds.length);
      x.font = `800 ${3.1 * u}px ${FONT}`; const tn = b.ten + '  ', wn = x.measureText(tn).width;
      x.font = `600 ${3.1 * u}px ${FONT}`; const wd = Math.min(W * 0.52, x.measureText(b.nd).width);
      const y = y0 + i * 6.2 * u + (1 - a) * 3 * u;
      x.fillStyle = 'rgba(0,0,0,.38)'; rr(x, 3 * u, y - 2.9 * u, wn + wd + 4 * u, 5.8 * u, 2.9 * u); x.fill();
      x.font = `800 ${3.1 * u}px ${FONT}`; x.fillStyle = b.mau; x.fillText(tn, 5 * u, y);
      x.font = `600 ${3.1 * u}px ${FONT}`; x.fillStyle = '#fff'; x.fillText(b.nd, 5 * u + wn, y, W * 0.52);
    });
    x.globalAlpha = 1;
    // tim bay
    if (Math.random() < 0.18) TIM.push({ t: now, x: W - 9 * u + (Math.random() - 0.5) * 4 * u, c: ['❤️', '💖', '💗', '🧡', '💜'][Math.floor(Math.random() * 5)], l: Math.random() * 6.28 });
    for (let i = TIM.length - 1; i >= 0; i--) { const h = TIM[i], d = (now - h.t) / 2600; if (d > 1) { TIM.splice(i, 1); continue; }
      x.globalAlpha = 1 - d; x.font = `${4.6 * u * (0.8 + d * 0.4)}px ${FONT}`; x.textAlign = 'center'; x.fillText(h.c, h.x + Math.sin(d * 6 + h.l) * 2.5 * u, H * 0.58 - d * H * 0.3); }
    x.globalAlpha = 1;
    x.font = `600 ${2.3 * u}px ${FONT}`; x.fillStyle = 'rgba(255,255,255,.55)'; x.textAlign = 'center'; x.fillText('Bản mô phỏng — Xưởng Video Affiliate', W / 2, H * 0.105 - 2.5 * u);
    x.restore();
  };
  // ghi hình
  let chay = true;
  const ve = () => { const now = Date.now(); lvVe(x, W, H, now); veLop(performance.now()); };
  const hen = setInterval(() => { if (chay) ve(); }, 33);
  ve();
  const st = cv.captureStream(30); dest.stream.getAudioTracks().forEach(t => st.addTrack(t));
  const mime = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm'].find(m => MediaRecorder.isTypeSupported(m));
  const rec = new MediaRecorder(st, { mimeType: mime, videoBitsPerSecond: 4e6 }), phan = [];
  rec.ondataavailable = e => e.data.size && phan.push(e.data);
  const ngu = ms => new Promise(r => setTimeout(r, ms));
  const choClip = () => new Promise(r => { const t0 = Date.now(); const i = setInterval(() => { if (!LS.mcClip || Date.now() - t0 > 40000) { clearInterval(i); r(); } }, 150); });
  await lvBat(); if (LV.gain) LV.gain.connect(dest); LVG.ghim = null; lvVeGhim();
  await ngu(1800);   // cho ảnh và clip nạp xong rồi mới ghi
  rec.start(500);
  // kịch bản 40 giây
  await ngu(600); bl('Ngọc', 'chào shop 👋'); await ngu(900);
  lvNoi(lvKichBan(LS.sp, 1), () => {});
  await ngu(4500); bl('Hà', 'máy này hút được lông mèo không shop', '#7dd3fc');
  await ngu(5000); bl('Tuấn', 'đặt 1 cái rồi nha 🛒', '#86efac');
  await ngu(4000); bl('Mai', 'nhìn xịn ghê 😍', '#f9a8d4');
  await choClip(); await ngu(900);
  bl('Lan', 'giá bao nhiêu vậy shop?', '#fdba74'); await ngu(1200);
  lvTraLoi('Lan', 'giá bao nhiêu vậy shop', '');
  await ngu(2500); bl('Phương', 'có freeship không ạ', '#c4b5fd');
  await choClip(); await ngu(800);
  bl('Minh', 'ship về Hà Nội mấy ngày shop', '#7dd3fc'); await ngu(1200);
  lvTraLoi('Minh', 'ship về hà nội mấy ngày', '');
  await ngu(2000); bl('Thảo', 'vừa đặt xong ❤️', '#86efac');
  await choClip(); await ngu(2500);
  rec.stop(); await new Promise(r => rec.onstop = r); chay = false; clearInterval(hen);
  await lvBat();
  try { MCP.src.disconnect(dest); } catch (e) {}
  const blob = new Blob(phan, { type: mime.split(';')[0] });
  const b64 = await new Promise(r => { const f = new FileReader(); f.onload = () => r(String(f.result).split(',')[1]); f.readAsDataURL(blob); });
  if (CH.tra) return { mime, b64, kb: Math.round(blob.size / 1024), giay: phan.length / 2 };
  await fetch('http://127.0.0.1:8811/', { method: 'POST', body: JSON.stringify({ thu: 'demo', files: { ['live_mau.' + (mime.includes('mp4') ? 'mp4' : 'webm') + '.b64']: b64 } }) });
  return { mime, kb: Math.round(blob.size / 1024), giay: phan.length / 2 };
};
