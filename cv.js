(function () {
  "use strict";

  const EMAIL = "25210440034@m.fudan.edu.cn";
  const GITHUB = "https://github.com/kachrel";
  const ARXIV = "https://arxiv.org/abs/2610.20374";
  const LAB = "https://www.yxliu.group/";
  const BIREN_HACKATHON = "https://www.birentech.com/news/wt7ai73vylhdotina0w9np0f/";
  const BIREN_TRACK = "https://ai4scompetition.intern-ai.org.cn/detail/operator";

  const CV = {
    zh: {
      pageTitle: "学术简历 — 张曦月 (Xiyue Zhang)",
      backLabel: "← 返回个人主页",
      themeToDark: "深色",
      themeToLight: "浅色",
      name: "张曦月",
      subname: "Xiyue Zhang",
      meta: "复旦大学 高分子科学系 · Polyorder 课题组 · 25210440034@m.fudan.edu.cn · github.com/kachrel",
      printBtn: "打印 / 导出 PDF",
      sections: {
        edu: "教育背景",
        pub: "论文与学术研究",
        exp: "实习与工程经历",
        comp: "学科竞赛与荣誉",
        skills: "技术栈与语言"
      },
      education: [
        {
          title: "复旦大学 · 高分子凝聚态物理 · 理学硕士",
          sub: "高分子科学系 · GPA 3.55 / 4.00 · 硕士优秀奖学金",
          date: "2025.09 — 2028.06（预计）",
          bullets: [
            "<strong>研究方向：</strong>AI for Science、图神经网络（GNN）、物理信息神经网络（PINN）、统计场论计算加速（RPA / SCFT）。",
            "<strong>相关课程：</strong>《量化金融实务》（多因子体系、机器学习建模、DolphinDB 因子工程与回测框架）。"
          ]
        },
        {
          title: "复旦大学 · 高分子材料与工程 · 工学学士",
          sub: "本科生二、三等奖学金 · 全国大学生数学建模竞赛上海赛区二等奖",
          date: "2021.09 — 2025.06",
          bullets: [
            "<strong>本科毕业论文：</strong>基于 PINN-DFT 自由能变分约束预测嵌段共聚物平衡相结构尺寸并加速 Polyorder.jl SCFT 求解。"
          ]
        }
      ],
      publications: [
        {
          title: "Effective Graph Neural Representation of Chain Architectures of Block Copolymers Tested by Predicting RPA Instability Limits",
          sub: "Xiyue Zhang (第一作者), Yutong Wu, Yi-Xin Liu · J. Chem. Inf. Model. (Under Review) · arXiv:2610.20374",
          date: "2026.10",
          bullets: [
            "构建 10 万种 2–5 嵌段共聚物拓扑图数据集，设计五层 GINE 图编码器替代逐架构解析 RPA 推导；5 随机种子域内预测 MAPE <strong>0.42% ± 0.09%</strong>（固定描述符 MLP 为 2.21% ± 0.10%）。",
            "冻结模型零样本外推至未见 6–10 嵌段拓扑仍保持 <strong>R² 0.80 ± 0.11</strong>（Transformer 为 -0.17 ± 0.67）；100 条目标标签迁移可将 MAPE 由 10.58% 降至 3.77%。"
          ]
        },
        {
          title: "基于物理信息神经网络（PINN-DFT）的共聚物平衡相结构尺寸预测",
          sub: "复旦大学本科毕业论文 · 独立研究",
          date: "2025.06",
          bullets: [
            "以自由能泛函变分条件 δH[φ]/δφ = 0 构造物理损失，通过三代模型预测 11 个展开系数；接入课题组 Polyorder.jl SCFT 求解器，将迭代步数由无经验初值约 2,750 步降至约 1,650 步（相对 RPA 初值减少 50–100 步）。"
          ]
        }
      ],
      experience: [
        {
          title: "高维基金 · 量化研究实习生",
          sub: "上海 · 股票中高频 / 多因子机器学习",
          date: "2026.08 — 2026.11",
          bullets: [
            "<strong>首窗口多因子建模：</strong>以 10:00 为决策时点构建 1,913 维特征（91 维首半小时量价、1,051 维公式因子、771 维前日日频），完成行业与 log 市值中性化；2020–2024 五折年度扩展 OOF 日频截面 IC 由 <strong>0.0950 升至 0.1123</strong>（Rank IC 0.0596 → 0.0685）。",
            "<strong>全约束组合与下尾风控：</strong>结合 15 维可买概率预测与 EWMA 排名平滑纳入涨跌停、T+1、5% 成交量参与率与真实费率约束，主策略扣费净收益 <strong>225.70%</strong>（年化 26.60%、Sharpe 0.998）；下尾 10% 二分类 Transformer 将 Sharpe 提至 <strong>1.158</strong>、最大回撤收窄至 -25.32%。",
            "<strong>调参与信号归因：</strong>完成 GP+EI 年度折调参（OOF IC 0.1174 / 0.0879），验证信号层 LambdaRank 将 2021–2024 基线 Sharpe 由 0.848 提至 1.076。"
          ]
        },
        {
          title: "量函科技有限公司 · 量化研究实习生",
          sub: "上海 · 图神经网络指增与行业 ETF 轮动",
          date: "2026.05 — 2026.08",
          bullets: [
            "<strong>中证 800 申万有向图指增：</strong>构建申万 PIT 行业先验与成交额有向门控图网络结合 Qlib Alpha158 与 8 折严格因果滚动重训（5 日 Purge、3 种子集成）；2025.01–2026.10 盲测期 5/5 全相位跑赢中证 800，1.5bp 费率下年化 <strong>+13.88%、超额 +10.16%/年</strong>（无图 MLP 仅 +0.54%），Sharpe +0.95、最大回撤 14.06%。",
            "<strong>行业 ETF 轮动与压测：</strong>完成 90 组信号×风控对照，选定 16 维因果 GRU + Top-5/8 缓冲 + 回撤/MA20 刹车方案，年化净收益 <strong>+30.52%</strong>（Alpha +19.91%、IR +2.08）；通过 36 组双参高原、20bp 滑点、禁买 Top-20 交易消融及 1,540 ETF 因果去重审计。"
          ]
        },
        {
          title: "复旦大学信息化办公室 · 科研工程助管",
          sub: "上海 · 校园数字孪生用电预测生产系统（开源：kachrel/Electricity_Consumption_Forecast）",
          date: "2026.03 — 2026.06 · 2024.08 — 2025.02",
          bullets: [
            "独立开发并部署覆盖江湾化学楼与复旦四校区的定时训练与未来 30 天滚动预测管线（PostgreSQL + 天气 + 校历 18/52 维特征），化学楼 Ensemble 达 <strong>R² 0.856、MAPE 4.53%</strong>，自动写回 5 张生产业务表。",
            "优化物理约束 1D 逃生代理模拟（降低计算开销 20%），并负责校园网络与教学平台 BI 可视化支持。"
          ]
        }
      ],
      competitions: [
        {
          title: "壁仞飞翔杯 · 模型与算子挑战赛 — 三等奖（2026.07）& 黑客松人气奖（2026.09）",
          sub: '上海人工智能实验室 × 壁仞科技 · 3,000+ 人中入选 29 人线下 SUPA 黑客松 · <a href="' + BIREN_HACKATHON + '" target="_blank" rel="noopener noreferrer">官方报道 ↗</a> · <a href="' + BIREN_TRACK + '" target="_blank" rel="noopener noreferrer">赛事官网 ↗</a>',
          date: "2026.07 — 2026.09",
          bullets: [
            "独立实现 SUPA/C++ Spectral Convolution PyTorch Extension（13/13 数值用例通过，最大相对误差 8.93e-08）；线下赛基于 WGMMA/TMA 双缓冲、radix-8 分解与三路径自适应 warp 路由优化三项 GPU 算子，活跃周期基准实测：复数 GEMM <strong>0.0092 ms（2/32，17.50×）</strong>、C2C FFT <strong>0.00575 ms（8/32，1.83×）</strong>、MoE 分发 <strong>0.211 ms（9/32，4.43×）</strong>。"
          ]
        },
        {
          title: "华东杯数学建模竞赛 · 高频符号因子挖掘与 5/60 分钟收益预测",
          sub: "建模手、编程手 · 30 个高频数据集（3,417 万条样本）",
          date: "2026.05",
          bullets: [
            "设计 AlphaTree 遗传编程与四路搜索融合 44 维因子，结合 Normal/Extreme 行情分层与 Ridge 集成，将 Extreme-Ret60 IC 由 -0.0061 提升至 <strong>+0.0495</strong>。"
          ]
        },
        {
          title: "全国大学生数学建模竞赛（CUMCM）— 上海赛区二等奖",
          sub: "建模手 · ARIMA 需求预测 + 混合整数规划",
          date: "2023.09",
          bullets: [
            "整合 251 个生鲜单品数据，结合 ARIMA 销量预测与混合整数规划，在陈列及可售品种约束下制定定价与补货优化方案。"
          ]
        }
      ],
      skills: [
        ["编程语言与系统", "Python（熟练）、C++、SQL / PostgreSQL、DolphinDB、Julia、Swift、Git"],
        ["机器学习与 AI4S", "PyTorch、PyTorch Geometric (GINE / GAT)、PINN、Transformer、LightGBM / XGBoost、SCFT / RPA"],
        ["GPU 与高性能计算", "SUPA 自定义算子开发、WGMMA / TMA 双缓冲、PyTorch C++ Extension、活跃周期性能 Profiling"],
        ["量化研究方法", "多因子检验（IC / Rank IC、行业市值中性化、Walk-Forward）、遗传编程因子挖掘、全约束组合回测"],
        ["语言能力", "中文（母语）、英语（CET-6 566，可流畅英文论文写作与技术面试）"]
      ]
    },

    en: {
      pageTitle: "Curriculum Vitae — Xiyue Zhang (张曦月)",
      backLabel: "← Back to Homepage",
      themeToDark: "Dark",
      themeToLight: "Light",
      name: "Xiyue Zhang",
      subname: "张曦月",
      meta: "Department of Macromolecular Science, Fudan University · Polyorder Lab · 25210440034@m.fudan.edu.cn · github.com/kachrel",
      printBtn: "Print / Save PDF",
      sections: {
        edu: "Education",
        pub: "Publications & Research",
        exp: "Experience",
        comp: "Competitions & Honors",
        skills: "Technical Skills & Languages"
      },
      education: [
        {
          title: "Fudan University · M.S. in Polymer Condensed Matter Physics",
          sub: "Department of Macromolecular Science · GPA 3.55 / 4.00 · Graduate Excellence Scholarship",
          date: "Sep 2025 — Jun 2028 (Expected)",
          bullets: [
            "<strong>Research Focus:</strong> AI for Science, Graph Neural Networks (GNN), Physics-Informed Neural Networks (PINN), Statistical Field-Theory Acceleration (RPA / SCFT).",
            "<strong>Coursework:</strong> Quantitative Finance Practice (Multi-Factor ML, DolphinDB Factor Engineering, Backtesting)."
          ]
        },
        {
          title: "Fudan University · B.Eng. in Polymer Materials & Engineering",
          sub: "2nd & 3rd Prize Undergraduate Scholarships · CUMCM Shanghai Second Prize",
          date: "Sep 2021 — Jun 2025",
          bullets: [
            "<strong>Undergraduate Thesis:</strong> Physics-Informed Neural Network (PINN-DFT) Prediction of Equilibrium Domain Spacing in Block Copolymers."
          ]
        }
      ],
      publications: [
        {
          title: "Effective Graph Neural Representation of Chain Architectures of Block Copolymers Tested by Predicting RPA Instability Limits",
          sub: "Xiyue Zhang (First Author), Yutong Wu, Yi-Xin Liu · J. Chem. Inf. Model. (Under Review) · arXiv:2610.20374",
          date: "Oct 2026",
          bullets: [
            "Built a 100k-topology graph dataset (2–5 blocks) and a 5-layer GINE encoder replacing per-architecture analytical RPA derivations; achieved <strong>0.42% ± 0.09%</strong> 5-seed MAPE vs. 2.21% ± 0.10% for fixed-descriptor MLPs.",
            "Demonstrated zero-shot OOD generalization to unseen 6–10 block topologies (<strong>R² 0.80 ± 0.11</strong> vs. Transformer -0.17 ± 0.67); few-shot transfer with 100 target labels reduced MAPE from 10.58% to 3.77%."
          ]
        },
        {
          title: "Physics-Informed Neural Network Prediction of Equilibrium Domain Spacing in Block Copolymers",
          sub: "Undergraduate Thesis, Fudan University",
          date: "Jun 2025",
          bullets: [
            "Enforced equilibrium variational residuals δH[φ]/δφ = 0 to predict 11 DFT free-energy expansion coefficients; integrated into Polyorder.jl SCFT, reducing iterations from ~2,750 (uninformed init) to ~1,650 and saving 50–100 iterations over RPA."
          ]
        }
      ],
      experience: [
        {
          title: "Gaowei Private Fund · Quantitative Research Intern",
          sub: "Shanghai · Intraday Multi-Factor Alpha & Risk Control",
          date: "Aug 2026 — Nov 2026",
          bullets: [
            "Built a 10:00 AM first-window multi-factor pipeline across 1,913 features with industry/log-size neutralization; lifted 2020–2024 5-fold OOF daily Pearson IC from <strong>0.0950 to 0.1123</strong> (Rank IC 0.0596 → 0.0685).",
            "Constructed an execution-aware Top-50 portfolio under limit-up/down, T+1, 5% participation, and cost constraints reaching <strong>225.70%</strong> cum. net return (26.60% ann., Sharpe 0.998); lower-tail Factor Transformer reached <strong>Sharpe 1.158</strong> and MaxDD -25.32%.",
            "Ran GP+EI HPO (OOF IC 0.1174 / 0.0879) and LambdaRank attribution (2021–2024 baseline Sharpe 0.848 → 1.076)."
          ]
        },
        {
          title: "Lianghan Technology · Quantitative Research Intern",
          sub: "Shanghai · Directed Industry GNN & Sector ETF Rotation",
          date: "May 2026 — Aug 2026",
          bullets: [
            "Designed a point-in-time Shenwan industry-hierarchy directed lead-lag GNN with Qlib Alpha158 and 8-fold causal rolling retraining on CSI 800; beat CSI 800 in 5/5 phases during 2025.01–2026.10 blind test (<strong>+13.88% ann., +10.16% excess</strong> vs. +0.54% graph-free MLP, Sharpe +0.95, MaxDD 14.06%).",
            "Evaluated 90 signal × risk configs; selected a 16-feature GRU + Top-5/8 buffer + drawdown/MA20 brake delivering <strong>+30.52% ann.</strong> (+19.91% Alpha, IR +2.08), verified via 36-param plateau, 20bp slippage, Top-20 trade exclusion, and 1,540-ETF deduplication."
          ]
        },
        {
          title: "Office of Information Technology, Fudan University · Graduate Research Assistant",
          sub: "Shanghai · Open-Source Campus Digital-Twin Forecasting (github.com/kachrel/Electricity_Consumption_Forecast)",
          date: "Mar 2026 — Jun 2026 · Aug 2024 — Feb 2025",
          bullets: [
            "Deployed an automated PostgreSQL + weather + calendar forecasting pipeline (18/52 features); Chemistry Building Ensemble reached <strong>R² 0.856, MAPE 4.53%</strong>, writing rolling 30-day forecasts to 5 production tables.",
            "Optimized a physics-constrained 1D evacuation surrogate reducing simulation cost by 20% alongside campus BI analytics."
          ]
        }
      ],
      competitions: [
        {
          title: "BIREN GPU Model & Operator Challenge — Third Prize (Jul 2026) & Hackathon Popularity Award (Sep 2026)",
          sub: 'Shanghai AI Laboratory × BIREN Technology · 29 On-Site SUPA Finalists / 3,000+ Entrants · <a href="' + BIREN_HACKATHON + '" target="_blank" rel="noopener noreferrer">Official Report ↗</a> · <a href="' + BIREN_TRACK + '" target="_blank" rel="noopener noreferrer">Competition Page ↗</a>',
          date: "Jul 2026 — Sep 2026",
          bullets: [
            "Built a SUPA/C++ Spectral Convolution PyTorch Extension (13/13 reference tests passed, max rel. error 8.93e-08) and independently optimized Complex GEMM (<strong>0.0092 ms, 2/32, 17.50×</strong>), C2C FFT (<strong>0.00575 ms, 8/32, 1.83×</strong>), and MoE Dispatch (<strong>0.211 ms, 9/32, 4.43×</strong>) via WGMMA/TMA pipelining and radix-8 decomposition."
          ]
        },
        {
          title: "East China Cup Mathematical Modeling · Symbolic Alpha Mining",
          sub: "30 High-Frequency Datasets (34.17M Samples)",
          date: "May 2026",
          bullets: [
            "Engineered 44 predictive alphas via AlphaTree genetic programming with Normal/Extreme regime stratification and Ridge stacking, lifting Extreme-Ret60 IC from -0.0061 to <strong>+0.0495</strong>."
          ]
        },
        {
          title: "CUMCM — Shanghai Second Prize",
          sub: "CSIAM Shanghai · ARIMA Forecasting & Mixed-Integer Programming",
          date: "Sep 2023",
          bullets: [
            "Combined ARIMA demand forecasting with mixed-integer programming across 251 SKUs under display and availability constraints."
          ]
        }
      ],
      skills: [
        ["Languages & Systems", "Python (Proficient), C++, SQL / PostgreSQL, DolphinDB, Julia, Swift, Git"],
        ["ML & AI for Science", "PyTorch, PyTorch Geometric (GINE / GAT), PINN, Transformer, LightGBM / XGBoost, SCFT / RPA"],
        ["GPU & HPC", "SUPA Kernel Programming, WGMMA / TMA Double Buffering, PyTorch C++ Extensions, Active-Cycle Profiling"],
        ["Quantitative Research", "Multi-Factor Alpha (IC / Rank IC, Neutralization, Walk-Forward), GP Factor Mining, Execution-Constrained Backtesting"],
        ["Languages", "Mandarin Chinese (Native), English (CET-6: 566, Academic Writing & Technical Interviews)"]
      ]
    }
  };

  const state = { lang: "zh", theme: "light" };

  function initPrefs() {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get("lang");
    const savedLang = localStorage.getItem("hp_lang");
    if (qLang === "en" || qLang === "zh") state.lang = qLang;
    else if (savedLang === "en" || savedLang === "zh") state.lang = savedLang;
    else state.lang = (navigator.language || "en").toLowerCase().startsWith("zh") ? "zh" : "en";

    const savedTheme = localStorage.getItem("hp_theme");
    if (savedTheme === "dark" || savedTheme === "light") state.theme = savedTheme;
    applyTheme();
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("theme-toggle");
    const t = CV[state.lang];
    if (btn && t) btn.textContent = state.theme === "dark" ? t.themeToLight : t.themeToDark;
  }

  function renderEntries(items) {
    return items.map(function (it) {
      return (
        '<div class="cv-entry">' +
          '<div class="cv-entry-hd">' +
            '<div class="cv-entry-title">' + it.title + "</div>" +
            '<div class="cv-entry-date">' + it.date + "</div>" +
          "</div>" +
          '<div class="cv-entry-sub">' + it.sub + "</div>" +
          '<ul class="exp-bullets">' + it.bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("") + "</ul>" +
        "</div>"
      );
    }).join("");
  }

  function render() {
    const t = CV[state.lang];
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = t.pageTitle;
    document.getElementById("lang-en").classList.toggle("active", state.lang === "en");
    document.getElementById("lang-zh").classList.toggle("active", state.lang === "zh");
    applyTheme();

    const back = document.getElementById("cv-back-link");
    back.textContent = t.backLabel;
    back.href = "index.html?lang=" + state.lang;

    document.getElementById("cv-root").innerHTML =
      '<div class="cv-head">' +
        "<div>" +
          '<div style="display:flex; align-items:baseline; gap:10px; flex-wrap:wrap; margin-bottom:6px;">' +
            '<h1 class="side-name" style="font-size:30px;">' + t.name + "</h1>" +
            '<span class="side-alt-name">' + t.subname + "</span>" +
          "</div>" +
          '<div style="font-size:13px; color:var(--text-muted);">' + t.meta + "</div>" +
          '<div class="inline-actions no-print" style="margin-top:9px;">' +
            '<a class="text-action" href="mailto:' + EMAIL + '">Email ↗</a>' +
            '<a class="text-action" href="' + LAB + '" target="_blank" rel="noopener noreferrer">Polyorder Lab ↗</a>' +
            '<a class="text-action" href="' + GITHUB + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>' +
            '<a class="text-action" href="' + ARXIV + '" target="_blank" rel="noopener noreferrer">arXiv:2610.20374 ↗</a>' +
          "</div>" +
        "</div>" +
        '<button type="button" class="btn-crimson no-print" id="print-btn">' + t.printBtn + "</button>" +
      "</div>" +
      '<section class="cv-sec"><h2 class="cv-sec-hd">' + t.sections.edu + "</h2>" + renderEntries(t.education) + "</section>" +
      '<section class="cv-sec"><h2 class="cv-sec-hd">' + t.sections.pub + "</h2>" + renderEntries(t.publications) + "</section>" +
      '<section class="cv-sec"><h2 class="cv-sec-hd">' + t.sections.exp + "</h2>" + renderEntries(t.experience) + "</section>" +
      '<section class="cv-sec"><h2 class="cv-sec-hd">' + t.sections.comp + "</h2>" + renderEntries(t.competitions) + "</section>" +
      '<section class="cv-sec" style="margin-bottom:0;"><h2 class="cv-sec-hd">' + t.sections.skills + "</h2>" +
        '<div class="stack-grid" style="border-top:none; padding-top:0;">' +
          t.skills.map(function (row) {
            return '<div class="stack-k">' + row[0] + '</div><div class="stack-v">' + row[1] + "</div>";
          }).join("") +
        "</div>" +
      "</section>";

    document.getElementById("print-btn").addEventListener("click", function () {
      window.print();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initPrefs();
    render();
    document.getElementById("lang-en").addEventListener("click", function () {
      state.lang = "en";
      localStorage.setItem("hp_lang", "en");
      render();
    });
    document.getElementById("lang-zh").addEventListener("click", function () {
      state.lang = "zh";
      localStorage.setItem("hp_lang", "zh");
      render();
    });
    document.getElementById("theme-toggle").addEventListener("click", function () {
      state.theme = state.theme === "light" ? "dark" : "light";
      localStorage.setItem("hp_theme", state.theme);
      applyTheme();
    });
  });
})();
