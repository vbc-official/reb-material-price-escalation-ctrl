# Kiểm soát biến động giá vật liệu xây dựng và điều khoản trượt giá

> **Nhóm chuyên môn:** Bất động sản, Xây dựng & Đấu thầu | **Kho độc lập:** `vbc-official/reb-material-price-escalation-ctrl` | **Giấy phép:** MIT

Thiết lập cơ chế kiểm soát rủi ro biến động giá vật liệu xây dựng chủ yếu (thép, xi măng, bê tông, cáp đồng, nhựa đường) và tính toán bù trừ trượt giá hợp đồng theo chỉ số giá xây dựng hoặc phương pháp bù trừ trực tiếp.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Kiểm soát biến động giá vật liệu xây dựng và điều khoản trượt giá** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Khi ký hợp đồng thi công xây dựng dài hạn (> 12 tháng) trong giai đoạn giá vật tư biến động mạnh.
- Khi lập hồ sơ đề nghị điều chỉnh giá hợp đồng theo đơn giá điều chỉnh (Adjustable Unit Price) đúng Nghị định 37/2015/NĐ-CP và Thông tư 02/2023/TT-BXD.
- Khi nhà thầu cần chiến lược chốt giá vật tư đầu vào (Advance Procurement / Bulk Buy) để bảo vệ biên lợi nhuận.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `reb-material-price-escalation-ctrl` để thực hiện: Kiểm soát biến động giá vật liệu xây dựng và điều khoản trượt giá."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Kiểm soát biến động giá vật liệu xây dựng và điều khoản trượt giá."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Kiểm soát biến động giá vật liệu xây dựng và điều khoản trượt giá."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Nghị định 37/2015/NĐ-CP và Nghị định 50/2021/NĐ-CP (quy định điều chỉnh giá hợp đồng xây dựng).
- Thông tư 02/2023/TT-BXD hướng dẫn phương pháp điều chỉnh giá hợp đồng xây dựng (phương pháp dùng hệ số điều chỉnh giá Pn và phương pháp bù trừ trực tiếp).
- Công bố Chỉ số giá xây dựng và Công bố giá vật liệu hàng tháng/quý của Sở Xây dựng địa phương.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Loại hợp đồng và điều khoản trượt giá** | Hợp đồng có cho phép điều chỉnh giá hay không, danh mục vật liệu được tính trượt giá, ngưỡng miễn trừ (Deadband, ví dụ +/- 5%). |
| **Giá gốc (Base Price / Base Index)** | Giá vật liệu hoặc chỉ số giá tại thời điểm 28 ngày trước ngày đóng thầu (hoặc ngày ký hợp đồng theo thỏa thuận). |
| **Giá tại thời điểm nghiệm thu (Current Price / Index)** | Công bố giá Sở Xây dựng hoặc chỉ số giá tại thời điểm thi công/nghiệm thu từng đợt (không tính cho phần khối lượng bị chậm tiến độ do lỗi nhà thầu). |
| **Khối lượng và định mức hao phí vật tư** | Khối lượng công việc nghiệm thu kỳ n và định mức tiêu hao vật liệu tương ứng (ví dụ: kg thép/m3 bê tông, tấn nhựa đường). |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Loại hợp đồng và điều khoản trượt giá": "<Hợp đồng có cho phép điều chỉnh giá hay không, d>",
  "Giá gốc (Base Price / Base Index)": "<Giá vật liệu hoặc chỉ số giá tại thời điểm 28 ng>",
  "Giá tại thời điểm nghiệm thu (Current Price / Index)": "<Công bố giá Sở Xây dựng hoặc chỉ số giá tại thời>",
  "Khối lượng và định mức hao phí vật tư": "<Khối lượng công việc nghiệm thu kỳ n và định mức>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Xác định phạm vi vật liệu trọng yếu và ngưỡng kích hoạt trượt giá
  - Lọc ra 3-5 nhóm vật liệu chiếm tỷ trọng chi phí lớn nhất trong gói thầu (thường là Thép xây dựng, Bê tông thương phẩm/Xi măng, Cáp điện đồng, Nhựa đường).
  - Kiểm tra điều khoản hợp đồng về ngưỡng biến động miễn trừ (ví dụ: hai bên tự chịu trong biên độ +/- 5%, chỉ bù trừ phần vượt quá ngưỡng).

