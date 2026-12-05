/* ---------- VĂN PHÒNG AI EDIT DỌN DẸP (05/12/2026) — đội AI chạy trên PC20, dùng chung máy chủ Văn phòng Affiliate, nhóm 'dd' ---------- */
const VP_URL = '__VP_URL__';
const VP_KHOA_CONG = 'dd068c866078907c9d8d';   // khoá chỉ mở Văn phòng Dọn Dẹp (máy chủ giới hạn lệnh) → anh không phải nhập mã
const VPN = {
  bk: { ten: 'Hoa', vai: 'Biên kịch tập mới', bt: '✍️', mau: '#ff6b8a' },
  lich: { ten: 'Nam', vai: 'Lịch đăng & nhắc quay', bt: '📅', mau: '#ffd84d' },
  pt: { ten: 'Vy', vai: 'Phân tích kênh & video', bt: '📊', mau: '#a78bfa' }
};
const VP_TAB = { tin: '📰 Bản tin', kb: '✍️ Ý tưởng tập', lich: '📅 Lịch', so: '📈 Kênh & video', tn: '💬 Nhắn đội' };
const VP = { k: '', ds: [], luc: '', luot: '', loi: '', dang: false, tab: 'tin', nvTn: 'bk', mo: false, hen: 0 };
let BUOC = '';
try { VP.k = nho.lay('xva-vp') || VP_KHOA_CONG; const c = JSON.parse(nho.lay('ddv-vp-ds') || 'null'); if (c && c.ds) Object.assign(VP, { ds: c.ds, luc: c.luc || '', luot: c.luot || '' }); const t = nho.lay('ddv-vp-tab'); if (VP_TAB[t]) VP.tab = t; } catch (e) {}
const vpNgay = d => (d || new Date()).toLocaleDateString('sv-SE', { timeZone: 'Asia/Ho_Chi_Minh' });
const vpGio = tg => { const s = String(tg || ''); if (!s) return ''; return s.slice(11, 16) + (s.slice(0, 10) === vpNgay() ? ' hôm nay' : ' · ' + s.slice(8, 10) + '/' + s.slice(5, 7)); };
const vpNd = x => x && typeof x.nd === 'object' && x.nd ? x.nd : {};
const vpMoi = (a, b) => String(b.tg || '').localeCompare(String(a.tg || ''));
const soTien = n => Number(n || 0).toLocaleString('vi-VN');
const vpLink = s => esc(String(s || '')).replace(/https?:\/\/[^\s<]+/g, u => `<a href="${u}" target="_blank" rel="noopener noreferrer">${u.length > 48 ? u.slice(0, 46) + '…' : u}</a>`);
function vpMd(s) {
  const out = []; let ul = false;
  String(s || '').split('\n').forEach(l => { const t = l.trim(), li = /^[-•*]\s+/.test(t);
    if (!li && ul) { out.push('</ul>'); ul = false; } if (!t) return;
    if (/^#{2,3}\s/.test(t)) return out.push(`<h4>${vpLink(t.replace(/^#+\s*/, ''))}</h4>`);
    if (li) { if (!ul) { out.push('<ul>'); ul = true; } return out.push(`<li>${vpLink(t.replace(/^[-•*]\s+/, ''))}</li>`); }
    out.push(`<p>${vpLink(t)}</p>`); });
  if (ul) out.push('</ul>');
  return out.join('').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
}
async function vpGet() { const r = await fetch(`${VP_URL}?k=${encodeURIComponent(VP.k)}&n=dd&ngay=40`); const j = await r.json(); if (j.loi) throw new Error(j.loi); return j; }
async function vpPost(b) { const r = await fetch(VP_URL, { method: 'POST', body: JSON.stringify({ ...b, k: VP.k, n: 'dd' }) }); const j = await r.json(); if (j.loi) throw new Error(j.loi); return j; }
async function vpTai(im) {
  if (!VP.k || VP.dang) return; VP.dang = true; if (!im) vpVe();
  try { const j = await vpGet(); Object.assign(VP, { ds: j.ds || [], luc: j.luc || '', luot: j.luot || '', loi: '' }); try { nho.dat('ddv-vp-ds', JSON.stringify({ ds: VP.ds, luc: VP.luc, luot: VP.luot })); } catch (e) {} }
  catch (e) { if (e.message === 'khoa' && VP.k !== VP_KHOA_CONG) { VP.k = VP_KHOA_CONG; VP.dang = false; return vpTai(im); } VP.loi = e.message === 'khoa' ? 'Chưa kết nối được văn phòng' : 'Chưa tải được (mạng?)'; }
  VP.dang = false; vpVe(); vpHuy();
}
async function vpSua(id, ph, bao1) { const x = VP.ds.find(z => z.id === id); if (x) Object.assign(x, ph); vpVe(); try { await vpPost({ a: 'sua', id, ...ph }); if (bao1) bao(bao1, 2500); } catch (e) { bao('Chưa lưu được — thử lại sau', 3000); } }
const vpCho = () => VP.ds.filter(x => x.tt === 'cho' && (x.loai === 'kb' || x.loai === 'viec' || (x.loai === 'lich' && (vpNd(x).ngay || '') <= vpNgay())));
function vpHuy() { const n = vpCho().length + VP.ds.filter(x => x.loai === 'tn' && x.tt === 'xong' && !(VP.daXem || {})[x.id]).length, b = $('#vp-mo'); if (b) b.dataset.so = n > 0 ? (n > 9 ? '9+' : String(n)) : ''; }

/* trạng thái app gửi cho đội (series, tập, dịp, hook đã dùng) — tối đa 30 phút / lần */
async function vpGuiTT(ep) {
  if (!VP.k) return; const moc = +nho.lay('ddv-vp-tt') || 0; if (!ep && Date.now() - moc < 30 * 60000) return;
  try {
    const nd = { luc: new Date().toISOString(), series: CFG.series || '', tap: +CFG.tap || 1, tenTap: tieuDe(), boGoiY: CFG.boGoiY || '', kenh: CFG.kenh || '',
      keHoach: KH ? { chuDe: KH.chuDe, dip: KH.dip, dang: KH.bat ? 'đang quay' : 'chưa bắt đầu', ten: dienTap(KH.ten[KH.chonTen] || ''), hook: dienTap(KH.hook[KH.chonHook] || '') } : null,
      hookDaDung: (CFG.daDung || []).slice(-40), cauHookCuaAnh: hookRieng().slice(-20), dipSapToi: dipSapToi(), conTet: conTet(),
      cacSeries: Object.values(SR.ds || {}).map(c => ({ series: c.series || '', tap: +c.tap || 1, chuDe: c.chuDe || '', boGoiY: c.boGoiY || '', kenh: c.kenh || '' })) };
    await vpPost({ a: 'ttapp', nd }); nho.dat('ddv-vp-tt', String(Date.now()));
  } catch (e) {}
}

/* ---------- vẽ trang ---------- */
const vpTen = k => VPN[k] ? `${VPN[k].bt} ${VPN[k].ten}` : (k === 'anh' ? 'Anh' : k);
function vpVe() {
  const o = $('#vp-nd'); if (!o) return; vpHuy();
  requestAnimationFrame(() => { const th = document.querySelector('.vp-thanh'); if (th) $('#vp-trang').style.setProperty('--vp-dau', Math.round(th.getBoundingClientRect().height) + 'px'); });
  if (!VP.k) { o.innerHTML = `<div class="vp-ketnoi"><b>🔑 Kết nối văn phòng</b><p>Mở link Văn phòng AI (có <code>#vp=…</code>) một lần trên máy này là app nhớ. Hoặc dán link / khoá vào đây:</p><div class="hang"><input type="text" id="vp-khoa" placeholder="Dán link hoặc khoá"><button class="nut chinh" id="vp-khoa-ok">Kết nối</button></div><small>Khoá giữ kín như mật khẩu. Máy đã mở Văn phòng Affiliate thì tự kết nối luôn.</small></div>`; return; }
  $('#vp-tt').textContent = VP.loi ? '⚠ ' + VP.loi : VP.dang ? 'Đang tải…' : (VP.luot ? 'Đội làm lượt gần nhất lúc ' + vpGio(VP.luot) : 'Đội chưa làm lượt nào — bấm ⚡ Gọi đội');
  $$('#vp-tabs [data-vp-tab]').forEach(b => { b.classList.toggle('on', b.dataset.vpTab === VP.tab); const n = vpSoTab(b.dataset.vpTab); b.querySelector('i').textContent = n ? n : ''; });
  o.innerHTML = ({ tin: vpTin, kb: vpKb, lich: vpLich, so: vpSo, tn: vpTnVe })[VP.tab]();
}
function vpSoTab(t) { return t === 'kb' ? VP.ds.filter(x => x.loai === 'kb' && x.tt === 'cho').length : t === 'lich' ? VP.ds.filter(x => x.loai === 'lich' && x.tt === 'cho' && (vpNd(x).ngay || '') <= vpNgay()).length : t === 'tin' ? VP.ds.filter(x => x.loai === 'viec' && x.tt === 'cho').length : t === 'tn' ? VP.ds.filter(x => x.loai === 'tn' && x.tt === 'xong' && !(VP.daXem || {})[x.id]).length : 0; }
const vpRong = (ic, t) => `<div class="vp-rong"><i>${ic}</i><p>${t}</p></div>`;
function vpTin() {
  const bt = VP.ds.filter(x => x.loai === 'bao').sort(vpMoi)[0], viec = VP.ds.filter(x => x.loai === 'viec' && x.tt === 'cho').sort(vpMoi);
  const kbMoi = VP.ds.filter(x => x.loai === 'kb' && x.tt === 'cho').length, lichHn = VP.ds.filter(x => x.loai === 'lich' && x.tt === 'cho' && vpNd(x).ngay === vpNgay());
  let h = `<div class="vp-kpi"><button data-vp-tab="kb"><b>${kbMoi}</b><small>ý tưởng tập chờ anh</small></button><button data-vp-tab="lich"><b>${lichHn.length}</b><small>việc lịch hôm nay</small></button><button data-vp-tab="so"><b>${VP.ds.filter(x => x.loai === 'so').length}</b><small>video đã nhập số</small></button></div>`;
  h += bt ? `<div class="vp-the vp-ban-tin"><div class="vp-dau"><b>📰 Bản tin của ${vpTen(bt.nv)}</b><small>${vpGio(bt.tg)}</small></div><div class="vp-md">${vpMd(typeof bt.nd === 'string' ? bt.nd : vpNd(bt).nd || bt.tieu)}</div></div>` : vpRong('📰', 'Chưa có bản tin. Mỗi sáng 7h30 Vy gửi bản tin: hôm nay nên quay gì, dịp sắp tới, việc cần làm. Bấm ⚡ Gọi đội để làm ngay.');
  if (viec.length) h += `<h4 class="vp-h">✅ Việc cho anh</h4>` + viec.map(x => `<div class="vp-the vp-viec"><div class="vp-dau"><b>${esc(x.tieu)}</b><small>${vpTen(x.nv)} · ${vpGio(x.tg)}</small></div>${vpNd(x).nd || (typeof x.nd === 'string' ? x.nd : '') ? `<div class="vp-md">${vpMd(vpNd(x).nd || x.nd)}</div>` : ''}<div class="hang"><button class="nut nho chinh" data-vp-xong="${x.id}">✓ Xong</button><button class="nut nho" data-vp-bo="${x.id}">Bỏ qua</button></div></div>`).join('');
  return h;
}
const CD_IC = { lietsy: '⭐', nghiatrang: '🌼', baolu: '🌊', dondep: '🧹', khoinghiep: '💼', nauvo: '🍳' };
function vpKb() {
  const ds = VP.ds.filter(x => x.loai === 'kb' && x.tt !== 'cu').sort((a, b) => (a.tt === 'cho' ? 0 : 1) - (b.tt === 'cho' ? 0 : 1) || vpMoi(a, b));
  if (!ds.length) return vpRong('✍️', 'Hoa chưa soạn ý tưởng tập nào. Mỗi sáng Hoa soạn tập tiếp theo cho từng series theo dịp sắp tới — bấm “Dùng làm kế hoạch quay” là có ngay 6 cảnh, câu hook, câu nói.');
  return ds.map(x => { const n = vpNd(x), cd = KE_HOACH[n.chuDe] || {};
    return `<div class="vp-the vp-kb${x.tt !== 'cho' ? ' xong' : ''}" id="vpkb-${x.id}"><div class="vp-dau"><b>${CD_IC[n.chuDe] || '🎬'} ${esc(dienTap(n.ten || x.tieu))}</b><small>${esc(cd.ten || '')}${n.kenh ? ' · 📺 ' + esc(kenhDep(n.kenh)) : ''}${n.dip && DIP[n.dip] ? ' · ' + DIP[n.dip].ten : ''} · ${vpGio(x.tg)}${x.tt === 'xong' ? ' · ✓ đã dùng' : x.tt === 'bo' ? ' · đã bỏ' : ''}</small></div>
      ${n.vi ? `<p class="vp-vi">💡 ${esc(n.vi)}</p>` : ''}
      <div class="vp-hook">${(n.hook || []).map((t, i) => `<span class="chip${i ? '' : ' on'}">${esc(dienSo(dienTap(t), n.dip))}</span>`).join('')}</div>
      <details><summary>🎬 6 cảnh quay & câu nói</summary><ol class="vp-canh">${(n.canh || []).map(c => `<li><b>${esc(c.ten || '')}</b> ${esc(c.huong || '')}<br><i>🎙 “${esc(c.loi || '')}”</i>${c.chu ? `<br><small>Chữ trên video: ${esc(c.chu)}</small>` : ''}</li>`).join('')}</ol>${n.manKet ? `<p><small>Màn kết: ${esc(n.manKet)}</small></p>` : ''}</details>
      ${x.gy ? `<p class="vp-gy">💬 ${esc(x.gy)}</p>` : ''}
      <div class="hang">${x.tt === 'cho' ? `<button class="nut nho chinh" data-vp-dung="${x.id}">🎬 Dùng làm kế hoạch quay</button><button class="nut nho" data-vp-sua="${x.id}">✏️ Yêu cầu sửa</button><button class="nut nho" data-vp-bo="${x.id}">Bỏ</button>` : `<button class="nut nho" data-vp-dung="${x.id}">🎬 Mở lại kế hoạch</button>`}</div></div>`; }).join('');
}
function vpLich() {
  const hn = vpNgay(), ds = VP.ds.filter(x => x.loai === 'lich' && x.tt !== 'cu').sort((a, b) => String(vpNd(a).ngay + (vpNd(a).gio || '')).localeCompare(String(vpNd(b).ngay + (vpNd(b).gio || ''))));
  if (!ds.length) return vpRong('📅', 'Nam chưa xếp lịch. Lịch gồm ngày quay, ngày đăng, giờ đăng đẹp và nhắc chuẩn bị theo dịp sắp tới.');
  return `<div class="vp-lich">${ds.map(x => { const n = vpNd(x), qua = (n.ngay || '') < hn, hom = n.ngay === hn;
    return `<div class="vp-lich-dong${hom ? ' hom' : ''}${qua ? ' qua' : ''}${x.tt === 'xong' ? ' xong' : ''}"><div class="vp-ngay"><b>${String(n.ngay || '').slice(8, 10)}/${String(n.ngay || '').slice(5, 7)}</b><small>${hom ? 'Hôm nay' : esc(n.thu || '')}${n.gio ? ' · ' + esc(n.gio) : ''}</small></div><div class="vp-lich-nd"><b>${esc(n.viec || x.tieu)}</b>${n.kenh ? `<span class="vp-kenh">📺 ${esc(kenhDep(n.kenh))}</span>` : ''}${n.ghiChu ? `<small>${esc(n.ghiChu)}</small>` : ''}</div>${x.tt === 'cho' ? `<button class="nut nho" data-vp-xong="${x.id}">✓</button>` : '<span class="vp-ok">✓</span>'}</div>`; }).join('')}</div>`;
}
function vpSo() {
  const pt = VP.ds.filter(x => x.loai === 'pt').sort(vpMoi)[0], so = VP.ds.filter(x => x.loai === 'so').sort((a, b) => String(vpNd(b).ngay).localeCompare(String(vpNd(a).ngay))), kenh = (CFG.kenh || '').replace(/^@/, '');
  let h = `<div class="vp-the"><div class="vp-dau"><b>📈 Nhập số liệu 1 video</b><small>Vy chỉ phân tích số anh nhập — không bịa</small></div>
    <div class="vp-form"><label>Ngày đăng<input type="date" id="vs-ngay" value="${vpNgay()}"></label><label>Tên tập / video<input type="text" id="vs-ten" value="${esc(tieuDe() || '')}" placeholder="VD: Đón Tết cùng các anh — Tập 1"></label>
    <label>Câu hook đã dùng<input type="text" id="vs-hook" value="${esc(hookChu() || '')}"></label>
    <label>Lượt xem<input type="number" id="vs-view" min="0" inputmode="numeric"></label><label>Thích<input type="number" id="vs-like" min="0" inputmode="numeric"></label><label>Bình luận<input type="number" id="vs-bl" min="0" inputmode="numeric"></label><label>Chia sẻ<input type="number" id="vs-share" min="0" inputmode="numeric"></label><label>Follow mới<input type="number" id="vs-fl" min="0" inputmode="numeric"></label><label>Xem hết (%)<input type="number" id="vs-het" min="0" max="100" inputmode="numeric"></label>
    <label class="rong">Link video (không bắt buộc)<input type="text" id="vs-link" placeholder="https://www.tiktok.com/@…/video/…"></label></div>
    <button class="nut chinh" id="vs-luu">💾 Lưu số liệu</button></div>`;
  h += pt ? `<div class="vp-the vp-pt"><div class="vp-dau"><b>📊 Vy nhận xét kênh & video</b><small>${vpGio(pt.tg)}</small></div><div class="vp-md">${vpMd(vpNd(pt).nhanXet)}</div>${(vpNd(pt).deXuat || []).length ? `<h4>Nên làm tiếp</h4><ul>${vpNd(pt).deXuat.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}</div>` : vpRong('📊', 'Nhập số liệu vài video là Vy nhận xét: hook nào giữ người xem, giờ đăng nào tốt, nên làm tiếp kiểu gì.');
  h += `<div class="vp-the"><div class="vp-dau"><b>🎵 Kênh TikTok</b></div><p>${kenh ? `Kênh: <a href="https://www.tiktok.com/@${encodeURIComponent(kenh)}" target="_blank" rel="noopener">@${esc(kenh)}</a>` : 'Chưa có tên kênh — gõ ở bước 3 → Tên tập, series & màn kết → Tên kênh.'}</p><small>Vy đọc trang kênh công khai khi được (TikTok hay chặn máy đọc tự động). Số chính xác nhất là số anh nhập ở trên — xem trong TikTok: Hồ sơ → video → Phân tích.</small></div>`;
  if (so.length) h += `<h4 class="vp-h">Đã nhập ${so.length} video</h4><div class="vp-bang"><table><tr><th>Ngày</th><th>Video</th><th>Xem</th><th>Thích</th><th>Follow</th></tr>${so.slice(0, 30).map(x => { const n = vpNd(x); return `<tr><td>${String(n.ngay || '').slice(8, 10)}/${String(n.ngay || '').slice(5, 7)}</td><td>${esc(n.ten || x.tieu)}</td><td>${soTien(n.view)}</td><td>${soTien(n.like)}</td><td>${soTien(n.follow)}</td></tr>`; }).join('')}</table></div>`;
  return h;
}
function vpTnVe() {
  const nv = VP.nvTn, ds = VP.ds.filter(x => x.loai === 'tn' && x.nv === nv).sort((a, b) => String(a.tg).localeCompare(String(b.tg)));
  VP.daXem = VP.daXem || {}; ds.forEach(x => { if (x.tt === 'xong') VP.daXem[x.id] = 1; }); try { nho.dat('ddv-vp-xem', JSON.stringify(VP.daXem)); } catch (e) {}
  setTimeout(vpHuy, 0);
  return `<div class="vp-nguoi">${Object.entries(VPN).map(([k, n]) => `<button class="the-chon${k === nv ? ' on' : ''}" data-vp-nv="${k}"><i>${n.bt}</i><span><b>${n.ten}</b><small>${n.vai}</small></span></button>`).join('')}</div>
    <div class="vp-chat">${ds.length ? ds.map(x => `<div class="vp-tin anh"><p>${esc(vpNd(x).hoi || '')}</p><small>${vpGio(x.tg)}</small></div>${vpNd(x).tl ? `<div class="vp-tin ai"><b>${VPN[nv].bt} ${VPN[nv].ten}</b><p>${vpLink(vpNd(x).tl)}</p></div>` : '<div class="vp-tin cho">⏳ Đang chờ trả lời — lượt sau (hoặc bấm ⚡ Gọi đội)</div>'}`).join('') : `<p class="phu">Nhắn cho ${VPN[nv].ten} (${VPN[nv].vai}) — ví dụ: “Tập sau làm ở nghĩa trang xã Yên Phong”, “Lịch tuần này em quay được thứ 7, CN”.</p>`}</div>
    <div class="hang vp-gui"><textarea id="vp-tn" rows="2" maxlength="900" placeholder="Nhắn cho ${VPN[nv].ten}…"></textarea><button class="nut chinh" id="vp-tn-gui">Gửi</button></div>`;
}
/* hồ sơ khi bấm người / kệ trong cảnh văn phòng */
function vpHoSo(k) { if (VPN[k]) { VP.nvTn = k; vpTab('tn'); } }
function vpSanPham(h) { vpTab('kb'); setTimeout(() => { const e = document.getElementById('vpkb-' + h.id); if (e) { e.scrollIntoView({ behavior: 'smooth', block: 'center' }); e.classList.add('nhay'); setTimeout(() => e.classList.remove('nhay'), 1600); } }, 60); }
function vpKeHang() { vpTab('kb'); }
function vpTab(t) { VP.tab = t; try { nho.dat('ddv-vp-tab', t); } catch (e) {} vpVe(); const tb = $('#vp-tabs'); if (tb && tb.getBoundingClientRect().top < 0) tb.scrollIntoView({ behavior: 'smooth', block: 'start' }); }

/* dùng ý tưởng của Hoa làm kế hoạch quay trong app */
function vpDungKb(id) {
  const x = VP.ds.find(z => z.id === id); if (!x) return; const n = vpNd(x), k = KE_HOACH[n.chuDe]; if (!k) return bao('Chủ đề lạ: ' + n.chuDe);
  const goc = lenKeHoach(n.chuDe, n.noi || '', n.dip || 'thuong');
  goc.ten = [n.ten, ...goc.ten.filter(t => t !== n.ten)].slice(0, 3); goc.hook = [...(n.hook || []), ...goc.hook].slice(0, 5); goc.chonTen = 0; goc.chonHook = 0;
  (n.canh || []).forEach((c, i) => { if (goc.canh[i]) { if (c.huong) goc.canh[i].huong = c.huong; if (c.loi) goc.canh[i].loi = c.loi; } });
  if (n.manKet) goc.manKet = n.manKet; if (Array.isArray(n.chuanBi)) goc.chuanBi = [...n.chuanBi.map(t => ({ t, xong: false })), ...goc.chuanBi];
  KH = goc; luuKH(); KH_MO.add('tong'); veKH();
  (n.canh || []).forEach((c, i) => { if (c.chu && S.o[i] && !S.o[i].sua) S.o[i].chu = c.chu; });
  if (x.tt === 'cho') vpSua(id, { tt: 'xong', gy: 'Anh đã dùng làm kế hoạch quay' });
  vpDong(); setTimeout(() => diToi('#kh-kq'), 150);
  bao('✍️ Đã đưa ý tưởng của Hoa vào Kế hoạch quay — xem, in, rồi bấm 🎬 Bắt đầu quay', 5000);
}

/* ---------- mở / đóng trang ---------- */
function vpMo() {
  VP.mo = true; BUOC = 'vp'; document.body.classList.add('vp-dang-mo'); $('#vp-trang').hidden = false; $('#vp-trang').scrollTop = 0;
  try { VP.daXem = JSON.parse(nho.lay('ddv-vp-xem') || '{}'); } catch (e) { VP.daXem = {}; }
  vpVe(); setTimeout(() => { try { vpChoi(); } catch (e) { console.warn(e); } }, 30);
  vpTai(true); vpGuiTT(); clearInterval(VP.hen); VP.hen = setInterval(() => { if (VP.mo) vpTai(true); }, 60000);
}
function vpDong() { VP.mo = false; BUOC = ''; document.body.classList.remove('vp-dang-mo'); $('#vp-trang').hidden = true; clearInterval(VP.hen); }
(() => {   // link #vp=<khoá> → nhớ khoá rồi mở văn phòng
  const m = location.hash.match(/vp=([A-Za-z0-9]+)/); if (m) { VP.k = m[1]; try { nho.dat('xva-vp', VP.k); } catch (e) {} history.replaceState(null, '', location.pathname + location.search); setTimeout(vpMo, 400); }
})();
$('#vp-mo').onclick = vpMo;
$('#vp-dong').onclick = vpDong;
$('#vp-trang').addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.vpTab) return vpTab(d.vpTab);
  if (d.vpNv) { VP.nvTn = d.vpNv; return vpVe(); }
  if (d.vpXong) return vpSua(d.vpXong, { tt: 'xong' }, 'Đã đánh dấu xong ✓');
  if (d.vpBo) { const ly = prompt('Lý do bỏ (để đội rút kinh nghiệm, có thể để trống):', ''); if (ly === null) return; return vpSua(d.vpBo, { tt: 'bo', gy: ly ? 'Anh bỏ: ' + ly : 'Anh bỏ' }, 'Đã bỏ'); }
  if (d.vpSua) { const g = prompt('Anh muốn Hoa sửa gì? (lượt sau Hoa làm lại)', ''); if (!g) return; return vpSua(d.vpSua, { tt: 'bo', gy: 'Yêu cầu sửa: ' + g }, 'Đã gửi yêu cầu sửa cho Hoa'); }
  if (d.vpDung) return vpDungKb(d.vpDung);
  if (b.id === 'vp-goi') { b.disabled = true; try { const r = await vpPost({ a: 'goi', nd: 'Anh bấm Gọi đội trong app Edit Dọn Dẹp' }); await vpGuiTT(true); bao(r.daCo ? 'Đội đã nhận lệnh trước đó, đang làm…' : '⚡ Đã gọi đội — khoảng 20–30 phút nữa có kết quả (máy PC20 cần đang mở)', 5000); } catch (x) { bao('Chưa gọi được — kiểm tra mạng', 3000); } b.disabled = false; return; }
  if (b.id === 'vp-lai') return vpTai();
  if (b.id === 'vp-khoa-ok') { const v = ($('#vp-khoa').value || '').trim(), m = v.match(/vp=([A-Za-z0-9]+)/), k = m ? m[1] : v.replace(/[^A-Za-z0-9]/g, ''); if (k.length < 10) return bao('Khoá chưa đúng'); VP.k = k; try { nho.dat('xva-vp', k); } catch (x) {} vpVe(); return vpTai(); }
  if (b.id === 'vp-tn-gui') { const t = ($('#vp-tn').value || '').trim(); if (!t) return; b.disabled = true; try { await vpPost({ a: 'tn', nv: VP.nvTn, nd: t }); bao('Đã gửi cho ' + VPN[VP.nvTn].ten + ' — lượt sau sẽ trả lời', 3000); await vpTai(true); } catch (x) { bao('Chưa gửi được', 3000); } b.disabled = false; return; }
  if (b.id === 'vs-luu') {
    const g = id => $(id).value.trim(), so = id => g(id) === '' ? '' : Math.max(0, +g(id) || 0);
    if (g('#vs-view') === '') return bao('Nhập ít nhất lượt xem');
    const nd = { ngay: g('#vs-ngay'), ten: g('#vs-ten'), hook: g('#vs-hook'), view: so('#vs-view'), like: so('#vs-like'), binhLuan: so('#vs-bl'), share: so('#vs-share'), follow: so('#vs-fl'), xemHet: so('#vs-het'), link: g('#vs-link'), series: CFG.series || '', tap: +CFG.tap || 1, kenh: CFG.kenh || '' };
    b.disabled = true; try { await vpPost({ a: 'so', tieu: nd.ten || 'Video ' + nd.ngay, nd }); bao('📈 Đã lưu — Vy sẽ phân tích ở lượt sau', 3000); await vpTai(true); } catch (x) { bao('Chưa lưu được', 3000); } b.disabled = false; return;
  }
  if (d.vpHop !== undefined) { if (!VG.batHop || !VG.batHop()) bao('Văn phòng đang ngoài giờ, chưa có ai để họp.'); return; }
  if (d.vpAm !== undefined) { VG_AM.bat = !VG_AM.bat; try { localStorage.setItem('vg-am', VG_AM.bat ? '1' : '0'); } catch (x) {} if (VG_AM.bat) amCtx(); b.textContent = VG_AM.bat ? '🔊 Âm thanh: Bật' : '🔈 Âm thanh: Tắt'; return; }
});
setInterval(() => { if (!VP.mo && VP.k && document.visibilityState === 'visible') vpTai(true); }, 10 * 60000);
if (VP.k) setTimeout(() => vpTai(true), 2500);
vpHuy();
