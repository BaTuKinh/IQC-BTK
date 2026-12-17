# Hướng dẫn: Nội kiểm bộ xét nghiệm nhiễm (QCID) – từ v13

Áp dụng cho xét nghiệm huyết thanh học, sinh học phân tử (SHPT) và định tính có thang đo số (COI, S/CO).

**Nguồn tài liệu:** khóa "QCID Advance training" (Roche, 08/2026) [TR]; file bài tập "Thiết lập giới hạn và Sigma" [XL]; 2 checklist "QC Troubleshooting Checklist – Serology / Molecular" [SER], [MOL]; CLSI C24-Ed4; ISO 15189.

**Phần cần xác nhận** được đánh dấu **(cần xác nhận)**.

> Ví dụ có số liệu cho các cập nhật theo CLSI C24-A3 (v13.9–v13.13): xem [VI-DU-CAP-NHAT-C24.md](VI-DU-CAP-NHAT-C24.md).

## 1. Khai báo xét nghiệm
Thiết bị → **Thêm xét nghiệm** (hoặc **Khai báo** với xét nghiệm có sẵn).

| Loại / nhóm | Chọn trong form | App tự đặt |
|---|---|---|
| Huyết thanh học định lượng | Loại **Định lượng** → Nhóm QCID **Huyết thanh học định lượng** | Quy tắc 1-3s/2-2s/R-4s [TR slide 17] |
| SHPT định lượng | Loại **Định lượng** → Nhóm QCID **SHPT định lượng (log10)** | log10, quy tắc 1-3s, TEa mặc định 0,5 log10. Mỗi mức có cột **NSX dưới / NSX trên (log)** |
| Định tính có thang đo số (COI) | Loại **Định tính có thang đo số (COI, S/CO)** | 2 mức: Chứng âm (bất đối xứng) và Chứng dương (L-J); quy tắc 1-3s; ô **Cut-off (CO)** |
| Chứng âm SHPT (Âm tính/Dương tính) | Khai báo riêng một xét nghiệm **Định tính** | Đánh giá Đồng thuận/Không đồng thuận |
| Que thử ±, 1+, 2+… | **Định tính thang bậc (±, 1+…)** (tên cũ: Định tính có thang đo) | Không đổi |

- **SHPT:**
  - Chỉ cần nhập giới hạn NSX (log10). App tự lấy Mean = giữa khoảng, SD = khoảng/6, nên "ngoài giới hạn NSX" chính là vi phạm 1-3s.
  - Không đổi được nhóm hay log10 sau khi đã có kết quả.
- **COI, mức âm (bất đối xứng):** nhập **UCL NSX** (và LCL, mặc định 0). Đạt khi LCL ≤ KQ < UCL. Mức này không tính z, không dùng Westgard, có biểu đồ riêng.

## 2. Nhập kết quả
- **SHPT:** gõ **nồng độ** (vd 213 IU/mL). App tự tính log10 và hiện cả hai. Sửa kết quả cũng sửa trên nồng độ.
- **COI, mức âm:** ô nhập báo ngay "< UCL: đạt" hoặc "≥ UCL: không đạt".
- Xét nghiệm bật DPMO có thêm ô **Số mẫu BN trong đợt** (xem mục 5).

## 3. Giai đoạn giới hạn NSX → giới hạn lab
[TR slide 17]: chạy ≥ 20 ngày ở điều kiện thường quy (n=2/lần) theo giới hạn NSX → loại điểm vi phạm → tính Mean, SD → áp dụng giới hạn lab.

1. Trong giai đoạn đầu, nhập kết quả bình thường. Đầu trang có huy hiệu **Giới hạn NSX**.
2. Khi đủ điểm, bấm **Giới hạn lab**:
   - App lấy N kết quả đầu của lô hiện tại ở mỗi mức (mặc định 20; COI 40), loại điểm vi phạm, rồi hiện Mean, SD, CV%, ±3SD.
   - Từ v13.10, app hiện thêm **số ngày** khác nhau. Có 2 cảnh báo: khi dưới 20 ngày, và khi Mean lab nằm ngoài khoảng NSX [CLSI C24-A3 §6.3.1, §8.6.2]. Nếu có cảnh báo, phải tích "Đã xem các cảnh báo" mới áp dụng được.
3. Bấm **Áp dụng**:
   - Đặt Mean/SD lab.
   - Quy tắc **chỉ còn 1-3s** (khoa xác nhận).
   - Ghi sự kiện "Thay đổi thông số".
   - Mặc định đánh giá lại các kết quả đã nhập sau giai đoạn thiết lập.
4. Các điểm thời NSX vẫn giữ quy tắc lúc nhập, vì mỗi kết quả lưu bộ quy tắc của nó.

## 4. Đổi lô QC (mọi xét nghiệm định lượng)
Menu **Thêm** → **Đổi lô QC · SD/CV gộp** [TR slide 53–62; CLSI C24]:
- Xem thống kê từng lô và CV/SD gộp = √(Σ(nᵢ−1)·vᵢ² / (Σnᵢ − k)).
- Mean lô mới: từ ≥ 10 điểm / 10 ngày chạy song song. App tự điền khi lô mới đã có đủ 10 điểm.
- **SD lô mới = Mean mới × CV cũ / 100.** Xét nghiệm log10 dùng SD gộp.
- Nếu lô mới chưa đủ **20 ngày**, Mean/SD áp dụng là **giá trị tạm thời** [C24-A3 §8.6.3]. Bảng Thống kê ghi "Mean/SD tạm thời"; dấu này mất khi tính lại với đủ dữ liệu.

