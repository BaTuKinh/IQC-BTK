# QC xét nghiệm – Hướng dẫn cài đặt và chia sẻ

Phần mềm theo dõi nội kiểm và ngoại kiểm, chạy trên trình duyệt (máy tính, điện thoại), không cần cài đặt.
Tác giả: **Bá Tử Kinh | Tường Vi**.

---

## 1. Cách phần mềm được tổ chức

| Thành phần | Ở đâu | Ai thấy |
|---|---|---|
| **Phần mềm** (index.html, trang giới thiệu, dữ liệu mẫu, lịch chung) | Repo GitHub **công khai**, chạy bằng GitHub Pages, ví dụ `https://<tên-github>.github.io/IQC-BTK/` | Mọi người có link |
| **Dữ liệu thật của phòng xét nghiệm** (data.json) | Repo GitHub **riêng tư** (private), ví dụ `IQC-BTK-data` | Chỉ ai có token |
| **Dữ liệu dùng thử** (demo.json) | Nằm cùng phần mềm, là dữ liệu ví dụ | Mọi người |

Ba nhóm người dùng mở **cùng một địa chỉ phần mềm**. Họ khác nhau ở **chế độ**:

| Chế độ | Dành cho | Dữ liệu | Quyền |
|---|---|---|---|
| **Quản lý** | Trưởng khoa / người quản lý | Dữ liệu thật (repo riêng tư) | Nhập, sửa, xóa, nạp báo cáo PDF, lịch, xuất báo cáo. Token **đọc-ghi**. |
| **Chỉ xem** | Nhân viên phòng xét nghiệm | Cùng dữ liệu thật, tự cập nhật | Xem, lọc, in báo cáo, xuất Excel. **Không** nhập/sửa/xóa. Token **chỉ đọc**. |
| **Dùng thử** | Người ngoài phòng xét nghiệm | Dữ liệu mẫu + lịch ngoại kiểm chung | Dùng thử mọi chức năng, thay đổi chỉ lưu trên máy của họ. Không cần token. |

Chế độ Chỉ xem được bảo vệ ở **hai lớp**:
1. Giao diện ẩn mọi nút nhập/sửa/xóa.
2. Token chỉ đọc **không có quyền ghi** lên GitHub. Nhờ vậy, kể cả khi ai đó cố tình mở khóa giao diện, dữ liệu thật vẫn không bị sửa được.

---

## 2. Cài đặt lần đầu (quản lý làm một lần)

### 2.1. Đưa phần mềm lên GitHub Pages
1. Repo phần mềm (công khai), ví dụ `IQC-BTK`: đưa lên các file trong thư mục **PHAT-HANH** (xem `HUONG-DAN-PHAT-HANH.md`).
2. Vào GitHub → repo → **Settings → Pages → Deploy from a branch → main / (root) → Save**.
3. Sau 1–2 phút, phần mềm chạy tại `https://<tên-github>.github.io/IQC-BTK/`.

### 2.2. Tạo repo dữ liệu riêng tư
- GitHub → **New repository** → tên, ví dụ `IQC-BTK-data` → chọn **Private** → Create.

### 2.3. Tạo 2 token (fine-grained)
GitHub → ảnh đại diện → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**.

| Token | Repository access | Permissions → Contents | Dùng cho |
|---|---|---|---|
| **Token quản lý** | Only select repositories → `IQC-BTK-data` | **Read and write** | Máy của bồ |
| **Token nhân viên** | Only select repositories → `IQC-BTK-data` | **Read-only** | Tạo link cho nhân viên |

Đặt thời hạn (ví dụ 1 năm) và ghi nhớ ngày hết hạn. Khi hết hạn: tạo token mới rồi gửi lại link mới.

### 2.4. Chuyển dữ liệu đang dùng sang bản trên GitHub Pages
Dữ liệu hiện nằm trong trình duyệt, gắn với địa chỉ đang mở (file trên máy). Khi đổi sang địa chỉ GitHub Pages, cần chuyển dữ liệu qua:
1. Mở **bản đang dùng** (file trên máy) → **Dữ liệu / GitHub** → **Tải xuống JSON** để sao lưu.
2. Vẫn ở bản đó: nhập **Repo** `tên-github/IQC-BTK-data`, **Nhánh** `main`, **Đường dẫn** `data.json`, dán **Token quản lý** → **Đẩy lên GitHub**.
3. Mở địa chỉ GitHub Pages → **Dữ liệu / GitHub** → nhập lại cấu hình như trên → **Tải từ GitHub**. Bật **Tự động đẩy** để mỗi thay đổi được đẩy lên sau vài giây.

