# Phân tích ảnh hưởng của mất cân bằng dữ liệu đến khả năng phát hiện các lớp tấn công hiếm trên NF-ToN-IoT-v2

## 1. Giới thiệu dự án
Nghiên cứu thực nghiệm ảnh hưởng của mất cân bằng dữ liệu (*Class Imbalance*) trong bài toán phân loại đa lớp lưu lượng mạng trên bộ dữ liệu **NF-ToN-IoT-v2** (`16.940.496` dòng × `41` đặc trưng hành vi NetFlow v2, `10` lớp lưu lượng).

Dự án đối sánh 3 chiến lược cốt lõi trên cùng tập chia cố định (**70% Train / 10% Validation / 20% Test**, `RANDOM_SEED = 42`):
- **E0 (Baseline):** `ExtraTreesClassifier` (`class_weight=None`).
- **E0b (Class Weighting):** `ExtraTreesClassifier` (`class_weight='balanced'`).
- **E1 (Random Under-Sampling — RUS):** Cắt giảm mẫu các lớp đa số trên tập Train (`Cap = 250.000` mẫu/lớp), sau đó huấn luyện bằng cấu hình E0.

Các câu hỏi nghiên cứu (**RQ1–RQ3**) và giả thuyết (**H1–H3**) tập trung vào: phân bố dữ liệu và 3 lớp hiếm (`backdoor`, `mitm`, `ransomware`), tác động đánh đổi Precision–Recall của Class Weighting và RUS, cùng phân tích chuyên sâu các lớp thường bị phân loại sai (Confusion Matrix, Per-class PR-AUC).

---

## 2. Cấu trúc thư mục
```text
Network-Flow-Research/
├── data/
│   ├── raw/                  # Dữ liệu gốc (NF-ToN-IoT-v2.csv, NetFlow_v2_Features.csv)
│   └── processed/            # Dữ liệu .parquet sau tiền xử lý & chia 70/10/20
├── notebooks/
│   ├── 01_data_audit_eda.ipynb              # Kiểm toán dữ liệu & EDA (RQ1)
│   ├── 02_data_preprocessing.ipynb          # Tiền xử lý & Stratified Split
│   ├── 03_baseline_and_class_weighting.ipynb# Huấn luyện & đánh giá E0 và E0b
│   ├── 04_rus_experiment.ipynb              # Thử nghiệm E1 (RUS) & so sánh E0-E0b-E1
│   └── 05_final_evaluation.ipynb            # Độ ổn định 3 seed, PR-AUC & Phân tích lỗi (RQ3)
├── src/
│   └── build_dashboard.py    # Tổng hợp số liệu & biểu đồ cho Dashboard
├── dashboard/
│   ├── index.html            # Trang web tương tác xem kết quả thực nghiệm
│   ├── styles.css
│   ├── app.js
│   ├── data.js               # Dữ liệu JSON đóng gói tự động từ build_dashboard.py
│   └── assets/               # Các biểu đồ PNG hiển thị trên Dashboard
├── reports/
│   ├── figures/              # Biểu đồ EDA
│   └── tables/               # Bảng thống kê EDA
├── results/
│   ├── week4/                # Kết quả E0 & E0b
│   ├── week5/                # Kết quả E1 (RUS)
│   ├── week6_7/              # Độ ổn định 3 seed, PR-AUC, Confusion Matrix & Top 15 lỗi
│   └── week7/                # Tổng hợp cuối
├── prj_plan.docx             # Kế hoạch thực hiện dự án
├── requirements.txt          # Danh sách thư viện Python cố định
└── README.md
```

---

## 3. Yêu cầu hệ thống & Cài đặt

### Yêu cầu phần cứng & phần mềm
- **Python:** `3.12.6` (khuyến nghị)
- **RAM:** Tối thiểu `16 GB` để xử lý toàn bộ `16,94 triệu` dòng dữ liệu và huấn luyện mô hình.
- **Ổ cứng:** Còn trống khoảng `10–15 GB` cho dữ liệu gốc và các file `.parquet`.

### Các bước cài đặt môi trường (Windows PowerShell)
1. Clone repository về máy:
   ```powershell
   git clone https://github.com/binh-b-b-b/prj1_network_flow_research.git
   cd prj1_network_flow_research
   ```
2. Tạo và kích hoạt môi trường ảo `.venv`:
   ```powershell
   python -m venv .venv
   .\.venv\Scripts\Activate.ps1
   ```
3. Cài đặt các thư viện cần thiết:
   ```powershell
   pip install -r requirements.txt
   ```

---

## 4. Chuẩn bị dữ liệu
Do kích thước dữ liệu lớn, các file dữ liệu gốc và `.parquet` không được lưu trên GitHub (đã cấu hình trong `.gitignore`). Trước khi chạy pipeline, hãy đặt 2 file sau vào thư mục `data/raw/`:
- `data/raw/NF-ToN-IoT-v2.csv`
- `data/raw/NetFlow_v2_Features.csv`

---

## 5. Hướng dẫn sử dụng

### A. Chạy lại toàn bộ thực nghiệm (Notebooks `01` → `05`)
Mở dự án bằng VS Code hoặc Jupyter, chọn kernel `.venv` và chạy tuần tự 5 notebook theo đúng thứ tự:
1. `notebooks/01_data_audit_eda.ipynb` — Kiểm toán chất lượng dữ liệu, xuất bảng phân bố 10 lớp và biểu đồ EDA vào `reports/`.
2. `notebooks/02_data_preprocessing.ipynb` — Làm sạch (`inf/-inf → NaN → 0`), giữ nguyên outliers/duplicates, chia `train_set.parquet`, `val_set.parquet`, `test_set.parquet` vào `data/processed/`.
3. `notebooks/03_baseline_and_class_weighting.ipynb` — Huấn luyện `E0` và `E0b`, lưu kết quả và Confusion Matrix vào `results/week4/`.
4. `notebooks/04_rus_experiment.ipynb` — Tìm ngưỡng cắt RUS tối ưu trên Validation, huấn luyện `E1`, lưu mô hình và kết quả vào `results/week5/`.
5. `notebooks/05_final_evaluation.ipynb` — Kiểm tra độ ổn định 3 seed (`42, 123, 2026`), tính Per-class PR-AUC và trích xuất Top 15 cặp nhầm lẫn vào `results/week6_7/` và `results/week7/`.

### B. Xem kết quả trên trang Dashboard tương tác
1. **(Nếu vừa chạy lại notebook)** Cập nhật dữ liệu mới nhất cho Dashboard:
   ```powershell
   .\.venv\Scripts\python.exe src\build_dashboard.py
   ```
2. **Mở trang web xem kết quả** bằng một trong hai cách:
   - **Cách 1 (Nhanh nhất):** Nhấp đúp trực tiếp vào file `dashboard/index.html` để mở bằng trình duyệt.
   - **Cách 2 (Qua local server):**
     ```powershell
     .\.venv\Scripts\python.exe -m http.server 8000 --directory dashboard
     ```
     Sau đó truy cập địa chỉ `http://localhost:8000` trên trình duyệt.