### Bước 2: Thu thập bộ dữ liệu Giá gốc (Base) và Giá kỳ nghiệm thu
  - Chốt bảng Giá gốc tại thời điểm chuẩn (28 ngày trước ngày mở thầu hoặc ngày ký hợp đồng) làm Phụ lục không tách rời của hợp đồng.
  - Thu thập Công bố giá vật liệu của Sở Xây dựng địa phương tại từng tháng/quý thi công thực tế.

### Bước 3: Tính toán giá trị bù trừ trượt giá theo đúng phương pháp hợp đồng
  - Nếu dùng phương pháp bù trừ trực tiếp: tính Chênh lệch đơn giá x Khối lượng vật liệu thực tế theo định mức của khối lượng hoàn thành được nghiệm thu trong kỳ.
  - Nếu dùng phương pháp hệ số điều chỉnh giá (Pn): tính Pn = a + b*(Ln/L0) + c*(Mn/M0) + d*(En/E0) với tổng các hệ số tỷ trọng a+b+c+d = 1.

### Bước 4: Loại trừ phần khối lượng chậm tiến độ do lỗi của nhà thầu
  - Đối chiếu tiến độ thi công thực tế với tiến độ hợp đồng được duyệt (hoặc tiến độ đã được gia hạn EOT hợp lệ).
  - Với khối lượng thi công chậm so với kế hoạch do lỗi nhà thầu: áp dụng nguyên tắc lấy giá tại thời điểm kế hoạch hoặc giá thấp hơn giữa thời điểm kế hoạch và thời điểm thực tế (theo Nghị định 37/2015).

### Bước 5: Lập hồ sơ điều chỉnh giá và đề xuất biện pháp phòng ngừa (Hedging)
  - Đóng bộ hồ sơ đề nghị điều chỉnh giá kèm bảng tính, công bố giá Sở Xây dựng và biên bản nghiệm thu để ký Phụ lục điều chỉnh.
  - Với dự án tư nhân trọn gói: đàm phán mua sỉ/đặt cọc giữ giá với nhà máy thép/bê tông ngay sau khi nhận tạm ứng để khóa rủi ro.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Phương pháp bù trừ trực tiếp: Giá trị điều chỉnh (Delta G) = Tổng [Khối lượng vật liệu i x (Giá vật liệu i tại thời điểm nghiệm thu - Giá vật liệu i gốc)].
- Phương pháp hệ số điều chỉnh giá (Thông tư 02/2023/TT-BXD): G_đc = G_hđ x Pn, trong đó Pn = a + b*(X_n/X_0) + ... (a là hệ số cố định không điều chỉnh).
- Quy tắc chống trục lợi khi chậm tiến độ: Nếu nhà thầu chậm tiến độ do lỗi của mình, khi giá vật liệu tăng sẽ không được tính bù giá theo thời điểm chậm trễ mà chỉ tính theo thời điểm đáng lẽ phải hoàn thành theo hợp đồng.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Ký hợp đồng đơn giá điều chỉnh nhưng không chốt rõ nguồn tham chiếu giá (Công bố giá Sở Xây dựng hay hóa đơn thực tế) và giá gốc tại phụ lục hợp đồng.
- [!] Tính trượt giá trên toàn bộ khối lượng thi công chậm tiến độ do lỗi của nhà thầu, dẫn đến bị kiểm toán/thanh tra xuất toán.
- [!] Không quy định cơ chế điều chỉnh giảm khi giá vật liệu giảm sâu, gây mất cân bằng hợp đồng cho Chủ đầu tư.

### Checklist đầu ra bắt buộc
- [ ] Bảng chốt Giá gốc vật liệu chủ yếu (Base Price Schedule) đính kèm hợp đồng.
- [ ] Mô hình Excel tính toán bù trừ trượt giá (theo phương pháp Bù trừ trực tiếp và Hệ số Pn).
- [ ] Bảng đối chiếu tiến độ để xác định phần khối lượng đủ điều kiện tính trượt giá.
- [ ] Kế hoạch chốt giá và tạm ứng đặt hàng vật tư chiến lược (Thép, Bê tông, Cáp điện).

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/reb-material-price-escalation-ctrl.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\reb-material-price-escalation-ctrl` (Windows) hoặc `~/.gemini/config/plugins/reb-material-price-escalation-ctrl` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/reb-material-price-escalation-ctrl/` vào `.agents/skills/reb-material-price-escalation-ctrl` hoặc `.claude/skills/reb-material-price-escalation-ctrl`.

### Cấu trúc tệp trong Repository
```text
reb-material-price-escalation-ctrl/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/reb-material-price-escalation-ctrl/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
