window.DASHBOARD_DATA = {
  "meta": {
    "project_title": "NF-ToN-IoT-v2 Network Flow Intrusion Detection",
    "total_rows": 16940496,
    "train_rows": 11858346,
    "val_rows": 1694050,
    "test_rows": 3388100,
    "n_features": 41,
    "n_classes": 10,
    "rare_classes": [
      "backdoor",
      "mitm",
      "ransomware"
    ],
    "random_seed": 42
  },
  "eda_distribution": [
    {
      "Attack_Class": "Benign",
      "Sample_Count": 6099469,
      "Percentage (%)": 36.005256280571714,
      "Imbalance_Ratio (vs Max)": 1.0,
      "Scale_Group": "Lớp đa số (Majority)"
    },
    {
      "Attack_Class": "scanning",
      "Sample_Count": 3781419,
      "Percentage (%)": 22.32177263286742,
      "Imbalance_Ratio (vs Max)": 1.613010618500621,
      "Scale_Group": "Lớp đa số (Majority)"
    },
    {
      "Attack_Class": "xss",
      "Sample_Count": 2455020,
      "Percentage (%)": 14.492019596120445,
      "Imbalance_Ratio (vs Max)": 2.4844885174051536,
      "Scale_Group": "Lớp đa số (Majority)"
    },
    {
      "Attack_Class": "ddos",
      "Sample_Count": 2026234,
      "Percentage (%)": 11.960889456837627,
      "Imbalance_Ratio (vs Max)": 3.010249063040103,
      "Scale_Group": "Lớp đa số (Majority)"
    },
    {
      "Attack_Class": "password",
      "Sample_Count": 1153323,
      "Percentage (%)": 6.808082832993792,
      "Imbalance_Ratio (vs Max)": 5.288604319865294,
      "Scale_Group": "Lớp đa số (Majority)"
    },
    {
      "Attack_Class": "dos",
      "Sample_Count": 712609,
      "Percentage (%)": 4.206541532195987,
      "Imbalance_Ratio (vs Max)": 8.559348815409292,
      "Scale_Group": "Lớp trung bình (Moderate)"
    },
    {
      "Attack_Class": "injection",
      "Sample_Count": 684465,
      "Percentage (%)": 4.040407081351101,
      "Imbalance_Ratio (vs Max)": 8.911294222494941,
      "Scale_Group": "Lớp trung bình (Moderate)"
    },
    {
      "Attack_Class": "backdoor",
      "Sample_Count": 16809,
      "Percentage (%)": 0.09922377715504906,
      "Imbalance_Ratio (vs Max)": 362.86923671842465,
      "Scale_Group": "Lớp hiếm (Rare / Minority)"
    },
    {
      "Attack_Class": "mitm",
      "Sample_Count": 7723,
      "Percentage (%)": 0.04558898393529918,
      "Imbalance_Ratio (vs Max)": 789.779748802279,
      "Scale_Group": "Lớp hiếm (Rare / Minority)"
    },
    {
      "Attack_Class": "ransomware",
      "Sample_Count": 3425,
      "Percentage (%)": 0.020217825971565413,
      "Imbalance_Ratio (vs Max)": 1780.8668613138686,
      "Scale_Group": "Lớp hiếm (Rare / Minority)"
    }
  ],
  "eda_audit": [
    {
      "Column": "IPV4_SRC_ADDR",
      "Dtype": "str",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "L4_SRC_PORT",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "IPV4_DST_ADDR",
      "Dtype": "str",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "L4_DST_PORT",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "PROTOCOL",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "L7_PROTO",
      "Dtype": "float64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "IN_BYTES",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "IN_PKTS",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "OUT_BYTES",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "OUT_PKTS",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "TCP_FLAGS",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "CLIENT_TCP_FLAGS",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "SERVER_TCP_FLAGS",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "FLOW_DURATION_MILLISECONDS",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "DURATION_IN",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "DURATION_OUT",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "MIN_TTL",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "MAX_TTL",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "LONGEST_FLOW_PKT",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "SHORTEST_FLOW_PKT",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "MIN_IP_PKT_LEN",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "MAX_IP_PKT_LEN",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "SRC_TO_DST_SECOND_BYTES",
      "Dtype": "float64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "DST_TO_SRC_SECOND_BYTES",
      "Dtype": "float64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "RETRANSMITTED_IN_BYTES",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "RETRANSMITTED_IN_PKTS",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "RETRANSMITTED_OUT_BYTES",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "RETRANSMITTED_OUT_PKTS",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "SRC_TO_DST_AVG_THROUGHPUT",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "DST_TO_SRC_AVG_THROUGHPUT",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "NUM_PKTS_UP_TO_128_BYTES",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "NUM_PKTS_128_TO_256_BYTES",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "NUM_PKTS_256_TO_512_BYTES",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "NUM_PKTS_512_TO_1024_BYTES",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "NUM_PKTS_1024_TO_1514_BYTES",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "TCP_WIN_MAX_IN",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "TCP_WIN_MAX_OUT",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "ICMP_TYPE",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "ICMP_IPV4_TYPE",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "DNS_QUERY_ID",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "DNS_QUERY_TYPE",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "DNS_TTL_ANSWER",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "FTP_COMMAND_RET_CODE",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "Label",
      "Dtype": "int64",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    },
    {
      "Column": "Attack",
      "Dtype": "str",
      "Null_Count": 0,
      "Null_Pct (%)": 0.0,
      "Inf_Count": 0,
      "Inf_Pct (%)": 0.0
    }
  ],
  "model_configs": {
    "E0": {
      "summary": {
        "Experiment": "E0_Baseline",
        "Model_Type": "ExtraTreesClassifier",
        "Class_Weight": "None",
        "Accuracy": 0.9648021014728019,
        "Macro_F1 (Test)": 0.902834627405223,
        "Weighted_F1 (Test)": 0.9643836737790243,
        "Train_Macro_F1": 0.9060800715722526,
        "Val_Macro_F1": 0.9037757563595008,
        "Overfit_Gap (Train-Val)": 0.002304315212751762,
        "Train_Time_Sec": 444.89050030708313,
        "Predict_Time_Sec": 10.03127908706665,
        "Peak_RAM_MB": 452.6171875,
        "Model_RAM_Delta_MB": 0.0
      },
      "model_params": {
        "bootstrap": false,
        "ccp_alpha": 0.0,
        "class_weight": null,
        "criterion": "gini",
        "max_depth": 25,
        "max_features": "sqrt",
        "max_leaf_nodes": null,
        "max_samples": null,
        "min_impurity_decrease": 0.0,
        "min_samples_leaf": 2,
        "min_samples_split": 2,
        "min_weight_fraction_leaf": 0.0,
        "monotonic_cst": null,
        "n_estimators": 100,
        "n_jobs": -1,
        "oob_score": false,
        "random_state": 42,
        "verbose": 0,
        "warm_start": false
      }
    },
    "E0b": {
      "summary": {
        "Experiment": "E0b_ClassWeight",
        "Model_Type": "ExtraTreesClassifier",
        "Class_Weight": "balanced",
        "Accuracy": 0.9564089017443405,
        "Macro_F1 (Test)": 0.8564081776240858,
        "Weighted_F1 (Test)": 0.9583010409239616,
        "Train_Macro_F1": 0.8594387713759615,
        "Val_Macro_F1": 0.8550019272007316,
        "Overfit_Gap (Train-Val)": 0.004436844175229826,
        "Train_Time_Sec": 682.628532409668,
        "Predict_Time_Sec": 10.409218072891235,
        "Peak_RAM_MB": 285.19921875,
        "Model_RAM_Delta_MB": 0.0
      },
      "model_params": {
        "bootstrap": false,
        "ccp_alpha": 0.0,
        "class_weight": "balanced",
        "criterion": "gini",
        "max_depth": 25,
        "max_features": "sqrt",
        "max_leaf_nodes": null,
        "max_samples": null,
        "min_impurity_decrease": 0.0,
        "min_samples_leaf": 2,
        "min_samples_split": 2,
        "min_weight_fraction_leaf": 0.0,
        "monotonic_cst": null,
        "n_estimators": 100,
        "n_jobs": -1,
        "oob_score": false,
        "random_state": 42,
        "verbose": 0,
        "warm_start": false
      }
    },
    "E1": {
      "summary": {
        "Experiment": "E1_RUS",
        "Model_Type": "ExtraTreesClassifier (RUS cap=250,000)",
        "Class_Weight": "None",
        "Accuracy": 0.9632159617484726,
        "Macro_F1 (Test)": 0.9027208599193223,
        "Weighted_F1 (Test)": 0.9635336008625154,
        "Train_Macro_F1": 0.9172864796085166,
        "Val_Macro_F1": 0.9041345491124474,
        "Train_Time_Sec": 48.64463567733765,
        "Predict_Time_Sec": 18.438035011291504,
        "Peak_RAM_MB": 2942.8828125,
        "RUS_Cap": 250000
      },
      "model_params": {
        "bootstrap": false,
        "ccp_alpha": 0.0,
        "class_weight": null,
        "criterion": "gini",
        "max_depth": 25,
        "max_features": "sqrt",
        "max_leaf_nodes": null,
        "max_samples": null,
        "min_impurity_decrease": 0.0,
        "min_samples_leaf": 2,
        "min_samples_split": 2,
        "min_weight_fraction_leaf": 0.0,
        "monotonic_cst": null,
        "n_estimators": 100,
        "n_jobs": -1,
        "oob_score": false,
        "random_state": 42,
        "verbose": 0,
        "warm_start": false
      }
    }
  },
  "low_performing": [
    {
      "Lớp hiệu năng thấp": "mitm",
      "Số mẫu Test": 1544,
      "Precision": 0.07226151787421144,
      "Recall": 0.4896373056994819,
      "F1-score": 0.12593703148425786,
      "Hay bị nhầm thành lớp": "dos",
      "Số mẫu bị nhầm": 731,
      "Tỷ lệ nhầm (%)": 47.34
    },
    {
      "Lớp hiệu năng thấp": "injection",
      "Số mẫu Test": 136893,
      "Precision": 0.7095053198923261,
      "Recall": 0.852958149795826,
      "F1-score": 0.7746463922723774,
      "Hay bị nhầm thành lớp": "xss",
      "Số mẫu bị nhầm": 8675,
      "Tỷ lệ nhầm (%)": 6.34
    }
  ],
  "overall_comparison": [
    {
      "Experiment": "E0_Baseline",
      "Model_Type": "ExtraTreesClassifier",
      "Class_Weight": NaN,
      "Accuracy": 0.9648021014728019,
      "Macro_F1 (Test)": 0.902834627405223,
      "Weighted_F1 (Test)": 0.9643836737790243,
      "Train_Macro_F1": 0.9060800715722526,
      "Val_Macro_F1": 0.9037757563595008,
      "Overfit_Gap (Train-Val)": 0.002304315212751762,
      "Train_Time_Sec": 444.89050030708313,
      "Predict_Time_Sec": 10.03127908706665,
      "Peak_RAM_MB": 452.6171875,
      "Model_RAM_Delta_MB": 0.0,
      "RUS_Cap": NaN
    },
    {
      "Experiment": "E0b_ClassWeight",
      "Model_Type": "ExtraTreesClassifier",
      "Class_Weight": "balanced",
      "Accuracy": 0.9564089017443405,
      "Macro_F1 (Test)": 0.8564081776240858,
      "Weighted_F1 (Test)": 0.9583010409239616,
      "Train_Macro_F1": 0.8594387713759615,
      "Val_Macro_F1": 0.8550019272007316,
      "Overfit_Gap (Train-Val)": 0.004436844175229826,
      "Train_Time_Sec": 682.628532409668,
      "Predict_Time_Sec": 10.409218072891235,
      "Peak_RAM_MB": 285.19921875,
      "Model_RAM_Delta_MB": 0.0,
      "RUS_Cap": NaN
    },
    {
      "Experiment": "E1_RUS",
      "Model_Type": "ExtraTreesClassifier (RUS cap=250,000)",
      "Class_Weight": NaN,
      "Accuracy": 0.9632159617484726,
      "Macro_F1 (Test)": 0.9027208599193223,
      "Weighted_F1 (Test)": 0.9635336008625154,
      "Train_Macro_F1": 0.9172864796085166,
      "Val_Macro_F1": 0.9041345491124474,
      "Overfit_Gap (Train-Val)": NaN,
      "Train_Time_Sec": 48.64463567733765,
      "Predict_Time_Sec": 18.438035011291504,
      "Peak_RAM_MB": 2942.8828125,
      "Model_RAM_Delta_MB": NaN,
      "RUS_Cap": 250000.0
    }
  ],
  "per_class_e0_e0b": [
    {
      "Class": "ransomware",
      "Support (Test)": 685,
      "E0_Baseline_Precision": 0.9896142433234422,
      "E0_Baseline_Recall": 0.9737226277372263,
      "E0_Baseline_F1": 0.9816041206769683,
      "E0b_ClassWeight_Precision": 0.9288645690834473,
      "E0b_ClassWeight_Recall": 0.9912408759124087,
      "E0b_ClassWeight_F1": 0.9590395480225988,
      "Delta_Precision": -0.06074967423999489,
      "Delta_Recall": 0.017518248175182438,
      "Delta_F1": -0.022564572654369508
    },
    {
      "Class": "mitm",
      "Support (Test)": 1544,
      "E0_Baseline_Precision": 0.9796334012219959,
      "E0_Baseline_Recall": 0.3115284974093264,
      "E0_Baseline_F1": 0.4727272727272727,
      "E0b_ClassWeight_Precision": 0.07226151787421144,
      "E0b_ClassWeight_Recall": 0.4896373056994819,
      "E0b_ClassWeight_F1": 0.12593703148425786,
      "Delta_Precision": -0.9073718833477845,
      "Delta_Recall": 0.17810880829015546,
      "Delta_F1": -0.34679024124301483
    },
    {
      "Class": "backdoor",
      "Support (Test)": 3362,
      "E0_Baseline_Precision": 0.9997014925373134,
      "E0_Baseline_Recall": 0.9961332540154669,
      "E0_Baseline_F1": 0.9979141835518475,
      "E0b_ClassWeight_Precision": 0.9997017596182524,
      "E0b_ClassWeight_Recall": 0.9970255800118977,
      "E0b_ClassWeight_F1": 0.9983618763961281,
      "Delta_Precision": 2.67080938920472e-07,
      "Delta_Recall": 0.0008923259964307428,
      "Delta_F1": 0.0004476928442805894
    },
    {
      "Class": "injection",
      "Support (Test)": 136893,
      "E0_Baseline_Precision": 0.9364253150016154,
      "E0_Baseline_Recall": 0.7622303550948551,
      "E0_Baseline_F1": 0.8403961002090037,
      "E0b_ClassWeight_Precision": 0.7095053198923261,
      "E0b_ClassWeight_Recall": 0.852958149795826,
      "E0b_ClassWeight_F1": 0.7746463922723774,
      "Delta_Precision": -0.22691999510928929,
      "Delta_Recall": 0.09072779470097081,
      "Delta_F1": -0.06574970793662627
    },
    {
      "Class": "dos",
      "Support (Test)": 142522,
      "E0_Baseline_Precision": 0.8999238395735016,
      "E0_Baseline_Recall": 0.9285654144623287,
      "E0_Baseline_F1": 0.9140203052697009,
      "E0b_ClassWeight_Precision": 0.9003154227283036,
      "E0b_ClassWeight_Recall": 0.9192475547634751,
      "E0b_ClassWeight_F1": 0.9096829965178568,
      "Delta_Precision": 0.0003915831548019222,
      "Delta_Recall": -0.00931785969885357,
      "Delta_F1": -0.004337308751844127
    },
    {
      "Class": "password",
      "Support (Test)": 230665,
      "E0_Baseline_Precision": 0.9346343787905043,
      "E0_Baseline_Recall": 0.9353434634643314,
      "E0_Baseline_F1": 0.9349887866870348,
      "E0b_ClassWeight_Precision": 0.934104242466445,
      "E0b_ClassWeight_Recall": 0.9304879370515683,
      "E0b_ClassWeight_F1": 0.9322925829157952,
      "Delta_Precision": -0.0005301363240592938,
      "Delta_Recall": -0.0048555264127631,
      "Delta_F1": -0.0026962037712395803
    },
    {
      "Class": "ddos",
      "Support (Test)": 405247,
      "E0_Baseline_Precision": 0.9767724686668358,
      "E0_Baseline_Recall": 0.9790670874799814,
      "E0_Baseline_F1": 0.9779184320336781,
      "E0b_ClassWeight_Precision": 0.9866099151314428,
      "E0b_ClassWeight_Recall": 0.9409199821343527,
      "E0b_ClassWeight_F1": 0.9632234343403724,
      "Delta_Precision": 0.009837446464607047,
      "Delta_Recall": -0.03814710534562871,
      "Delta_F1": -0.014694997693305734
    },
    {
      "Class": "xss",
      "Support (Test)": 491004,
      "E0_Baseline_Precision": 0.9208111165593955,
      "E0_Baseline_Recall": 0.9714421878436835,
      "E0_Baseline_F1": 0.9454492837505426,
      "E0b_ClassWeight_Precision": 0.9462706459729454,
      "E0b_ClassWeight_Recall": 0.9283244128357406,
      "E0b_ClassWeight_F1": 0.9372116262429372,
      "Delta_Precision": 0.025459529413549897,
      "Delta_Recall": -0.04311777500794289,
      "Delta_F1": -0.008237657507605411
    },
    {
      "Class": "scanning",
      "Support (Test)": 756284,
      "E0_Baseline_Precision": 0.980821499668215,
      "E0_Baseline_Recall": 0.9772109419212889,
      "E0_Baseline_F1": 0.979012891910366,
      "E0b_ClassWeight_Precision": 0.9765558985438112,
      "E0b_ClassWeight_Recall": 0.9825925181545557,
      "E0b_ClassWeight_F1": 0.9795649081920299,
      "Delta_Precision": -0.004265601124403773,
      "Delta_Recall": 0.005381576233266849,
      "Delta_F1": 0.0005520162816639029
    },
    {
      "Class": "Benign",
      "Support (Test)": 1219894,
      "E0_Baseline_Precision": 0.9856644730460857,
      "E0_Baseline_Recall": 0.9829690120617037,
      "E0_Baseline_F1": 0.9843148972358167,
      "E0b_ClassWeight_Precision": 0.9903848788064697,
      "E0b_ClassWeight_Recall": 0.9779366076068904,
      "E0b_ClassWeight_F1": 0.9841213798565038,
      "Delta_Precision": 0.004720405760384017,
      "Delta_Recall": -0.005032404454813344,
      "Delta_F1": -0.0001935173793128353
    }
  ],
  "per_class_e1": [
    {
      "Class": "Benign",
      "precision": 0.9923747793454895,
      "recall": 0.9774431221073306,
      "f1-score": 0.9848523580871327,
      "support": 1219894.0
    },
    {
      "Class": "backdoor",
      "precision": 0.9991055456171736,
      "recall": 0.9967281380130875,
      "f1-score": 0.9979154258487195,
      "support": 3362.0
    },
    {
      "Class": "ddos",
      "precision": 0.9894405774421373,
      "recall": 0.9579540379077451,
      "f1-score": 0.9734427618925825,
      "support": 405247.0
    },
    {
      "Class": "dos",
      "precision": 0.8737870409015025,
      "recall": 0.9401355580191129,
      "f1-score": 0.9057478723476168,
      "support": 142522.0
    },
    {
      "Class": "injection",
      "precision": 0.7965730951512942,
      "recall": 0.8619140496592229,
      "f1-score": 0.8279564233461397,
      "support": 136893.0
    },
    {
      "Class": "mitm",
      "precision": 0.7968299711815562,
      "recall": 0.358160621761658,
      "f1-score": 0.4941912421805183,
      "support": 1544.0
    },
    {
      "Class": "password",
      "precision": 0.9348933467559009,
      "recall": 0.9380790323629506,
      "f1-score": 0.93648348033827,
      "support": 230665.0
    },
    {
      "Class": "ransomware",
      "precision": 0.9700427960057061,
      "recall": 0.9927007299270073,
      "f1-score": 0.9812409812409812,
      "support": 685.0
    },
    {
      "Class": "scanning",
      "precision": 0.9746661873794974,
      "recall": 0.9859312110265456,
      "f1-score": 0.98026633642475,
      "support": 756284.0
    },
    {
      "Class": "xss",
      "precision": 0.9446165865409069,
      "recall": 0.9456073677607515,
      "f1-score": 0.9451117174865118,
      "support": 491004.0
    }
  ],
  "rus_tuning": [
    {
      "Cap_Max_Samples": 500000,
      "Train_Samples_After_RUS": 3497521,
      "RUS_Time_Sec": 108.19692873954773,
      "Train_Time_Sec": 115.04086947441101,
      "Val_Accuracy": 0.963086685753077,
      "Val_Macro_F1": 0.9036773578442858
    },
    {
      "Cap_Max_Samples": 250000,
      "Train_Samples_After_RUS": 1769570,
      "RUS_Time_Sec": 96.57949137687683,
      "Train_Time_Sec": 50.260623931884766,
      "Val_Accuracy": 0.96323249018624,
      "Val_Macro_F1": 0.9041345491124474
    },
    {
      "Cap_Max_Samples": 100000,
      "Train_Samples_After_RUS": 719570,
      "RUS_Time_Sec": 85.89859008789062,
      "Train_Time_Sec": 16.652010679244995,
      "Val_Accuracy": 0.9644225377054987,
      "Val_Macro_F1": 0.896960922434056
    }
  ],
  "rus_counts": [
    {
      "Attack": "Benign",
      "Before_RUS": 4269628,
      "After_RUS": 250000,
      "Reduction_Pct": 94.14468895182438
    },
    {
      "Attack": "backdoor",
      "Before_RUS": 11766,
      "After_RUS": 11766,
      "Reduction_Pct": 0.0
    },
    {
      "Attack": "ddos",
      "Before_RUS": 1418364,
      "After_RUS": 250000,
      "Reduction_Pct": 82.37405912727621
    },
    {
      "Attack": "dos",
      "Before_RUS": 498826,
      "After_RUS": 250000,
      "Reduction_Pct": 49.8823236960383
    },
    {
      "Attack": "injection",
      "Before_RUS": 479125,
      "After_RUS": 250000,
      "Reduction_Pct": 47.82154969997391
    },
    {
      "Attack": "mitm",
      "Before_RUS": 5407,
      "After_RUS": 5407,
      "Reduction_Pct": 0.0
    },
    {
      "Attack": "password",
      "Before_RUS": 807326,
      "After_RUS": 250000,
      "Reduction_Pct": 69.03357503660231
    },
    {
      "Attack": "ransomware",
      "Before_RUS": 2397,
      "After_RUS": 2397,
      "Reduction_Pct": 0.0
    },
    {
      "Attack": "scanning",
      "Before_RUS": 2646993,
      "After_RUS": 250000,
      "Reduction_Pct": 90.55532069786358
    },
    {
      "Attack": "xss",
      "Before_RUS": 1718514,
      "After_RUS": 250000,
      "Reduction_Pct": 85.45254795713039
    }
  ],
  "stability_e1": [
    {
      "Seed": 42,
      "Accuracy": 0.9632159617484726,
      "Macro_F1": 0.9027208599193223,
      "Train_Time_Sec": 59.785706758499146
    },
    {
      "Seed": 123,
      "Accuracy": 0.9612145450252354,
      "Macro_F1": 0.8996832161436521,
      "Train_Time_Sec": 54.71257495880127
    },
    {
      "Seed": 2026,
      "Accuracy": 0.9608228800802809,
      "Macro_F1": 0.8999395794976003,
      "Train_Time_Sec": 53.57623791694641
    }
  ],
  "pr_auc": [
    {
      "Class": "backdoor",
      "PR_AUC": 0.9988822599531314,
      "Is_Rare": true
    },
    {
      "Class": "Benign",
      "PR_AUC": 0.9976521622980931,
      "Is_Rare": false
    },
    {
      "Class": "scanning",
      "PR_AUC": 0.9974173463377513,
      "Is_Rare": false
    },
    {
      "Class": "ddos",
      "PR_AUC": 0.9956625393560119,
      "Is_Rare": false
    },
    {
      "Class": "password",
      "PR_AUC": 0.9871298876587429,
      "Is_Rare": false
    },
    {
      "Class": "xss",
      "PR_AUC": 0.9852723141113392,
      "Is_Rare": false
    },
    {
      "Class": "ransomware",
      "PR_AUC": 0.9840582881611686,
      "Is_Rare": true
    },
    {
      "Class": "dos",
      "PR_AUC": 0.9550498852657561,
      "Is_Rare": false
    },
    {
      "Class": "injection",
      "PR_AUC": 0.9305028362688532,
      "Is_Rare": false
    },
    {
      "Class": "mitm",
      "PR_AUC": 0.3818212369908691,
      "Is_Rare": true
    }
  ],
  "confusion_pairs": [
    {
      "True_Class": "Benign",
      "Predicted_Class": "scanning",
      "Error_Count": 21438,
      "Row_Error_Rate": 0.017573658039141106
    },
    {
      "True_Class": "injection",
      "Predicted_Class": "xss",
      "Error_Count": 9560,
      "Row_Error_Rate": 0.06983556500332376
    },
    {
      "True_Class": "xss",
      "Predicted_Class": "password",
      "Error_Count": 9139,
      "Row_Error_Rate": 0.018612882990769932
    },
    {
      "True_Class": "xss",
      "Predicted_Class": "injection",
      "Error_Count": 9059,
      "Row_Error_Rate": 0.018449951527889794
    },
    {
      "True_Class": "dos",
      "Predicted_Class": "xss",
      "Error_Count": 8370,
      "Row_Error_Rate": 0.0587277753609969
    },
    {
      "True_Class": "Benign",
      "Predicted_Class": "mitm",
      "Error_Count": 8272,
      "Row_Error_Rate": 0.006780917030496093
    },
    {
      "True_Class": "dos",
      "Predicted_Class": "mitm",
      "Error_Count": 8231,
      "Row_Error_Rate": 0.05775248733528859
    },
    {
      "True_Class": "password",
      "Predicted_Class": "injection",
      "Error_Count": 7811,
      "Row_Error_Rate": 0.03386296143758264
    },
    {
      "True_Class": "scanning",
      "Predicted_Class": "Benign",
      "Error_Count": 7479,
      "Row_Error_Rate": 0.009889142174103908
    },
    {
      "True_Class": "ddos",
      "Predicted_Class": "injection",
      "Error_Count": 5919,
      "Row_Error_Rate": 0.014605907014734224
    },
    {
      "True_Class": "injection",
      "Predicted_Class": "password",
      "Error_Count": 4785,
      "Row_Error_Rate": 0.03495430737875567
    },
    {
      "True_Class": "password",
      "Predicted_Class": "xss",
      "Error_Count": 4287,
      "Row_Error_Rate": 0.01858539440313875
    },
    {
      "True_Class": "xss",
      "Predicted_Class": "dos",
      "Error_Count": 3826,
      "Row_Error_Rate": 0.00779219721224267
    },
    {
      "True_Class": "Benign",
      "Predicted_Class": "xss",
      "Error_Count": 3754,
      "Row_Error_Rate": 0.003077316553733357
    },
    {
      "True_Class": "ddos",
      "Predicted_Class": "dos",
      "Error_Count": 3684,
      "Row_Error_Rate": 0.009090752059854854
    }
  ],
  "figures": {
    "cm_e0": "assets/confusion_matrix_E0.png",
    "cm_e0b": "assets/confusion_matrix_E0b.png",
    "cm_e1": "assets/E1_confusion_matrix_normalized.png",
    "e1_rare_metrics": "assets/E1_rare_classes_metrics.png",
    "final_cm": "assets/final_confusion_matrix_normalized.png"
  }
};
