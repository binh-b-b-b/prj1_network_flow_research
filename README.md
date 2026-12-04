# Phân tích ảnh hưởng của mất cân bằng dữ liệu đến khả năng phát hiện các lớp tấn công hiếm trên NF-ToN-IoT-v2

## 1. Mục tiêu nghiên cứu
Nghiên cứu thực nghiệm ảnh hưởng của mất cân bằng dữ liệu (Class Imbalance) trong bài toán phân loại đa lớp lưu lượng mạng trên bộ dữ liệu **NF-ToN-IoT-v2**, đối sánh giữa mô hình cơ sở (Baseline Extra Trees/Random Forest), điều chỉnh trọng số lớp (Class Weighting), Random Under-Sampling (RUS) và Balanced Random Forest (BRF).

## 2. Cấu trúc thư mục
- `data/raw/`: Chứa dữ liệu gốc (`NF-ToN-IoT-v2.csv`, `NetFlow_v2_Features.csv`) - Không chỉnh sửa.
- `data/processed/`: Chứa dữ liệu sau tiền xử lý và các tập Train/Validation/Test (`.parquet`).
- `notebooks/`: Chuỗi 7 Jupyter Notebooks thực nghiệm theo lộ trình 10 tuần (`01` đến `07`).
- `src/`: Các hàm Python dùng chung (tiền xử lý, tính chỉ số đánh giá).
- `reports/figures/` & `reports/tables/`: Hình ảnh biểu đồ và bảng số liệu xuất ra từ thực nghiệm.

## 3. Cài đặt môi trường tái lập
```bash
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt