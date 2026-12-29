# Web Demo — Dashboard Kết Quả Thực Nghiệm NF-ToN-IoT-v2

Thư mục `dashboard/` chứa trang web tĩnh tương tác dùng để trực quan hóa toàn bộ số liệu, biểu đồ và Confusion Matrix xuất ra từ chuỗi notebook `01` → `05`.

---

## 1. Cấu trúc thư mục
```text
dashboard/
├── index.html   # Giao diện chính (7 tab chức năng + lightbox phóng to ảnh)
├── styles.css   # Giao diện dark-theme responsive
├── app.js       # Logic vẽ biểu đồ (Chart.js), bảng số liệu và bộ lọc
├── data.js      # Dữ liệu JSON đóng gói sẵn (sinh tự động từ src/build_dashboard.py)
├── assets/      # Các file ảnh Confusion Matrix & biểu đồ PNG đồng bộ từ results/
└── README.md    # Tài liệu hướng dẫn này
```

---

## 2. Cách mở xem Web Demo

Bạn có thể mở bằng một trong hai cách sau (không cần backend):

- **Cách 1 (Mở trực tiếp):** Nhấp đúp vào file `dashboard/index.html` để mở bằng trình duyệt (dữ liệu đã đóng gói trong `data.js` nên không bị chặn CORS).
- **Cách 2 (Chạy local server):**
  ```powershell
  .\.venv\Scripts\python.exe -m http.server 8000 --directory dashboard
  ```
  Sau đó mở trình duyệt tại địa chỉ `http://localhost:8000`.

---

## 3. Cập nhật dữ liệu mới cho Dashboard
Mỗi khi bạn chạy lại các notebook và có số liệu/biểu đồ mới trong `reports/` hoặc `results/`, chạy lệnh sau ở thư mục gốc dự án để đồng bộ lại `dashboard/data.js` và `dashboard/assets/`:

```powershell
.\.venv\Scripts\python.exe src\build_dashboard.py
```

Sau đó nhấn **F5** trên trình duyệt để tải lại trang.

---

## 4. Các tab hiển thị trên trang
1. **Tổng quan dự án:** KPI chính (`16.94M` flows, Macro-F1, Accuracy, tốc độ huấn luyện), biểu đồ so sánh tổng thể và tóm tắt trả lời **RQ1–RQ3**.
2. **Dữ liệu & EDA (Tuần 2–3):** Thông số chia tập cố định (`70/10/20`, `Seed = 42`), biểu đồ phân bố 10 lớp (chuyển đổi *Tuyến tính / Log10*) và bảng Imbalance Ratio.
3. **E0 — Baseline:** Cấu hình siêu tham số, KPI, biểu đồ Precision/Recall/F1 10 lớp, bảng số liệu và Confusion Matrix của E0.
4. **E0b — Class Weighting:** Cấu hình, KPI, bảng chi tiết kèm chênh lệch `Δ Precision / Δ Recall / Δ F1` so với E0 và Confusion Matrix của E0b.
5. **E1 — Random Under-Sampling:** Cấu hình RUS (`Cap = 250.000`), bảng khảo sát ngưỡng trên Validation, bảng số lượng mẫu trước/sau RUS, Confusion Matrix của E1 và biểu đồ 3 lớp hiếm.
6. **So sánh các Model:** Bảng tổng hợp `E0 – E0b – E1`, biểu đồ so sánh F1 trên 10 lớp, biểu đồ Recall trên 3 lớp hiếm và bảng đối chiếu chi tiết có bộ lọc 3 lớp hiếm.
7. **Độ ổn định & Phân tích lỗi (RQ3):** Kết quả kiểm tra 3 seed (`42, 123, 2026`), biểu đồ Per-class PR-AUC (One-vs-Rest), Top 15 cặp nhầm lẫn phổ biến và Confusion Matrix chuẩn hóa theo hàng.