## 5. DPMO
**Khai báo** → mục **DPMO**: bật, số cơ hội lỗi/mẫu (opp), tính định kỳ mỗi N đợt (mặc định 10) hoặc theo tháng [TR slide 21–23; XL 01].
- Mỗi lần nhập QC, ghi **Số mẫu BN trong đợt**. Nhập Excel thì dùng cột "Số mẫu BN".
- Đợt bị bác bỏ thì toàn bộ mẫu BN của đợt tính là lỗi. **DPMO = mẫu lỗi / tổng mẫu × opp × 10⁶**. Sigma tra từ DPMO (DPMO = 0 → 6).
- Thẻ **DPMO** hiện bảng từng kỳ và dài hạn; báo cáo in cũng có.
- Cột **Sigma \*** là Sigma quy đổi từ DPMO. Cách quy đổi này đã cộng sẵn 1,5 (quy ước dịch chuyển dài hạn), tức bằng Sigma-metric + 1,5 [C24-A3 Phụ lục A2]. Chú thích nằm dưới bảng. **Không dùng** cột này để tra bảng chọn quy trình QC. (Từ v13.21, tiêu đề cột không còn ghi "Motorola".)

## 6. Sigma & quy trình QC
- **Huyết thanh học / SHPT:** thẻ **Sigma & quy trình QC** có sẵn. Xét nghiệm khác: menu Thêm → **Sigma · nguồn Bias**.
- **Dữ liệu:** tích lũy lô QC hiện tại (kể cả giai đoạn NSX), **loại các điểm vi phạm** (khoa xác nhận 11/12/2026).
- **Nguồn Bias:**
  - TB mục tiêu.
  - Bias = 0 (mặc định SHPT).
  - Nhóm so sánh (peer).
  - Hồi quy ngoại kiểm: nhập cặp "giá trị ấn định ; KQ lab" hoặc lấy từ Ngoại kiểm đã liên kết. Giá trị ấn định của QC = (Mean QC − b)/a [TR slide 43–45]. Lưu ý: mẫu EQA có thể không giao hoán (commutability) với mẫu bệnh nhân [C24-A3 §6.3.2].
- **Công thức:** Sigma = (TEa − |Bias|)/SD (TEa theo đơn vị, SHPT dùng log10), hoặc (TEa% − |Bias%|)/CV%. Có thêm TAE = |Bias| + 1,65·SD.
- **Gợi ý quy trình** [TR slide 41]:
  - ≥ 6: 1-3s, N=2, R=1.
  - ≥ 5: 1-3s/2-2s/R-4s, N=2, R=1.
  - ≥ 4: thêm 4-1s, N=2, R=2.
  - ≥ 3: thêm 8x, N=2, R=4.
  - Cách xếp các giá trị nằm giữa hai mốc (cần xác nhận).
- **COI:** thẻ **Sigma ALS** = (Mean QC dương − CO)/SD, kèm bảng Ped/Pfr [TR slide 25–29] (cần xác nhận 2 dòng của bảng slide 29).

## 7. Phiếu điều tra & khắc phục sự cố QC
- **Mở phiếu:** nút **Phiếu điều tra** trên dòng kết quả Không đạt, hoặc nút **Lập phiếu điều tra** ngay sau khi lưu kết quả vi phạm.
- **Mẫu phiếu:** Huyết thanh học/chung hoặc SHPT.
- **Kiểm tra theo thứ tự** [SER], [MOL]: vật liệu QC → (SHPT) điều kiện vận hành, kiểm soát nhiễm → (SHPT) tiền xử lý mẫu → thuốc thử → (HTH) đường chuẩn → thiết bị → môi trường → điều tra bổ sung. Mỗi mục ghi Có/Không/NA và ghi chú; SHPT ghi thêm xu hướng Âm giả/Dương giả.
- **Kế hoạch hành động:** 8 dòng.
- **Chạy lại:** app tự hiện kết quả QC kế tiếp sau thời điểm khắc phục, kèm Đạt/Chưa đạt.
- **Bảng mẫu** (phân loại lỗi, tiêu chí chạy lại, xem lại kết quả bệnh nhân): Quản lý sửa theo SOP. Mở từ hộp **Gợi ý xử trí** → "sửa".
- **Phân quyền:** Nhân viên nội kiểm lập và điền phiếu. **Chỉ Quản lý** nhập người duyệt và đóng phiếu.
- **In phiếu:** nút **In phiếu** trong phiếu, hoặc **In** ở danh sách.
- **Theo dõi:** phiếu đang mở hiện ở **Tổng quan nội kiểm**.

## 8. Vai trò
| Việc | Quản lý | Nhân viên nội kiểm | Chỉ xem |
|---|---|---|---|
| Khai báo nhóm QCID, giới hạn lab, đổi lô, nguồn Bias | ✓ | ✓ | xem |
| Lập/điền phiếu điều tra | ✓ | ✓ | xem |
| Duyệt, đóng phiếu; sửa bảng mẫu | ✓ | – | – |

## 9. Điểm cần xác nhận
1. **Phân loại lỗi** theo quy tắc (Westgard 2010): đối chiếu CLSI C24.
2. **Khoảng giữa các mốc Sigma** khi gợi ý quy trình (slide 41).
3. **Bảng Ped/Pfr Sigma ALS** (slide 29): 2 dòng có Ped không giảm dần.
4. Nội dung mặc định của **bảng mẫu** chỉ là khung: khoa điều chỉnh theo SOP.
