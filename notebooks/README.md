# Hướng dẫn chi tiết chuỗi Notebooks thực nghiệm (`01` → `05`)

Thư mục này chứa 5 Jupyter Notebooks thực hiện toàn bộ quy trình nghiên cứu mất cân bằng dữ liệu trên **NF-ToN-IoT-v2** (`16.940.496` dòng × `41` đặc trưng NetFlow v2).

> **Lưu ý:** Cần chạy các notebook **đúng theo thứ tự từ `01` đến `05`** bằng kernel `.venv` (Python `3.12.6`, RAM khuyến nghị `≥ 16 GB`).

---

## 1. `01_data_audit_eda.ipynb` — Kiểm toán dữ liệu & EDA (RQ1)
- **Đầu vào:** `data/raw/NF-ToN-IoT-v2.csv`, `data/raw/NetFlow_v2_Features.csv`
- **Nội dung thực hiện:**
  - Đọc dữ liệu lớn theo khối (`chunksize = 500_000`) để giữ RAM dưới `16 GB`.
  - Kiểm tra giá trị thiếu (`NaN`), giá trị vô cực (`inf/-inf` liên quan `FLOW_DURATION_MILLISECONDS = 0`), dòng trùng lặp và tính nhất quán giữa `Label` và `Attack`.
  - Thống kê phân bố `10` lớp lưu lượng, vẽ biểu đồ tuyến tính & `Log10`, xác định `3` lớp hiếm (`< 0,5%`): `backdoor`, `mitm`, `ransomware`.
- **Đầu ra:** Bảng và biểu đồ EDA trong `reports/tables/` và `reports/figures/`.

## 2. `02_data_preprocessing.ipynb` — Tiền xử lý & Chia tập cố định
- **Đầu vào:** `data/raw/NF-ToN-IoT-v2.csv`
- **Nội dung thực hiện:**
  - Loại bỏ `4` cột định danh/nhãn phụ (`Attack`, `Label`, `IPV4_SRC_ADDR`, `IPV4_DST_ADDR`), giữ lại `41` đặc trưng hành vi NetFlow v2.
  - Làm sạch `inf/-inf → NaN → 0`; giữ nguyên ngoại lai (*outliers*) và dòng trùng lặp (*duplicates*) để bảo toàn đặc trưng tấn công tự động.
  - Chia **Stratified Split** 2 bước (`RANDOM_SEED = 42`) theo tỷ lệ **70% / 10% / 20%**:
    - Train: `11.858.346` mẫu
    - Validation: `1.694.050` mẫu
    - Test: `3.388.100` mẫu
- **Đầu ra:** `data/processed/train_set.parquet`, `val_set.parquet`, `test_set.parquet`.

## 3. `03_baseline_and_class_weighting.ipynb` — Baseline (E0) & Class Weighting (E0b)
- **Đầu vào:** `data/processed/{train,val,test}_set.parquet`
- **Nội dung thực hiện:**
  - Huấn luyện **E0 (Baseline)**: `ExtraTreesClassifier(n_estimators=100, max_depth=25, min_samples_leaf=2, max_features='sqrt', class_weight=None, random_state=42)`.
  - Huấn luyện **E0b (Class Weighting)**: cùng cấu hình E0 nhưng đặt `class_weight='balanced'`.
  - Đánh giá trên tập Test (`3.388.100` mẫu), theo dõi thời gian chạy, RAM và vẽ Confusion Matrix so sánh `E0` vs `E0b`.
- **Đầu ra:** `results/week4/` (log JSON, bảng so sánh `overall_comparison_E0_vs_E0b.csv`, `per_class_comparison_E0_vs_E0b.csv`, Confusion Matrix).

## 4. `04_rus_experiment.ipynb` — Thử nghiệm Random Under-Sampling (E1)
- **Đầu vào:** `data/processed/{train,val,test}_set.parquet` và kết quả Tuần 4 từ `results/week4/`
- **Nội dung thực hiện:**
  - Chỉ áp dụng `RandomUnderSampler` (`RANDOM_SEED = 42`) trên tập Train; khảo sát các ngưỡng cắt `Cap` (`500.000`, `250.000`, `100.000`) trên tập Validation để chọn cấu hình tối ưu (`Cap = 250.000` mẫu/lớp).
  - Huấn luyện mô hình **E1** bằng đúng siêu tham số của E0, đánh giá trên tập Test và lập bảng đối chiếu `E0 – E0b – E1`.
  - Hiển thị bảng `Precision / Recall / F1` chi tiết cho `10` lớp và vẽ Confusion Matrix chuẩn hóa của E1.
- **Đầu ra:** `results/week5/` (`e1_rus_model.joblib`, `E1_per_class_metrics.csv`, `overall_comparison_E0_E0b_E1.csv`, `E1_confusion_matrix_normalized.png`, biểu đồ 3 lớp hiếm).

## 5. `05_final_evaluation.ipynb` — Độ ổn định, PR-AUC & Phân tích lỗi (RQ3)
- **Đầu vào:** `data/processed/{train,test}_set.parquet` và `results/week5/e1_rus_model.joblib`
- **Nội dung thực hiện:**
  - Tổng hợp bảng so sánh cuối cùng `E0 – E0b – E1`.
  - Kiểm tra độ ổn định của cấu hình `E1 (RUS)` qua 3 giá trị seed (`42`, `123`, `2026`).
  - Tính **Per-class PR-AUC (One-vs-Rest)** cho cả `10` lớp trên tập Test.
  - Vẽ Confusion Matrix chuẩn hóa theo hàng của mô hình đại diện và trích xuất **Top 15 cặp nhầm lẫn phổ biến nhất** để trả lời **RQ3** và kiểm chứng **H1–H3**.
- **Đầu ra:** `results/week6_7/` và `results/week7/`.
