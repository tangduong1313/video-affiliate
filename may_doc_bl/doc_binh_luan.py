"""Máy đọc bình luận live TikTok → app Xưởng Video Affiliate (mục Live).

Chỉ ĐỌC bình luận công khai của phiên live (không đăng nhập, không gửi gì lên TikTok).
Bình luận được chuyển cho app qua ws://127.0.0.1:21213 (chỉ máy này thấy).

Dùng:  python doc_binh_luan.py <tên_kênh_tiktok>      VD: python doc_binh_luan.py shopgiadungxinh
       python doc_binh_luan.py --thu                    chạy thử bằng bình luận giả (không cần live)
"""
import asyncio, json, random, sys, time

CONG = 21213
KHACH = set()          # các app đang nối vào
TRANG = {'loai': 'tt', 'kenh': '', 'tt': 'cho', 'ghi': 'Đang khởi động…'}


def log(*a):
    print(time.strftime('%H:%M:%S'), *a, flush=True)


async def phat(goi):
    s = json.dumps(goi, ensure_ascii=False)
    for ws in list(KHACH):
        try:
            await ws.send(s)
        except Exception:
            KHACH.discard(ws)


async def dat_tt(tt, ghi):
    TRANG.update(tt=tt, ghi=ghi)
    log('●', ghi)
    await phat(TRANG)


async def binh_luan(ten, nd, ma=''):
    nd = (nd or '').strip()
    if not nd:
        return
    log(f'💬 {ten}: {nd}')
    await phat({'loai': 'bl', 'ten': ten, 'nd': nd, 'ma': ma, 't': int(time.time() * 1000)})


async def nhan_app(ws):
    KHACH.add(ws)
    log('🔗 App đã nối vào')
    try:
        await ws.send(json.dumps(TRANG, ensure_ascii=False))
        async for _ in ws:
            pass
    finally:
        KHACH.discard(ws)


async def che_do_thu():
    TRANG['kenh'] = 'thu'
    await dat_tt('dang', 'Chế độ thử: bình luận giả mỗi 6–10 giây')
    mau = [('Ngọc', 'chào shop 👋'), ('Lan', 'giá bao nhiêu vậy shop?'), ('Hà', 'máy này hút được lông mèo không'),
           ('Minh', 'ship về Hà Nội mấy ngày'), ('Tuấn', 'có mã giảm giá không shop'), ('Mai', 'đẹp quá 😍'),
           ('Phương', 'có freeship không ạ'), ('Hùng', 'bảo hành bao lâu shop'), ('Thảo', 'còn hàng không shop')]
    while True:
        await asyncio.sleep(random.uniform(6, 10))
        await binh_luan(*random.choice(mau))


async def doc_that(kenh):
    from TikTokLive import TikTokLiveClient
    from TikTokLive.events import CommentEvent, ConnectEvent, DisconnectEvent, LiveEndEvent
    TRANG['kenh'] = kenh
    while True:
        cl = TikTokLiveClient(unique_id='@' + kenh)

        @cl.on(ConnectEvent)
        async def _ket_noi(ev):
            await dat_tt('dang', f'Đang đọc bình luận live của @{kenh}')

        @cl.on(CommentEvent)
        async def _bl(ev):
            u = ev.user
            ten = (getattr(u, 'nickname', '') or getattr(u, 'unique_id', '') or 'Khách') if u else 'Khách'
            await binh_luan(ten, ev.comment, getattr(u, 'unique_id', '') if u else '')

        @cl.on(LiveEndEvent)
        async def _het(ev):
            await dat_tt('cho', 'Phiên live đã kết thúc — chờ phiên mới…')

        @cl.on(DisconnectEvent)
        async def _ngat(ev):
            log('Mất kết nối')

        try:
            if not await cl.is_live():
                await dat_tt('cho', f'@{kenh} chưa phát live — tự kiểm tra lại sau 30 giây')
                await asyncio.sleep(30)
                continue
            await dat_tt('noi', f'@{kenh} đang live — đang nối…')
            await cl.connect()          # chạy tới khi live tắt / mất mạng
        except Exception as e:
            ten = type(e).__name__
            if ten == 'UserNotFoundError':
                await dat_tt('loi', f'Không thấy kênh @{kenh} — kiểm tra lại tên kênh (phần sau @), thử lại sau 60 giây')
            elif ten == 'JSONDecodeError':
                await dat_tt('loi', 'TikTok đang tạm chặn kiểm tra (gọi nhiều quá) — chờ 60 giây rồi tự thử lại')
            else:
                await dat_tt('loi', f'Lỗi đọc live ({ten}: {str(e)[:120]}) — thử lại sau 60 giây')
            await asyncio.sleep(40)
        finally:
            try:
                await cl.disconnect()
            except Exception:
                pass
        await asyncio.sleep(20)


async def main():
    import websockets
    if len(sys.argv) < 2:
        raise SystemExit('Cần tên kênh: python doc_binh_luan.py <tên_kênh>   (hoặc --thu)')
    kenh = sys.argv[1].strip().lstrip('@').split('/')[-1]
    async with websockets.serve(nhan_app, '127.0.0.1', CONG):
        log(f'✅ Máy đọc bình luận chạy ở ws://127.0.0.1:{CONG} — mở app, mục Live, bấm "Nối máy đọc bình luận"')
        await (che_do_thu() if kenh == '--thu' else doc_that(kenh))


if __name__ == '__main__':
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        pass
