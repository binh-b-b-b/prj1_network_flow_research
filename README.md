# Phân tích ảnh hưởng của mất cân bằng dữ liệu đến khả năng phát hiện các lớp tấn công hiếm trên NF-ToN-IoT-v2

## 1. Mục tiêu nghiên cứu
Nghiên cứu thực nghiệm ảnh hưởng của mất cân bằng dữ liệu (*Class Imbalance*) trong bài toán phân loại đa lớp lưu lượng mạng trên bộ dữ liệu **NF-ToN-IoT-v2** (`16.940.496` dòng × `41` đặc trưng NetFlow v2), đối sánh 3 chiến lược cốt lõi: **E0 (Baseline ExtraTreesClassifier)**, **E0b (Class Weighting)** và **E1 (Random Under-Sampling — RUS)**; trả lời các câu hỏi nghiên cứu **RQ1–RQ3** (phân bố dữ liệu, tác động của xử lý mất cân bằng và phân tích các lớp thường bị phân loại sai) cùng kiểm chứng 3 giả thuyết **H1–H3**.

## 2. Cấu trúc thư mục
- `data/raw/`: Chứa dữ liệu gốc (`NF-ToN-IoT-v2.csv`, `NetFlow_v2_Features.csv`) — không chỉnh sửa.
- `data/processed/`: Chứa dữ liệu sau tiền xử lý và các tập Train/Validation/Test (`.parquet`, Stratified Split 70/10/20, `RANDOM_SEED = 42`).
- `notebooks/`: Chuỗi 5 Jupyter Notebooks thực nghiệm (`01` đến `05`):
  - `01_data_audit_eda.ipynb`: Kiểm toán dữ liệu & EDA (RQ1).
  - `02_data_preprocessing.ipynb`: Tiền xử lý & chia tập Train/Val/Test cố định.
  - `03_baseline_and_class_weighting.ipynb`: Huấn luyện & đánh giá E0 (Baseline) và E0b (Class Weighting).
  - `04_rus_experiment.ipynb`: Thử nghiệm Random Under-Sampling E1 & so sánh E0–E0b–E1.
  - `05_final_evaluation.ipynb`: Kiểm tra độ ổn định 3 seed, Per-class PR-AUC và phân tích lỗi chuyên sâu (RQ2–RQ3, H1–H3).
- `src/`: Script xây dựng dữ liệu cho Dashboard (`build_dashboard.py`).
- `reports/figures/` & `reports/tables/`: Biểu đồ và bảng số liệu EDA.
- `results/`: Bảng số liệu, log cấu hình và Confusion Matrix theo từng giai đoạn thực nghiệm.
- `dashboard/`: Trang web tương tác xem toàn bộ kết quả thực nghiệm (`dashboard/index.html`).

## 3. Cài đặt môi trường tái lập
```bash
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

## 4. Cập nhật và xem trang kết quả (Dashboard)
```bash
.\.venv\Scripts\python.exe src\build_dashboard.py
```
Sau đó mở trực tiếp `dashboard/index.html` trên trình duyệt.
