window.CHILLER_MODEL_OUTPUT = {
  "generatedAt": "2026-05-21 18:18",
  "ml": {
    "source": "reports/best_model_selection.csv + reports/dashboard_tail_predictions.csv",
    "qualityNote": "5min 排熱量 預測值不符合物理限制，已由 Dashboard 防護排除。",
    "forecasts": [
      {
        "horizon": "10min",
        "target": "heat_rejection_kw",
        "label": "10min 排熱量",
        "value": 549.1589,
        "unit": "kW",
        "model": "Random Forest",
        "mae": 46.02490719284215,
        "rmse": 73.81083870932903,
        "r2": 0.9493154872432185,
        "valid": true
      },
      {
        "horizon": "15min",
        "target": "heat_rejection_kw",
        "label": "15min 排熱量",
        "value": 536.2322,
        "unit": "kW",
        "model": "Random Forest",
        "mae": 43.7767890751707,
        "rmse": 81.44280534912977,
        "r2": 0.9394599533393202,
        "valid": true
      },
      {
        "horizon": "15min",
        "target": "cond_pressure_kpa",
        "label": "15min 冷凝壓力",
        "value": 613.8893,
        "unit": "kPa",
        "model": "XGBoost",
        "mae": 17.747167451742644,
        "rmse": 54.5953067510885,
        "r2": 0.14642268669995884,
        "valid": true
      },
      {
        "horizon": "15min",
        "target": "system_kw",
        "label": "15min 系統總耗電",
        "value": 134.2226,
        "unit": "kW",
        "model": "Best predictor",
        "mae": 7.712827165720873,
        "rmse": 15.322417445756194,
        "r2": 0.9144030508305837,
        "valid": true
      },
      {
        "horizon": "15min",
        "target": "ecwt_c",
        "label": "15min 冷卻水出塔",
        "value": 11.7339,
        "unit": "C",
        "model": "Best predictor",
        "mae": 1.111127200958692,
        "rmse": 1.6014988252673321,
        "r2": 0.8329952742973056,
        "valid": true
      }
    ],
    "bestModels": [
      {
        "target": "10min 冷凝壓力psig",
        "model": "XGBoost",
        "mae": 0.7931864275195808,
        "rmse": 0.9187379214309545,
        "r2": 0.9734858883123764
      },
      {
        "target": "10min 排熱量kW",
        "model": "Random Forest",
        "mae": 8.72275830413511,
        "rmse": 11.965738852050904,
        "r2": 0.9977897774285522
      },
      {
        "target": "10min 負載率百分比",
        "model": "XGBoost",
        "mae": 0.4096387568799571,
        "rmse": 0.5091564730377629,
        "r2": 0.9983599446723612
      },
      {
        "target": "15min 冷凝壓力psig",
        "model": "XGBoost",
        "mae": 0.7965999311404194,
        "rmse": 0.9261794737899508,
        "r2": 0.9730538087599032
      },
      {
        "target": "15min 排熱量kW",
        "model": "Random Forest",
        "mae": 9.77659154388636,
        "rmse": 13.832948507176496,
        "r2": 0.9970461887156816
      },
      {
        "target": "15min 負載率百分比",
        "model": "Random Forest",
        "mae": 0.4812924946836712,
        "rmse": 0.6820179209826298,
        "r2": 0.9970573175557343
      },
      {
        "target": "5min 冷凝壓力psig",
        "model": "XGBoost",
        "mae": 0.7901296114548023,
        "rmse": 0.9137211820761544,
        "r2": 0.9737759083801568
      },
      {
        "target": "5min 排熱量kW",
        "model": "XGBoost",
        "mae": 7.526279148284495,
        "rmse": 9.29754331066754,
        "r2": 0.9986655670334292
      },
      {
        "target": "5min 負載率百分比",
        "model": "XGBoost",
        "mae": 0.3690983260784155,
        "rmse": 0.4545356019091352,
        "r2": 0.9986929399685032
      }
    ],
    "topFeatures": [
      "冰水流量LPM",
      "冰機負載率百分比",
      "現場熱負載RT",
      "排熱量_計算kW",
      "冰水回水溫度C",
      "冷凝器排熱量kW_lag1",
      "冷凝器排熱量kW",
      "現場熱負載RT_lag1"
    ]
  },
  "rl": {
    "source": "reports/rl_vs_traditional_summary.csv + data/rl/rl_vs_traditional_control.csv",
    "algorithm": "PPO-RL",
    "mode": "Shadow Mode",
    "controlPolicy": "45min fan-count hold; prefer VFD frequency trim before fan-count switching.",
    "latestControl": {
      "timestamp": "2025-12-31 23:50:00",
      "fanCount": 1,
      "fanHz": 30,
      "systemKwPerRt": 1.2926066860518515,
      "condenserPressurePsig": 109.96623861522701,
      "chwSupplyC": 7.2,
      "safetyOverride": false
    },
    "summary": {
      "rows": 15767,
      "traditionalKwh": 239695.71315423778,
      "ppoKwh": 214904.52586004848,
      "savingPct": 10.342774581970446,
      "traditionalMeanKwPerRt": 1.261698886031047,
      "ppoMeanKwPerRt": 1.1080001122155771,
      "maxCondPressurePsig": 154.35627211990558,
      "maxChwSupplyC": 7.2,
      "fanCountChanges": 56,
      "previousFanCountChanges": 108,
      "fanHzChanges": 422,
      "fanCountMin": 1,
      "fanCountMax": 5,
      "fanHzMin": 30,
      "fanHzMax": 60
    }
  }
};
