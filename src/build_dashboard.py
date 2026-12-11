"""Build static dashboard data (dashboard/data.js) and copy figures into dashboard/assets/."""

import json
import shutil
from pathlib import Path
import pandas as pd

ROOT = Path(__file__).resolve().parent.parent
DASH_DIR = ROOT / "dashboard"
ASSETS_DIR = DASH_DIR / "assets"
DASH_DIR.mkdir(parents=True, exist_ok=True)
ASSETS_DIR.mkdir(parents=True, exist_ok=True)


def read_csv_records(rel_path: str):
    path = ROOT / rel_path
    if not path.exists():
        return []
    df = pd.read_csv(path)
    df = df.where(pd.notnull(df), None)
    return df.to_dict(orient="records")


def read_json_file(rel_path: str):
    path = ROOT / rel_path
    if not path.exists():
        return {}
    return json.loads(path.read_text(encoding="utf-8"))


def copy_figure(src_rel: str, dst_name: str):
    src = ROOT / src_rel
    if src.exists():
        shutil.copy2(src, ASSETS_DIR / dst_name)
        return f"assets/{dst_name}"
    return None


def main():
    # Per-class E1 normalization (rename first unnamed column to Class)
    e1_pc_path = ROOT / "results/week5/E1_per_class_metrics.csv"
    e1_per_class = []
    if e1_pc_path.exists():
        df = pd.read_csv(e1_pc_path)
        if df.columns[0].startswith("Unnamed"):
            df = df.rename(columns={df.columns[0]: "Class"})
        df = df.where(pd.notnull(df), None)
        e1_per_class = df.to_dict(orient="records")

    data = {
        "meta": {
            "project_title": "NF-ToN-IoT-v2 Network Flow Intrusion Detection",
            "total_rows": 16940496,
            "train_rows": 11858346,
            "val_rows": 1694050,
            "test_rows": 3388100,
            "n_features": 41,
            "n_classes": 10,
            "rare_classes": ["backdoor", "mitm", "ransomware"],
            "random_seed": 42,
        },
        "eda_distribution": read_csv_records("reports/tables/week2_attack_distribution.csv"),
        "eda_audit": read_csv_records("reports/tables/week2_data_quality_audit.csv"),
        "model_configs": {
            "E0": read_json_file("results/week4/E0_Baseline_config_and_log.json"),
            "E0b": read_json_file("results/week4/E0b_ClassWeight_config_and_log.json"),
            "E1": read_json_file("results/week5/E1_RUS_config_and_log.json"),
        },
        "low_performing": read_csv_records("results/week4/low_performing_classes_analysis.csv"),
        "overall_comparison": read_csv_records("results/week5/overall_comparison_E0_E0b_E1.csv"),
        "per_class_e0_e0b": read_csv_records("results/week4/per_class_comparison_E0_vs_E0b.csv"),
        "per_class_e1": e1_per_class,
        "rus_tuning": read_csv_records("results/week5/E1_rus_validation_tuning.csv"),
        "rus_counts": read_csv_records("results/week5/E1_rus_class_counts.csv"),
        "stability_e1": read_csv_records("results/week6_7/E1_stability_3_seeds.csv"),
        "pr_auc": read_csv_records("results/week7/final_per_class_pr_auc.csv"),
        "confusion_pairs": read_csv_records("results/week7/top_15_confusion_pairs.csv"),
        "feature_importance": read_csv_records("results/week8/feature_importance_all_41.csv"),
        "permutation_importance": read_csv_records("results/week8/permutation_importance_val_sample.csv"),
        "rare_misclassified": read_csv_records("results/week8/rare_class_misclassified_samples.csv"),
        "figures": {
            "cm_e0": copy_figure(
                "results/week4/confusion_matrix_E0.png",
                "confusion_matrix_E0.png",
            ),
            "cm_e0b": copy_figure(
                "results/week4/confusion_matrix_E0b.png",
                "confusion_matrix_E0b.png",
            ),
            "cm_e1": copy_figure(
                "results/week5/E1_confusion_matrix_normalized.png",
                "E1_confusion_matrix_normalized.png",
            ),
            "e1_rare_metrics": copy_figure(
                "results/week5/E1_rare_classes_metrics.png",
                "E1_rare_classes_metrics.png",
            ),
            "final_cm": copy_figure(
                "results/week7/final_confusion_matrix_normalized.png",
                "final_confusion_matrix_normalized.png",
            ),
            "top10_fi": copy_figure(
                "results/week8/top10_impurity_feature_importance.png",
                "top10_impurity_feature_importance.png",
            ),
        },
    }

    out_js = DASH_DIR / "data.js"
    out_js.write_text(
        "window.DASHBOARD_DATA = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n",
        encoding="utf-8",
    )
    print(f"Generated {out_js} ({out_js.stat().st_size:,} bytes)")


if __name__ == "__main__":
    main()
