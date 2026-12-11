# QC xét nghiệm – Hướng dẫn cài đặt và chia sẻ (v9.5)

Phần mềm theo dõi nội kiểm và ngoại kiểm, chạy trên trình duyệt (máy tính, điện thoại), không cần cài đặt.
Tác giả: **Bá Tử Kinh | Tường Vi**.

## 1. Các trang

| Địa chỉ | Là gì |
|---|---|
| `https://batukinh.github.io/IQC-BTK/` (index.html) | **Trang chủ phòng xét nghiệm**: giới thiệu, 2 nút vào nhanh **Nội kiểm** / **Ngoại kiểm**, vai trò của máy, số liệu nhanh |
| `…/demo.html` | **Trang chủ bản dùng thử**: cũng có 2 nút vào nhanh, nhưng mở phần mềm với dữ liệu mẫu |
| `…/app.html` | Phần mềm (mở từ trang chủ) |

## 2. Bốn vai trò

| Vai trò | Dành cho | Nội kiểm | Ngoại kiểm, lịch | Token GitHub |
|---|---|---|---|---|
| **Quản lý** | Bồ, trưởng khoa | Toàn quyền | Toàn quyền (nạp PDF, đánh giá, lịch, phiếu tổng kết) | Đọc-ghi |
| **Nhân viên nội kiểm** | Nhân viên chạy QC | Nhập, sửa kết quả, sự kiện thiết bị | **Chỉ xem** | Đọc-ghi |
| **Chỉ xem** | Người cần theo dõi | Chỉ xem | Chỉ xem | Chỉ đọc |
| **Dùng thử** | Người ngoài khoa | Dữ liệu mẫu | Dữ liệu mẫu + lịch chung | Không cần |

- Mọi người trong khoa thấy **cùng một dữ liệu**. Dữ liệu tự đồng bộ: khi mở app, khi quay lại cửa sổ, mỗi 5 phút, và vài giây sau mỗi lần lưu (Quản lý, Nhân viên nội kiểm).
- **Nhiều máy cùng nhập:** app **tự gộp** theo từng mục.
  - Kết quả mới của các máy đều được giữ, mục bị xóa ở một máy cũng mất ở máy khác.
  - Hai máy cùng sửa **đúng một** kết quả thì bản đẩy sau thắng.
  - Dấu "đã xong" trên lịch được cộng dồn.
- **Nhân viên nội kiểm không sửa được ngoại kiểm.**
  - Giao diện ẩn mọi nút sửa ngoại kiểm.
  - Khi gộp dữ liệu, mọi thay đổi ngoại kiểm từ máy nhân viên bị bỏ qua.
  - *Lưu ý:* GitHub không chia quyền theo từng phần của file, nên token của nhân viên vẫn là token đọc-ghi. Chỉ giao vai trò này cho người tin cậy.
- **Chỉ xem** được GitHub chặn ghi (token chỉ đọc), nên không sửa được dữ liệu dù làm cách nào.

## 3. Cài đặt (quản lý làm một lần)
1. **Repo phần mềm** `BaTuKinh/IQC-BTK` (công khai, đã bật GitHub Pages).
2. **Repo dữ liệu** `BaTuKinh/IQC-BTK-data` (riêng tư).
3. **Hai token** (GitHub → Settings → Developer settings → Fine-grained tokens), chỉ cấp cho repo `IQC-BTK-data`:
   - **Token đọc-ghi**: Contents **Read and write**, dùng cho quản lý và nhân viên nội kiểm;
   - **Token chỉ đọc**: Contents **Read-only**, dùng cho vai trò chỉ xem.
   - Nên đặt thời hạn (ví dụ 1 năm).
4. **Máy của bồ:** mở trang chủ → vào phần mềm → **Dữ liệu / GitHub** → nhập Repo `BaTuKinh/IQC-BTK-data`, Nhánh `main`, Đường dẫn `data.json`, dán token đọc-ghi → **Tải từ GitHub** (hoặc **Đẩy lên GitHub** nếu đây là lần đầu) → tích **Tự động đẩy**.