Từ đây, bồ làm việc trên địa chỉ GitHub Pages.

---

## 3. Chia sẻ

Vào **Dữ liệu / GitHub → Chia sẻ phần mềm…**:

### 3.1. Nhân viên (chỉ xem)
1. Dán **Token nhân viên (chỉ đọc)** vào ô.
2. Bấm **Sao chép** link → gửi cho nhân viên qua Zalo hoặc email nội bộ.
3. Nhân viên mở link **một lần**. Từ đó máy họ ở chế độ chỉ xem, các lần sau chỉ cần mở địa chỉ phần mềm, hoặc thêm vào màn hình chính trên điện thoại (Chia sẻ → Thêm vào MH chính).
4. Dữ liệu tự cập nhật khi mở app, khi quay lại cửa sổ, và mỗi 5 phút. Muốn lấy ngay: bấm **Tải mới** trên thanh xanh.

> **Bảo mật:** link chứa token chỉ đọc. Ai có link đều **xem** được dữ liệu, nên chỉ gửi trong nội bộ. Khi nhân viên nghỉ việc hoặc link bị lộ: **xóa token nhân viên trên GitHub**, tạo token mới rồi gửi link mới cho những người còn lại.

### 3.2. Người ngoài (dùng thử)
- Gửi link **…/?demo**. Người nhận thấy dữ liệu mẫu (4 thiết bị nội kiểm, 5 chương trình ngoại kiểm ví dụ) và **lịch ngoại kiểm chung** (TTKCXN, RIQAS 2026–2027).
- Mọi thay đổi chỉ lưu trên máy họ, có nút **Làm lại dữ liệu mẫu**.
- Bản dùng thử **không bao giờ** đọc hay ghi dữ liệu thật.

### 3.3. Trang giới thiệu
- Gửi link **…/gioi-thieu.html**: giới thiệu tính năng và tác giả.

---

## 4. Công việc hằng ngày

| Việc | Ai | Cách làm |
|---|---|---|
| Nhập QC nội kiểm | Quản lý | Trang xét nghiệm → Nhập kết quả, hoặc Nhập nhanh theo thiết bị |
| Nạp báo cáo ngoại kiểm PDF | Quản lý | Ngoại kiểm → Nhập kết quả → Báo cáo PDF (chọn nhiều file của cả đợt) |
| Xử lý mục Cần xử lý | Quản lý | Khắc phục (không đạt) / Đã xem xét (cảnh báo, lưu ý) |
| Lịch ngoại kiểm | Quản lý đánh dấu; nhân viên xem | Ngoại kiểm → Lịch ngoại kiểm |
| Phiếu tổng kết Excel | Cả hai | Ngoại kiểm → Phiếu tổng kết |
| Báo cáo nội kiểm in/PDF | Cả hai | Nút Báo cáo |

**Quy tắc vàng:** chỉ **một máy quản lý** nhập dữ liệu (máy tính bàn phòng lab). Nếu bồ dùng hai máy, mỗi lần đổi máy hãy **Tải từ GitHub** trước khi nhập. App sẽ cảnh báo nếu có xung đột.

---

## 5. Sao lưu
- **Tự động:** mỗi lần đẩy lên GitHub, lịch sử từng phiên bản `data.json` được GitHub giữ lại (repo dữ liệu → data.json → History). Bản nào cũng lấy lại được.
- **Thủ công:** mỗi tháng bấm **Dữ liệu / GitHub → Tải xuống JSON** và lưu vào ổ chung của khoa.

---

## 6. Câu hỏi thường gặp
- **Nhân viên thấy "không tải được: HTTP 401":** token hết hạn hoặc đã bị xóa → tạo token chỉ đọc mới, gửi link mới.
- **Nhân viên thấy "HTTP 404":** sai tên repo dữ liệu, hoặc token không được cấp quyền cho repo đó.
- **Nhân viên muốn thoát chế độ xem:** Dữ liệu / GitHub → Thoát chế độ xem trên máy này.
- **Có thông báo "Có phiên bản mới":** bấm **Cập nhật ngay**. Dữ liệu không bị ảnh hưởng.
- **Dùng thử bị rối:** bấm **Làm lại dữ liệu mẫu** trên thanh vàng.
