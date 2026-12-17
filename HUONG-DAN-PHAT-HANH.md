# Hướng dẫn phát hành và cập nhật phiên bản

## Thư mục trên máy của bồ
```
IQC-BTK/
├── 261217-1000-v13.24-nut-labhub/     ← bản làm việc mới nhất (chỉ 1 bản, không đưa lên GitHub)
├── tai-lieu/  tests/  tools/          ← tài liệu, kiểm tra, script tạo bản mới
├── phat-hanh.sh                       ← script chép bản mới vào PHAT-HANH
└── PHAT-HANH/                         ← ĐÚNG những file đưa lên repo phần mềm (GitHub Pages)
```

Thư mục **PHAT-HANH** chỉ gồm các file người dùng cần:

| File | Vai trò |
|---|---|
| `index.html` | Trang chủ phòng xét nghiệm |
| `app.html` | Phần mềm |
| `demo.html` | Trang chủ bản dùng thử |
| `sw.js`, `manifest.webmanifest`, các `icon-*.png`, `apple-touch-icon.png` | Chạy offline, cài lên màn hình chính |
| `gioi-thieu.html` | Chuyển hướng sang demo.html (giữ cho link cũ) |
| `tac-gia.jpg` | Ảnh tác giả |
| `huong-dan/` (`index.html` + 4 file `HDSD-*.pdf`) | Hướng dẫn sử dụng PDF theo vai trò, mở từ chân trang chủ |
| `lich.html` | Trang lịch ngoại kiểm công khai (mở `app.html?lich`) |
| `demo.json` | Dữ liệu mẫu cho bản dùng thử |
| `version.json` | Số phiên bản, để máy người dùng biết có bản mới |
| `mau-nhap-noi-kiem.xlsx` | File Excel mẫu nhập nội kiểm |
| `README.md`, `HUONG-DAN-SU-DUNG.md`, `HUONG-DAN-QCID.md`, `HUONG-DAN-PHAT-HANH.md` | Tài liệu |

**Không** có `data.json` (dữ liệu thật nằm ở repo riêng tư), các file `CAP-NHAT-*.md`. Bản cũ và sao lưu nằm ngoài dự án, ở `../_LUUTRU-IQC-BTK/`.

## Mỗi lần có phiên bản mới
1. Tạo phiên bản mới như vẫn làm (thư mục `<ngày-giờ>-vX.Y-…`). Trong đó:
   - `app.html` có `APP_VER='X.Y'`;
   - `sw.js` có `CACHE='iqc-shell-vX-Y'`;
   - `version.json` có `{"v":"X.Y","note":"tóm tắt thay đổi"}`.
2. Chạy script, từ thư mục `IQC-BTK`:
   ```
   ./phat-hanh.sh 261129-0909-v9.4-che-do-chia-se
   ```
   Script chép đúng các file cần thiết vào `PHAT-HANH/` và kiểm tra 3 số phiên bản khớp nhau.
3. Đưa `PHAT-HANH/` lên repo phần mềm, theo một trong hai cách:
   - **GitHub Desktop:** dùng thư mục PHAT-HANH làm thư mục của repo → Commit → Push;
   - **Trang web GitHub:** repo → Add file → Upload files → kéo thả các file trong PHAT-HANH → Commit.
4. Sau khoảng 1–2 phút GitHub Pages cập nhật.

## Người dùng nhận bản mới thế nào
- Lần mở app tiếp theo (có mạng), app tự tải bản mới. Sau đó hiện thông báo "Đã cập nhật lên phiên bản X.Y".
- App đang mở sẵn (ví dụ máy nhân viên để cả ngày): cứ 30 phút app kiểm tra `version.json` một lần. Nếu có bản mới, app hiện **"Có phiên bản mới · Cập nhật ngay"**.
- **Dữ liệu không bị ảnh hưởng:**
  - dữ liệu thật nằm ở repo riêng tư và trong trình duyệt;
  - bản dùng thử lưu riêng;
  - các thay đổi về cấu trúc dữ liệu được app tự chuyển đổi khi mở bản mới (như các lần sửa trước).
- Mất mạng thì app vẫn chạy bằng bản đã lưu trên máy.

## Quay lại phiên bản cũ (khi bản mới có lỗi)
- Chạy lại `./phat-hanh.sh <thư mục phiên bản cũ>`, rồi đưa PHAT-HANH lên GitHub như bước 3.
- Hoặc trên GitHub: repo → commit trước đó → **Revert**.