## 4. Chia sẻ
**Dữ liệu / GitHub → Chia sẻ phần mềm…**
1. Kiểm tra ô **Địa chỉ trang web**: phải là `https://batukinh.github.io/IQC-BTK/`, không phải đường dẫn `file:///`.
2. Dán **token đọc-ghi** để có link **Quản lý** và link **Nhân viên nội kiểm**. Dán **token chỉ đọc** để có link **Chỉ xem**.
3. Bấm **Sao chép** link tương ứng rồi gửi trong nội bộ. Link dùng thử và link trang chủ không cần token.

Từ v9.6 link ngắn gọn, dạng `https://batukinh.github.io/IQC-BTK/#nk=<token>&r=BaTuKinh/IQC-BTK-data` (`ql` = quản lý, `nk` = nhân viên nội kiểm, `xem` = chỉ xem). Link cũ (`#vai=…&c=…`, `#xem=…`) vẫn dùng được.

> Không dùng dịch vụ rút gọn link công cộng (bit.ly, tinyurl…): link chứa token, đưa qua đó là để lộ token cho bên ngoài.

Người nhận mở link **một lần**. Máy họ được thiết lập vai trò, rồi tự chuyển về **trang chủ** (có huy hiệu vai trò). Từ đó chỉ cần mở trang chủ và bấm **Nội kiểm** hoặc **Ngoại kiểm**. Trên điện thoại: Chia sẻ → **Thêm vào Màn hình chính**.

> Link 1–3 chứa token. Ai có link đều dùng được với quyền tương ứng, nên chỉ gửi trong nội bộ. Thu hồi: xóa token trên GitHub, tạo token mới, gửi lại link cho những người còn lại.

## 5. Thoát vai trò trên một máy
Vào phần mềm → **Dữ liệu** → **Thoát vai trò trên máy này** (Nhân viên) hoặc **Thoát chế độ xem** (Chỉ xem).

## 6. Sao lưu
- GitHub giữ lịch sử từng lần đẩy `data.json` (repo dữ liệu → data.json → History).
- Mỗi tháng nên bấm **Tải xuống JSON**, lưu vào ổ chung của khoa.

## 7. Lỗi thường gặp
- **"không đồng bộ được: HTTP 401":** token hết hạn hoặc đã bị xóa. Tạo token mới, gửi lại link.
- **"HTTP 404":** sai tên repo dữ liệu, hoặc token không được cấp quyền cho repo đó.
- **Có thông báo "Có phiên bản mới":** bấm **Cập nhật ngay**. Dữ liệu không bị ảnh hưởng.

## Nội kiểm bộ xét nghiệm nhiễm (QCID) – từ v13
Huyết thanh học, SHPT (log10), định tính có thang đo số (COI), giới hạn NSX → lab, đổi lô QC, DPMO, Sigma và nguồn Bias, phiếu điều tra khắc phục: xem [HUONG-DAN-QCID.md](HUONG-DAN-QCID.md).

## Hướng dẫn PDF theo vai trò
Quản lý giữ 4 file PDF có hình minh họa (trong thư mục phiên bản trên máy, `huong-dan/`) và gửi riêng cho từng người cùng link thiết lập: quản lý, nhân viên nội kiểm, chỉ xem, dùng thử.

Trên web chỉ công khai bản dùng thử: `https://batukinh.github.io/IQC-BTK/huong-dan/` (link **Hướng dẫn sử dụng** ở chân trang chủ).

## Lịch ngoại kiểm công khai
`https://batukinh.github.io/IQC-BTK/lich.html`: chỉ có lịch chung (TTKCXN TP.HCM, RIQAS), không có dữ liệu của khoa, không cần token. Gửi cho ai cũng được.
- Người xem: xem theo tháng, dạng lưới, danh sách hoặc cả năm; lọc, tìm theo mã; **Chọn chương trình tham gia** để chỉ xem chương trình của mình; đánh dấu đợt đã gửi kết quả. Mọi đánh dấu lưu trên máy người xem.
- Đợt đã qua hiện "đã qua"; chỉ đợt của chương trình người xem đã chọn mà chưa đánh dấu mới báo quá hạn.
- Khi phần mềm cập nhật lịch (thêm lịch, sửa hạn), trang này tự có lịch mới.
- Link có ở hộp **Chia sẻ** và ở chân trang chủ.
