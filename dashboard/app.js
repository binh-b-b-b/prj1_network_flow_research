(function () {
  const D = window.DASHBOARD_DATA;
  if (!D) {
    document.body.innerHTML = "<p style='padding:32px'>Không tìm thấy data.js. Hãy chạy <code>python src/build_dashboard.py</code>.</p>";
    return;
  }

  const RARE = new Set(D.meta.rare_classes || ["backdoor", "mitm", "ransomware"]);
  const fmtInt = (n) => (n == null ? "—" : Number(n).toLocaleString("vi-VN"));
  const fmtPct = (n) => (n == null ? "—" : (Number(n) * 100).toFixed(2) + "%");
  const fmtDec = (n, d = 4) => (n == null ? "—" : Number(n).toFixed(d));
  const fmtDelta = (n) => {
    if (n == null) return "—";
    const v = Number(n);
    return (v >= 0 ? "+" : "") + v.toFixed(4);
  };

  // Navigation
  const tabMeta = {
    overview: ["Tổng quan kết quả nghiên cứu", "Phát hiện xâm nhập đa lớp trên 16,94 triệu luồng mạng NF-ToN-IoT-v2"],
    eda: ["Dữ liệu & EDA (Tuần 2–3)", "Thiết lập dữ liệu cố định, kiểm toán chất lượng và phân bố 10 lớp"],
    e0: ["E0 — Baseline (ExtraTreesClassifier)", "Huấn luyện trên toàn bộ 11.858.346 mẫu Train không cân bằng lại lớp"],
    e0b: ["E0b — Class Weighting (Balanced)", "Gán trọng số nghịch đảo tần suất lớp (class_weight='balanced') trên tập Train"],
    e1: ["E1 — Random Under-Sampling (RUS)", "Cắt giảm các lớp đa số trên tập Train (Cap = 250.000 mẫu/lớp, Seed = 42)"],
    compare: ["So sánh các Model (E0 – E0b – E1)", "Đối chiếu toàn diện hiệu năng, độ nhạy lớp hiếm và tốc độ huấn luyện (RQ2)"],
    evaluation: ["Độ ổn định & Phân tích lỗi (RQ3)", "Kiểm tra 3 seed, PR-AUC (One-vs-Rest), Confusion Matrix và các lớp thường bị phân loại sai"]
  };

  document.querySelectorAll(".nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;
      document.querySelectorAll(".nav-item").forEach((b) => b.classList.toggle("active", b === btn));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.toggle("active", p.id === `tab-${tab}`));
      document.getElementById("pageTitle").textContent = tabMeta[tab][0];
      document.getElementById("pageSubtitle").textContent = tabMeta[tab][1];
    });
  });

  // Lightbox helper
  const lightbox = document.getElementById("lightbox");
  const lbImg = document.getElementById("lightboxImg");
  const lbCap = document.getElementById("lightboxCaption");
  function openLightbox(src, caption) {
    lbImg.src = src;
    lbCap.textContent = caption;
    lightbox.classList.add("open");
  }
  document.getElementById("lightboxClose").onclick = () => lightbox.classList.remove("open");
  lightbox.onclick = (e) => { if (e.target === lightbox) lightbox.classList.remove("open"); };

  function mountFigure(containerId, src, caption) {
    const el = document.getElementById(containerId);
    if (!el || !src) return;
    const img = document.createElement("img");
    img.src = src;
    img.alt = caption;
    img.onclick = () => openLightbox(src, caption);
    el.appendChild(img);
  }

  function renderSpecs(containerId, items) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = items.map(([k, v]) => `<div class="spec-item"><span>${k}</span><strong>${v}</strong></div>`).join("");
  }

  function renderKpis(containerId, items) {
    const el = document.getElementById(containerId);
    if (!el) return;
    el.innerHTML = items.map((k) => `
      <div class="kpi-card">
        <div class="kpi-label">${k.label}</div>
        <div class="kpi-value">${k.value}</div>
        <div class="kpi-sub">${k.sub}</div>
      </div>
    `).join("");
  }

  function renderOverallTable(tableId, rows) {
    document.getElementById(tableId).innerHTML = `
      <thead><tr><th>Thí nghiệm</th><th>Mô hình</th><th class="num">Accuracy</th><th class="num">Macro-F1</th><th class="num">Weighted-F1</th><th class="num">Val Macro-F1</th><th class="num">Train (s)</th><th class="num">Predict (s)</th></tr></thead>
      <tbody>
        ${rows.map((r) => `
          <tr>
            <td><strong>${r.Experiment}</strong></td>
            <td>${r.Model_Type}</td>
            <td class="num">${fmtDec(r.Accuracy)}</td>
            <td class="num"><strong>${fmtDec(r["Macro_F1 (Test)"])}</strong></td>
            <td class="num">${fmtDec(r["Weighted_F1 (Test)"])}</td>
            <td class="num">${fmtDec(r.Val_Macro_F1)}</td>
            <td class="num">${fmtDec(r.Train_Time_Sec, 1)}</td>
            <td class="num">${fmtDec(r.Predict_Time_Sec, 2)}</td>
          </tr>
        `).join("")}
      </tbody>`;
  }

  // Common datasets
  const overall = D.overall_comparison || [];
  const e0 = overall.find((r) => r.Experiment === "E0_Baseline") || {};
  const e0b = overall.find((r) => r.Experiment === "E0b_ClassWeight") || {};
  const e1 = overall.find((r) => r.Experiment === "E1_RUS") || {};
  const cfgE0 = (D.model_configs && D.model_configs.E0) || {};
  const cfgE0b = (D.model_configs && D.model_configs.E0b) || {};
  const cfgE1 = (D.model_configs && D.model_configs.E1) || {};

  const e1Map = Object.fromEntries((D.per_class_e1 || []).map((r) => [r.Class, r]));
  const mergedPC = (D.per_class_e0_e0b || []).map((r) => {
    const e1r = e1Map[r.Class] || {};
    return {
      Class: r.Class,
      Support: r["Support (Test)"],
      E0_P: r.E0_Baseline_Precision, E0_R: r.E0_Baseline_Recall, E0_F1: r.E0_Baseline_F1,
      E0b_P: r.E0b_ClassWeight_Precision, E0b_R: r.E0b_ClassWeight_Recall, E0b_F1: r.E0b_ClassWeight_F1,
      Delta_P: r.Delta_Precision, Delta_R: r.Delta_Recall, Delta_F1: r.Delta_F1,
      E1_P: e1r.precision, E1_R: e1r.recall, E1_F1: e1r["f1-score"]
    };
  });

  // 1. OVERVIEW
  const speedup = e0.Train_Time_Sec && e1.Train_Time_Sec ? (e0.Train_Time_Sec / e1.Train_Time_Sec).toFixed(1) : "—";
  renderKpis("kpiGrid", [
    { label: "Tổng số luồng mạng", value: "16.94M", sub: "Train 11.86M · Val 1.69M · Test 3.39M" },
    { label: "Macro-F1 tốt nhất (E0 / E1)", value: fmtDec(e0["Macro_F1 (Test)"]), sub: `E1 RUS: ${fmtDec(e1["Macro_F1 (Test)"])} (chênh -0.0001)` },
    { label: "Accuracy cao nhất (E0)", value: fmtPct(e0.Accuracy), sub: `E1 RUS: ${fmtPct(e1.Accuracy)}` },
    { label: "Tốc độ huấn luyện E1", value: `${fmtDec(e1.Train_Time_Sec, 1)}s`, sub: `Nhanh gấp ${speedup}x so với E0 (${fmtDec(e0.Train_Time_Sec, 1)}s)` }
  ]);
  renderOverallTable("overviewTable", overall);

  // 2. EDA
  const eda = D.eda_distribution || [];
  document.getElementById("edaTable").innerHTML = `
    <thead><tr><th>Lớp tấn công</th><th class="num">Số mẫu</th><th class="num">Tỷ lệ (%)</th><th class="num">Imbalance Ratio</th><th>Nhóm quy mô</th></tr></thead>
    <tbody>
      ${eda.map((r) => `
        <tr class="${RARE.has(r.Attack_Class) ? "rare-row" : ""}">
          <td><strong>${r.Attack_Class}</strong> ${RARE.has(r.Attack_Class) ? '<span class="badge-rare">Hiếm</span>' : ""}</td>
          <td class="num">${fmtInt(r.Sample_Count)}</td>
          <td class="num">${fmtDec(r["Percentage (%)"], 4)}%</td>
          <td class="num">${fmtDec(r["Imbalance_Ratio (vs Max)"], 2)}</td>
          <td>${r.Scale_Group || ""}</td>
        </tr>
      `).join("")}
    </tbody>`;

  // 3. E0 — BASELINE
  const pE0 = cfgE0.model_params || {};
  renderSpecs("e0SpecGrid", [
    ["Mô hình", "ExtraTreesClassifier"],
    ["Tập huấn luyện (Train)", "11.858.346 mẫu (70% gốc)"],
    ["class_weight", "None (Không cân bằng)"],
    ["n_estimators / max_depth", `${pE0.n_estimators || 100} / ${pE0.max_depth || 25}`],
    ["min_samples_leaf / max_features", `${pE0.min_samples_leaf || 2} / ${pE0.max_features || "sqrt"}`],
    ["Random Seed", `${pE0.random_state || 42}`]
  ]);
  renderKpis("e0KpiGrid", [
    { label: "Macro-F1 (Test)", value: fmtDec(e0["Macro_F1 (Test)"]), sub: `Val: ${fmtDec(e0.Val_Macro_F1)} · Gap: ${fmtDec(e0["Overfit_Gap (Train-Val)"])}` },
    { label: "Accuracy (Test)", value: fmtPct(e0.Accuracy), sub: `Weighted-F1: ${fmtDec(e0["Weighted_F1 (Test)"])}` },
    { label: "Thời gian Train / Predict", value: `${fmtDec(e0.Train_Time_Sec, 1)}s`, sub: `Predict 3.39M mẫu: ${fmtDec(e0.Predict_Time_Sec, 2)}s` },
    { label: "Peak RAM", value: `${fmtDec(e0.Peak_RAM_MB, 1)} MB`, sub: "Ổn định dưới giới hạn 16 GB" }
  ]);
  mountFigure("e0CmFigure", D.figures.cm_e0, "Confusion Matrix — E0 (Baseline)");
  document.getElementById("e0Table").innerHTML = `
    <thead><tr><th>Lớp</th><th class="num">Support (Test)</th><th class="num">Precision</th><th class="num">Recall</th><th class="num">F1-Score</th></tr></thead>
    <tbody>
      ${mergedPC.map((r) => `
        <tr class="${RARE.has(r.Class) ? "rare-row" : ""}">
          <td><strong>${r.Class}</strong> ${RARE.has(r.Class) ? '<span class="badge-rare">Hiếm</span>' : ""}</td>
          <td class="num">${fmtInt(r.Support)}</td>
          <td class="num">${fmtDec(r.E0_P)}</td>
          <td class="num">${fmtDec(r.E0_R)}</td>
          <td class="num"><strong>${fmtDec(r.E0_F1)}</strong></td>
        </tr>
      `).join("")}
    </tbody>`;

  // 4. E0b — CLASS WEIGHTING
  const pE0b = cfgE0b.model_params || {};
  renderSpecs("e0bSpecGrid", [
    ["Mô hình", "ExtraTreesClassifier"],
    ["Tập huấn luyện (Train)", "11.858.346 mẫu (70% gốc)"],
    ["class_weight", "'balanced' (Nghịch đảo tần suất)"],
    ["n_estimators / max_depth", `${pE0b.n_estimators || 100} / ${pE0b.max_depth || 25}`],
    ["min_samples_leaf / max_features", `${pE0b.min_samples_leaf || 2} / ${pE0b.max_features || "sqrt"}`],
    ["Random Seed", `${pE0b.random_state || 42}`]
  ]);
  renderKpis("e0bKpiGrid", [
    { label: "Macro-F1 (Test)", value: fmtDec(e0b["Macro_F1 (Test)"]), sub: `Giảm ${(e0b["Macro_F1 (Test)"] - e0["Macro_F1 (Test)"]).toFixed(4)} so với E0` },
    { label: "Accuracy (Test)", value: fmtPct(e0b.Accuracy), sub: `Weighted-F1: ${fmtDec(e0b["Weighted_F1 (Test)"])}` },
    { label: "Thời gian Train / Predict", value: `${fmtDec(e0b.Train_Time_Sec, 1)}s`, sub: `Predict 3.39M mẫu: ${fmtDec(e0b.Predict_Time_Sec, 2)}s` },
    { label: "Điểm nghẽn chính", value: "mitm", sub: "Precision 0.0723 dù Recall tăng lên 0.4896" }
  ]);
  mountFigure("e0bCmFigure", D.figures.cm_e0b, "Confusion Matrix — E0b (Class Weighting)");
  document.getElementById("e0bTable").innerHTML = `
    <thead><tr><th>Lớp</th><th class="num">Support</th><th class="num">Precision</th><th class="num">Recall</th><th class="num">F1-Score</th><th class="num">Δ Precision</th><th class="num">Δ Recall</th><th class="num">Δ F1</th></tr></thead>
    <tbody>
      ${mergedPC.map((r) => `
        <tr class="${RARE.has(r.Class) ? "rare-row" : ""}">
          <td><strong>${r.Class}</strong> ${RARE.has(r.Class) ? '<span class="badge-rare">Hiếm</span>' : ""}</td>
          <td class="num">${fmtInt(r.Support)}</td>
          <td class="num">${fmtDec(r.E0b_P)}</td>
          <td class="num">${fmtDec(r.E0b_R)}</td>
          <td class="num"><strong>${fmtDec(r.E0b_F1)}</strong></td>
          <td class="num">${fmtDelta(r.Delta_P)}</td>
          <td class="num">${fmtDelta(r.Delta_R)}</td>
          <td class="num">${fmtDelta(r.Delta_F1)}</td>
        </tr>
      `).join("")}
    </tbody>`;

  // 5. E1 — RANDOM UNDER-SAMPLING (RUS)
  const pE1 = cfgE1.model_params || {};
  renderSpecs("e1SpecGrid", [
    ["Mô hình", "ExtraTreesClassifier + RandomUnderSampler"],
    ["Tập Train sau RUS", "1.769.570 mẫu (giảm 85.1% từ 11.86M)"],
    ["Ngưỡng cắt tối ưu (Cap)", `${fmtInt(e1.RUS_Cap || 250000)} mẫu / lớp đa số`],
    ["class_weight", "None"],
    ["n_estimators / max_depth", `${pE1.n_estimators || 100} / ${pE1.max_depth || 25}`],
    ["Random Seed", `${pE1.random_state || 42}`]
  ]);
  renderKpis("e1KpiGrid", [
    { label: "Macro-F1 (Test)", value: fmtDec(e1["Macro_F1 (Test)"]), sub: `Val Macro-F1: ${fmtDec(e1.Val_Macro_F1)}` },
    { label: "Accuracy (Test)", value: fmtPct(e1.Accuracy), sub: `Weighted-F1: ${fmtDec(e1["Weighted_F1 (Test)"])}` },
    { label: "Thời gian huấn luyện", value: `${fmtDec(e1.Train_Time_Sec, 1)}s`, sub: `Nhanh gấp ${speedup}x so với E0` },
    { label: "Predict Time (3.39M)", value: `${fmtDec(e1.Predict_Time_Sec, 2)}s`, sub: `Peak RAM: ${fmtDec(e1.Peak_RAM_MB, 0)} MB` }
  ]);

  const rusTuning = D.rus_tuning || [];
  document.getElementById("rusTuningTable").innerHTML = `
    <thead><tr><th class="num">Ngưỡng Cap</th><th class="num">Mẫu sau RUS</th><th class="num">Train (s)</th><th class="num">Val Acc</th><th class="num">Val Macro-F1</th></tr></thead>
    <tbody>
      ${rusTuning.map((r) => `
        <tr>
          <td class="num"><strong>${fmtInt(r.Cap_Max_Samples)}</strong></td>
          <td class="num">${fmtInt(r.Train_Samples_After_RUS)}</td>
          <td class="num">${fmtDec(r.Train_Time_Sec, 1)}</td>
          <td class="num">${fmtDec(r.Val_Accuracy)}</td>
          <td class="num"><strong>${fmtDec(r.Val_Macro_F1)}</strong></td>
        </tr>
      `).join("")}
    </tbody>`;
  mountFigure("e1CmFigure", D.figures.cm_e1, "Confusion Matrix — E1 (Random Under-Sampling)");
  mountFigure("e1RareFigure", D.figures.e1_rare_metrics, "E1 (RUS) — Precision / Recall / F1 trên 3 lớp hiếm");

  const rusCounts = D.rus_counts || [];
  document.getElementById("rusCountsTable").innerHTML = `
    <thead><tr><th>Lớp</th><th class="num">Trước RUS</th><th class="num">Sau RUS</th><th class="num">Giảm (%)</th></tr></thead>
    <tbody>
      ${rusCounts.map((r) => `
        <tr class="${RARE.has(r.Attack) ? "rare-row" : ""}">
          <td><strong>${r.Attack}</strong> ${RARE.has(r.Attack) ? '<span class="badge-rare">Hiếm</span>' : ""}</td>
          <td class="num">${fmtInt(r.Before_RUS)}</td>
          <td class="num">${fmtInt(r.After_RUS)}</td>
          <td class="num">${fmtDec(r.Reduction_Pct, 2)}%</td>
        </tr>
      `).join("")}
    </tbody>`;

  document.getElementById("e1Table").innerHTML = `
    <thead><tr><th>Lớp</th><th class="num">Support (Test)</th><th class="num">Precision</th><th class="num">Recall</th><th class="num">F1-Score</th></tr></thead>
    <tbody>
      ${mergedPC.map((r) => `
        <tr class="${RARE.has(r.Class) ? "rare-row" : ""}">
          <td><strong>${r.Class}</strong> ${RARE.has(r.Class) ? '<span class="badge-rare">Hiếm</span>' : ""}</td>
          <td class="num">${fmtInt(r.Support)}</td>
          <td class="num">${fmtDec(r.E1_P)}</td>
          <td class="num">${fmtDec(r.E1_R)}</td>
          <td class="num"><strong>${fmtDec(r.E1_F1)}</strong></td>
        </tr>
      `).join("")}
    </tbody>`;

  // 6. COMPARE MODELS
  renderOverallTable("overallTable", overall);
  const rarePC = mergedPC.filter((r) => RARE.has(r.Class));
  function renderPerClassTable(rareOnly) {
    const rows = rareOnly ? rarePC : mergedPC;
    document.getElementById("perClassTable").innerHTML = `
      <thead><tr><th>Lớp</th><th class="num">Support</th><th class="num">E0 P / R / F1</th><th class="num">E0b P / R / F1</th><th class="num">E1 P / R / F1</th></tr></thead>
      <tbody>
        ${rows.map((r) => `
          <tr class="${RARE.has(r.Class) ? "rare-row" : ""}">
            <td><strong>${r.Class}</strong> ${RARE.has(r.Class) ? '<span class="badge-rare">Hiếm</span>' : ""}</td>
            <td class="num">${fmtInt(r.Support)}</td>
            <td class="num">${fmtDec(r.E0_P, 3)} / ${fmtDec(r.E0_R, 3)} / <strong>${fmtDec(r.E0_F1, 4)}</strong></td>
            <td class="num">${fmtDec(r.E0b_P, 3)} / ${fmtDec(r.E0b_R, 3)} / <strong>${fmtDec(r.E0b_F1, 4)}</strong></td>
            <td class="num">${fmtDec(r.E1_P, 3)} / ${fmtDec(r.E1_R, 3)} / <strong>${fmtDec(r.E1_F1, 4)}</strong></td>
          </tr>
        `).join("")}
      </tbody>`;
  }
  renderPerClassTable(false);
  document.getElementById("filterRareOnly").onchange = (e) => renderPerClassTable(e.target.checked);

  // 7. EVALUATION
  const stab = D.stability_e1 || [];
  if (stab.length) {
    const vals = stab.map((r) => r.Macro_F1);
    const mean = vals.reduce((a, b) => a + b, 0) / vals.length;
    const std = Math.sqrt(vals.reduce((s, v) => s + (v - mean) ** 2, 0) / (vals.length - 1 || 1));
    document.getElementById("stabilitySummaryTag").textContent = `Mean ± Std: ${mean.toFixed(4)} ± ${std.toFixed(4)}`;
  }
  document.getElementById("stabilityTable").innerHTML = `
    <thead><tr><th class="num">Seed</th><th class="num">Accuracy</th><th class="num">Macro-F1</th><th class="num">Train Time (s)</th></tr></thead>
    <tbody>
      ${stab.map((r) => `
        <tr>
          <td class="num"><strong>${r.Seed}</strong></td>
          <td class="num">${fmtDec(r.Accuracy)}</td>
          <td class="num"><strong>${fmtDec(r.Macro_F1)}</strong></td>
          <td class="num">${fmtDec(r.Train_Time_Sec, 1)}</td>
        </tr>
      `).join("")}
    </tbody>`;

  const prAuc = D.pr_auc || [];
  document.getElementById("prAucTable").innerHTML = `
    <thead><tr><th>Lớp</th><th class="num">PR-AUC (OvR)</th><th>Nhóm</th></tr></thead>
    <tbody>
      ${prAuc.map((r) => `
        <tr class="${r.Is_Rare ? "rare-row" : ""}">
          <td><strong>${r.Class}</strong></td>
          <td class="num"><strong>${fmtDec(r.PR_AUC)}</strong></td>
          <td>${r.Is_Rare ? '<span class="badge-rare">Lớp hiếm</span>' : "Thường / Trung bình"}</td>
        </tr>
      `).join("")}
    </tbody>`;

  const pairs = D.confusion_pairs || [];
  document.getElementById("confusionPairsTable").innerHTML = `
    <thead><tr><th>Nhãn thật</th><th>Dự đoán nhầm</th><th class="num">Số mẫu lỗi</th><th class="num">Tỷ lệ hàng</th></tr></thead>
    <tbody>
      ${pairs.map((r) => `
        <tr>
          <td><strong>${r.True_Class}</strong></td>
          <td>${r.Predicted_Class}</td>
          <td class="num">${fmtInt(r.Error_Count)}</td>
          <td class="num">${fmtPct(r.Row_Error_Rate)}</td>
        </tr>
      `).join("")}
    </tbody>`;

  mountFigure("finalCmPreview", D.figures.final_cm, "Normalized Confusion Matrix — Test Set (3.388.100 mẫu)");
})();
