(function () {
  "use strict";

  const EMAIL = "25210440034@m.fudan.edu.cn";
  const GITHUB_URL = "https://github.com/kachrel";
  const ARXIV_URL = "https://arxiv.org/abs/2610.20374";
  const BIBTEX_RPA = `@misc{zhang2026effective,
  title         = {Effective Graph Neural Representation of Chain Architectures of Block Copolymers Tested by Predicting RPA Instability Limits},
  author        = {Xiyue Zhang and Yutong Wu and Yi-Xin Liu},
  year          = {2026},
  eprint        = {2610.20374},
  archivePrefix = {arXiv},
  primaryClass  = {cond-mat.soft},
  note          = {Under review at Journal of Chemical Information and Modeling}
}`;

  const CONTENT = {
    en: {
      pageTitle: "Xiyue Zhang (张曦月) — Academic Homepage",
      brand: "Xiyue Zhang",
      printBtn: "Print CV",
      themeLight: "☀ Light",
      themeDark: "☾ Dark",
      nav: [
        { href: "#sec-about", label: "About" },
        { href: "#sec-research", label: "Research" },
        { href: "#sec-publications", label: "Publications" },
        { href: "#sec-news", label: "News" },
        { href: "#sec-experience", label: "Experience" },
        { href: "#sec-projects", label: "Projects" },
        { href: "#sec-education", label: "Education" }
      ],
      hero: {
        name: "Xiyue Zhang",
        altName: "张曦月",
        status: "M.S. Candidate · Fudan University",
        affil: "Department of Macromolecular Science, Fudan University · Shanghai, China",
        bio: "I am a graduate researcher in <strong>Polymer Condensed Matter Physics</strong> at <strong>Fudan University</strong> (B.Eng. 2025, M.S. expected 2028). My research sits at the intersection of <strong>AI for Science</strong>, <strong>graph representation learning</strong>, and <strong>statistical field theory</strong> — building topology-aware GNNs and physics-informed neural networks (PINNs) to accelerate block copolymer phase-behavior prediction (RPA / SCFT). Beyond soft matter physics, I work on <strong>GPU kernel optimization</strong> and <strong>machine learning for quantitative finance</strong>.",
        tags: [
          "AI for Science",
          "Graph Neural Networks",
          "Physics-Informed ML",
          "Polymer Physics (RPA / SCFT)",
          "GPU Kernel Optimization",
          "Quantitative ML"
        ],
        copyEmail: "Copy Email",
        emailCopied: "Email copied: " + EMAIL,
        bibtexCopied: "BibTeX copied to clipboard"
      },
      kpis: [
        {
          label: "Academic Track",
          pill: "2025–2028",
          pillClass: "blue",
          big: "Fudan M.S.",
          meta: "Polymer Condensed Matter Physics · GPA 3.55 / 4.00",
          muted: "Graduate Excellence Scholarship · Shanghai"
        },
        {
          label: "First-Author Preprint",
          pill: "Under Review",
          pillClass: "green",
          big: "0.42% MAPE",
          meta: "arXiv:2610.20374 (J. Chem. Inf. Model.)",
          muted: "100k polymer graphs · Zero-shot 6–10 block R² 0.80"
        },
        {
          label: "GPU Kernel Engineering",
          pill: "2/32 Speed",
          pillClass: "amber",
          big: "17.50×",
          meta: "Complex GEMM 0.0092 ms · C2C FFT 1.83× · MoE 4.43×",
          muted: "BIREN Challenge 3rd Prize & Hackathon Popularity Award"
        },
        {
          label: "Quantitative ML",
          pill: "5/5 Phases",
          pillClass: "blue",
          big: "+10.16%/yr",
          meta: "CSI 800 Shenwan directed GNN blind-test excess",
          muted: "1,913-feature intraday multi-factor OOF IC 0.1123"
        }
      ],
      research: {
        title: "Research Pillars",
        pill: "3 Core Directions",
        sub: "Structured methodology, quantitative benchmarks & reproducible systems",
        banner: "<strong>Research Focus:</strong> Combining structural inductive biases (molecular/polymer topology graphs, variational field-theory constraints, and causal industry networks) with high-throughput numerical computing to solve high-dimensional scientific and financial modeling problems.",
        pillars: [
          {
            title: "Graph Representation Learning for Soft Matter",
            desc: "Topology-aware GNNs for arbitrary multiblock copolymers",
            pill: "AI4S · GNN",
            pillClass: "green",
            metrics: [
              ["Dataset Scale", "100k graphs (2–5 blocks)"],
              ["In-Domain MAPE", "0.42% ± 0.09% (5-seed)"],
              ["Zero-Shot OOD", "R² 0.80 ± 0.11 (6–10 blk)"],
              ["100-Shot Transfer", "10.58% → 3.77% MAPE"]
            ],
            checkTitle: "Key Contributions",
            checks: [
              { ico: "✓", cls: "pass", label: "Architecture-agnostic encoder:", text: "5-layer GINE replaces per-architecture analytical RPA derivations across linear, star, ring, and branched topologies." },
              { ico: "✓", cls: "pass", label: "Extrapolation & transfer:", text: "Outperforms fixed-descriptor MLP (2.21% MAPE) and Transformer OOD (-0.17 R²), transferring cleanly to wavenumber prediction." }
            ],
            takeawayClass: "passed",
            takeaway: "First-author manuscript posted on arXiv:2610.20374 and under review at J. Chem. Inf. Model."
          },
          {
            title: "Physics-Informed ML & SCFT Acceleration",
            desc: "Variational free-energy learning for polymer self-assembly",
            pill: "PINN · SCFT",
            pillClass: "blue",
            metrics: [
              ["Target System", "AB Block Copolymer Ds"],
              ["Physics Loss", "δH[φ]/δφ = 0 residual"],
              ["Model Family", "PINN-v1/v2/v3 (11 coeff)"],
              ["SCFT Speedup", "2,750 → ~1,650 iters"]
            ],
            checkTitle: "Key Contributions",
            checks: [
              { ico: "•", cls: "blue", label: "PINN-DFT formulation:", text: "Predicts Landau–Brazovskii / DFT free-energy expansion coefficients rather than black-box domain size regression." },
              { ico: "•", cls: "blue", label: "Solver integration:", text: "Embedded predicted initial cell sizes into Polyorder.jl SCFT, cutting iterations by 50–100 vs. RPA and avoiding multi-period traps." }
            ],
            takeawayClass: "",
            takeaway: "B.Eng. Thesis at Fudan University; bridges differentiable physics priors with numerical field-theory solvers."
          },
          {
            title: "GPU Systems & Quantitative Machine Learning",
            desc: "High-performance kernels & causal multi-factor modeling",
            pill: "SUPA · Quant",
            pillClass: "amber",
            metrics: [
              ["Complex GEMM", "0.0092 ms (17.50×, 2/32)"],
              ["MoE / C2C FFT", "4.43× / 1.83× active-cycle"],
              ["CSI 800 GNN", "+13.88% ann. (+10.16% ex.)"],
              ["Intraday Alpha", "225.70% cum. (OOF IC 0.112)"]
            ],
            checkTitle: "Key Contributions",
            checks: [
              { ico: "✓", cls: "pass", label: "Tensor-Core & warp kernels:", text: "WGMMA/TMA double buffering, radix-8 FFT, and 3-path adaptive MoE dispatch on BIREN GPUs." },
              { ico: "✓", cls: "pass", label: "Causal financial graphs:", text: "Point-in-time Shenwan directed lead-lag GNN & execution-constrained intraday multi-factor portfolios." }
            ],
            takeawayClass: "",
            takeaway: "Applies scientific-computing rigor—strict leakage control, ablation matrices, and profiling—to production pipelines."
          }
        ]
      },
      publications: {
        title: "Publications & Thesis",
        pill: "1 Preprint · 1 Thesis",
        sub: "Click Abstract or BibTeX for full citation details",
        btnArxiv: "arXiv:2610.20374",
        btnAbstract: "Abstract",
        btnBibtex: "BibTeX",
        btnCopyBib: "Copy BibTeX",
        items: [
          {
            type: "preprint",
            badge: "Preprint · Under Review",
            badgeClass: "green",
            title: "Effective Graph Neural Representation of Chain Architectures of Block Copolymers Tested by Predicting RPA Instability Limits",
            authors: [
              { name: "Xiyue Zhang", me: true },
              { name: "Yutong Wu", me: false },
              { name: "Yi-Xin Liu", me: false }
            ],
            venue: "Journal of Chemical Information and Modeling (Under Review) · arXiv:2610.20374 [cond-mat.soft, physics.comp-ph], Oct 2026",
            metrics: [
              { label: "In-Domain MAPE (5-seed)", val: "0.42% ± 0.09%", pct: 95, cls: "green", left: "GINE: 0.42%", right: "Descriptor MLP: 2.21%" },
              { label: "Zero-Shot OOD (6–10 blocks)", val: "R² = 0.80 ± 0.11", pct: 80, cls: "", left: "GINE: +0.80", right: "Transformer: -0.17" },
              { label: "Few-Shot Transfer (100 labels)", val: "10.58% → 3.77%", pct: 64, cls: "green", left: "Zero-shot: 10.58%", right: "100-shot: 3.77% MAPE" }
            ],
            abstract: "Predicting microphase separation across the combinatorially large topology space of multiblock copolymers traditionally requires case-by-case analytical Random Phase Approximation (RPA) derivations. We introduce a general graph representation for acyclic AB multiblock copolymer architectures and train a five-layer GINE graph encoder on a curated 100,000-topology dataset (2–5 blocks). The single unified model achieves 0.42% ± 0.09% five-seed MAPE (outperforming fixed-descriptor MLPs at 2.21% ± 0.10%), generalizes zero-shot to unseen 6–10 block topologies with R² = 0.80 ± 0.11 (versus -0.17 ± 0.67 for Transformers), reduces OOD error from 10.58% to 3.77% MAPE with just 100 target labels, and transfers effectively to instability wavenumber prediction.",
            hasArxiv: true,
            bibtex: BIBTEX_RPA
          },
          {
            type: "thesis",
            badge: "B.Eng. Thesis · 2025",
            badgeClass: "blue",
            title: "Physics-Informed Neural Network Prediction of Equilibrium Domain Spacing in Block Copolymers",
            authors: [
              { name: "Xiyue Zhang", me: true }
            ],
            venue: "Undergraduate Thesis, Department of Macromolecular Science, Fudan University, Jun 2025",
            metrics: [],
            abstract: "Self-Consistent Field Theory (SCFT) simulations of block copolymer self-assembly are highly sensitive to initial unit-cell dimensions Ds. Rather than directly regressing Ds with black-box networks that degrade at high χN, we formulate a PINN-DFT framework predicting 11 free-energy expansion coefficients constrained by the equilibrium variational condition δH[φ]/δφ = 0. Integrated as a warm-start initializer for Polyorder.jl SCFT, PINN-v3.0 cuts iterations from ~2,750 (uninformed initialization) to ~1,650 and saves 50–100 iterations over RPA initialization while preventing multi-period metastable defects.",
            hasArxiv: false,
            bibtex: ""
          }
        ]
      },
      news: {
        title: "Recent News",
        pill: "2023 – 2026",
        sub: "Milestones in research, competitions & internships",
        items: [
          { date: "2026.10", html: "First-author preprint <strong>arXiv:2610.20374</strong> on graph neural representations of block copolymer architectures posted on arXiv and submitted to <em>J. Chem. Inf. Model.</em>" },
          { date: "2026.09", html: "Selected among <strong>29 on-site SUPA finalists</strong> out of 3,000+ entrants in the <strong>BIREN GPU Model & Operator Challenge</strong> (Shanghai AI Lab × BIREN), winning the <strong>Third Prize</strong> (Jul) and <strong>Hackathon Popularity Award</strong> (Sep)." },
          { date: "2026.08", html: "Joined <strong>Gaowei Private Fund</strong> as a Quantitative Research Intern focusing on intraday multi-factor alpha modeling and lower-tail risk control." },
          { date: "2026.06", html: "Deployed the open-source <strong>Fudan Campus Digital-Twin Electricity Forecasting Pipeline</strong> across four campuses and Jiangwan Chemistry Building." },
          { date: "2026.05", html: "Joined <strong>Lianghan Technology</strong> as a Quantitative Research Intern working on Shenwan industry-hierarchy directed GNNs and ETF rotation." },
          { date: "2025.09", html: "Started M.S. studies in <strong>Polymer Condensed Matter Physics</strong> at Fudan University and received the <strong>Graduate Excellence Scholarship</strong>." }
        ]
      },
      experience: {
        title: "Research & Industry Experience",
        sub: "Filter by domain",
        filters: [
          { id: "all", label: "All (4)" },
          { id: "academic", label: "Academic & Systems (2)" },
          { id: "quant", label: "Quantitative Research (2)" }
        ],
        items: [
          {
            cat: "academic",
            role: "Graduate Researcher",
            org: "Department of Macromolecular Science, Fudan University",
            period: "Sep 2025 – Present",
            tag: "AI4S · GNN / PINN",
            tagClass: "green",
            bullets: [
              "<strong>Topology-Aware Polymer GNN:</strong> Built a 100k-graph block copolymer dataset (2–5 blocks) and a 5-layer GINE architecture for RPA instability prediction (5-seed MAPE <strong>0.42% ± 0.09%</strong>, zero-shot 6–10 block OOD <strong>R² 0.80 ± 0.11</strong>).",
              "<strong>SCFT & Field-Theory Acceleration:</strong> Developed physics-informed free-energy surrogates (PINN-DFT) enforcing variational equilibrium residuals to warm-start Polyorder.jl SCFT simulations."
            ]
          },
          {
            cat: "quant",
            role: "Quantitative Research Intern",
            org: "Gaowei Private Fund · Shanghai",
            period: "Aug 2026 – Nov 2026",
            tag: "Intraday Multi-Factor",
            tagClass: "blue",
            bullets: [
              "<strong>10:00 AM Multi-Factor Pipeline:</strong> Engineered 1,913 features (91 intraday stats, 1,051 first-window formula alphas, 771 lagged daily) with industry/log-size neutralization; lifted 2020–2024 5-fold OOF daily Pearson IC from <strong>0.0950 → 0.1123</strong> (Rank IC 0.0596 → 0.0685).",
              "<strong>Execution-Constrained Portfolio & Tail Control:</strong> Combined a 15-feature tradability predictor and EWMA rank smoothing under limit-up/down, T+1, 5% participation, and cost constraints (<strong>225.70%</strong> cum. net return, 26.60% ann., Sharpe 0.998); lower-tail Factor Transformer raised Sharpe to <strong>1.158</strong> and cut MaxDD to -25.32%.",
              "<strong>HPO & Signal-to-Portfolio Attribution:</strong> Ran GP+EI HPO (OOF IC 0.1174 / 0.0879) and LambdaRank attribution (2021–2024 baseline Sharpe 0.848 → 1.076)."
            ]
          },
          {
            cat: "quant",
            role: "Quantitative Research Intern",
            org: "Lianghan Technology · Shanghai",
            period: "May 2026 – Aug 2026",
            tag: "Directed GNN · ETF",
            tagClass: "blue",
            bullets: [
              "<strong>CSI 800 Shenwan Directed Lead-Lag GNN:</strong> Built a point-in-time industry-hierarchy directed gated GNN with Qlib Alpha158 (158→32 bottleneck + 5-step GRU) and 8-fold causal rolling retraining (5-day purge, 3-seed ensemble); beat CSI 800 in 5/5 rebalance phases during 2025.01–2026.10 blind test (<strong>+13.88% ann., +10.16% excess</strong> vs. +0.54% graph-free MLP, Sharpe +0.95, MaxDD 14.06% at 1.5bp).",
              "<strong>Sector ETF Rotation & Stress Testing:</strong> Evaluated 90 signal × risk configs; selected 16-feature GRU + Top-5/8 buffer + drawdown/MA20 brake delivering <strong>+30.52% ann.</strong> (+19.91% Alpha, IR +2.08), verified across 36-param plateaus, 20bp slippage, Top-20 trade exclusion, and 1,540-ETF survivor-free index deduplication."
            ]
          },
          {
            cat: "academic",
            role: "Graduate Research Assistant",
            org: "Office of Information Technology, Fudan University",
            period: "Mar 2026 – Jun 2026 · Aug 2024 – Feb 2025",
            tag: "Production ML · Digital Twin",
            tagClass: "green",
            bullets: [
              "<strong>Campus Digital-Twin Energy Forecasting:</strong> Built and deployed a scheduled PostgreSQL training/inference pipeline integrating electricity logs, weather, and academic calendar (18/52 features); Chemistry Building Ensemble achieved <strong>R² 0.856, MAPE 4.53%</strong>, rolling 30-day forecasts into 5 production tables.",
              "<strong>Physics-Constrained 1D Evacuation Simulation (2024–2025):</strong> Integrated physical constraints into deep surrogate optimization, cutting simulation cost by 20% alongside BI analytics for campus networks."
            ]
          }
        ]
      },
      projects: {
        title: "Selected Projects & Competitions",
        pill: "Open Source & Benchmarks",
        sub: "GPU systems, scientific pipelines & algorithmic competitions",
        items: [
          {
            title: "BIREN GPU Model & Operator Challenge",
            sub: "Shanghai AI Lab × BIREN Technology · Jul – Sep 2026",
            badge: "3rd Prize & Popularity Award",
            badgeClass: "amber",
            desc: "Selected among 29 on-site SUPA finalists out of 3,000+ entrants. Built a custom Spectral Convolution SUPA/C++ PyTorch Extension (13/13 tests passed, max rel. error 8.93e-08) and independently optimized three GPU kernels under active-cycle benchmarks: Complex GEMM (0.0092 ms, 2/32, 17.50× via WGMMA/TMA double buffering), C2C FFT (0.00575 ms, 8/32, 1.83× via radix-8), and MoE Dispatch (0.211 ms, 9/32, 4.43× via 3-path adaptive warp routing).",
            tags: ["SUPA / C++", "WGMMA / TMA", "PyTorch Ext.", "FNO"],
            link: null
          },
          {
            title: "Campus Digital-Twin Electricity Forecasting",
            sub: "Fudan University OIT · Open-Source Production Pipeline",
            badge: "Open Source",
            badgeClass: "green",
            desc: "End-to-end automated time-series pipeline for Jiangwan Chemistry Building and four Fudan campuses (Handan, Jiangwan, Fenglin, Zhangjiang). Separates original-only vs. imputed R² diagnostics, achieves R² 0.856 / MAPE 4.53% on the Chemistry Building, and upserts rolling 30-day forecasts to five PostgreSQL production tables with automated acceptance verification.",
            tags: ["Python", "PostgreSQL", "Ensemble ML", "Time Series"],
            link: { label: "GitHub Repo →", url: "https://github.com/kachrel/Electricity_Consumption_Forecast" }
          },
          {
            title: "Symbolic Alpha Mining & HF Return Forecasting",
            sub: "East China Cup Mathematical Modeling · May 2026",
            badge: "34.17M Samples",
            badgeClass: "blue",
            desc: "Built an AlphaTree genetic programming engine with GPU-batched evaluation across 30 high-frequency OHLCV datasets (34.17M rows) to forecast 5-min and 60-min returns. Combined 26 literature factors with 18 evolved alphas under Normal/Extreme regime stratification and Ridge stacking, lifting Extreme-Ret60 IC from -0.0061 to +0.0495.",
            tags: ["Genetic Programming", "LightGBM", "Ridge Stacking"],
            link: null
          },
          {
            title: "DanXi Campus App & Modeling Competitions",
            sub: "Open-Source Maintainer (2024–Present) · CUMCM (2023)",
            badge: "Swift & OR",
            badgeClass: "slate",
            desc: "Contributed refactoring and performance fixes to DanXi (Fudan campus Swift app), cutting bug feedback by 15%. In CUMCM 2023 (Shanghai Second Prize), coupled ARIMA demand forecasting with mixed-integer programming across 251 fresh-produce SKUs under shelf-space and availability constraints.",
            tags: ["Swift", "ARIMA", "Mixed-Integer Programming"],
            link: { label: "DanXi-swift →", url: "https://github.com/DanXi-Dev/DanXi-swift" }
          }
        ]
      },
      education: {
        title: "Education & Honors",
        pill: "Fudan University",
        items: [
          {
            school: "Fudan University",
            period: "Sep 2025 – Jun 2028 (Expected)",
            degree: "M.S. in Polymer Condensed Matter Physics",
            meta: "Department of Macromolecular Science · GPA 3.55 / 4.00 · Focus: AI for Science, Graph Neural Networks, Physics-Informed Neural Networks, Field-Theory Acceleration · Coursework: Quantitative Finance Practice (Multi-Factor ML, DolphinDB)."
          },
          {
            school: "Fudan University",
            period: "Sep 2021 – Jun 2025",
            degree: "B.Eng. in Polymer Materials & Engineering",
            meta: "Undergraduate Thesis on PINN-DFT acceleration of block copolymer SCFT · Second/Third-Prize Undergraduate Scholarships."
          }
        ],
        honorsHeading: "Selected Awards & Scholarships",
        honorsHeaders: ["Year", "Award / Honor", "Issuer"],
        honors: [
          ["2026.09", "Hackathon Popularity Award (29/3,000+ Finalist)", "Shanghai AI Lab × BIREN"],
          ["2026.07", "BIREN GPU Model & Operator Challenge — Third Prize", "Shanghai AI Lab × BIREN"],
          ["2025", "Graduate Excellence Scholarship", "Fudan University"],
          ["2023.09", "CUMCM — Shanghai Second Prize", "CSIAM Shanghai"],
          ["2022–2024", "Undergraduate 2nd & 3rd Prize Scholarships", "Fudan University"]
        ]
      },
      skills: {
        title: "Technical Stack",
        pill: "Research & Systems",
        groups: [
          {
            cat: "Languages & Systems",
            tags: ["Python (Proficient)", "C++", "SQL / PostgreSQL", "DolphinDB", "Julia", "Swift", "Git"]
          },
          {
            cat: "Machine Learning & AI4S",
            tags: ["PyTorch", "PyTorch Geometric (GINE / GAT)", "Physics-Informed NNs", "Transformer", "LightGBM / XGBoost", "scikit-learn", "SCFT / RPA / DFT"]
          },
          {
            cat: "GPU & High-Performance Computing",
            tags: ["SUPA Kernel Programming", "WGMMA / TMA Pipelining", "PyTorch C++ Extensions", "Active-Cycle Profiling", "Radix FFT / MoE Dispatch"]
          },
          {
            cat: "Quantitative Research & Data",
            tags: ["Multi-Factor Alpha (IC / Rank IC)", "Industry & Size Neutralization", "Walk-Forward & Causal Splits", "Genetic Programming Alphas", "Execution-Constrained Backtesting", "Qlib / VeighNa"]
          },
          {
            cat: "Languages",
            tags: ["Mandarin Chinese (Native)", "English (CET-6: 566, Academic Writing & Technical Interviews)"]
          }
        ]
      },
      footer: {
        left: "© 2026 Xiyue Zhang (张曦月) · Department of Macromolecular Science, Fudan University",
        right: "Hosted on GitHub Pages · Updated Dec 2026"
      }
    },

    zh: {
      pageTitle: "张曦月 (Xiyue Zhang) — 个人学术主页",
      brand: "张曦月",
      printBtn: "打印 CV",
      themeLight: "☀ 浅色",
      themeDark: "☾ 深色",
      nav: [
        { href: "#sec-about", label: "个人简介" },
        { href: "#sec-research", label: "研究方向" },
        { href: "#sec-publications", label: "论文成果" },
        { href: "#sec-news", label: "近期动态" },
        { href: "#sec-experience", label: "科研与实习" },
        { href: "#sec-projects", label: "项目与竞赛" },
        { href: "#sec-education", label: "教育与技能" }
      ],
      hero: {
        name: "张曦月",
        altName: "Xiyue Zhang",
        status: "复旦大学 · 理学硕士在读",
        affil: "复旦大学 高分子科学系（高分子凝聚态物理）· 中国上海",
        bio: "现为<strong>复旦大学高分子凝聚态物理</strong>方向硕士研究生（2025 年获复旦工学学士，预计 2028 年获理学硕士）。主要研究方向聚焦于 <strong>AI for Science</strong>、<strong>图表示学习（GNN）</strong>与<strong>统计场论计算加速</strong>——通过面向拓扑结构的图神经网络与物理信息神经网络（PINN），加速复杂嵌段共聚物的相行为与微相分离预测（RPA / SCFT）。同时长期投入 <strong>GPU 自定义算子优化</strong>与<strong>量化机器学习</strong>研究。",
        tags: [
          "AI for Science",
          "图神经网络 (GNN)",
          "物理信息神经网络 (PINN)",
          "高分子物理 (RPA / SCFT)",
          "GPU 算子优化",
          "量化机器学习"
        ],
        copyEmail: "复制邮箱",
        emailCopied: "已复制邮箱：" + EMAIL,
        bibtexCopied: "已复制 BibTeX 引用"
      },
      kpis: [
        {
          label: "学术履历",
          pill: "2025–2028",
          pillClass: "blue",
          big: "复旦 硕士",
          meta: "高分子凝聚态物理 · 硕士 GPA 3.55 / 4.00",
          muted: "复旦大学硕士优秀奖学金 · 上海"
        },
        {
          label: "一作论文预印本",
          pill: "审稿中",
          pillClass: "green",
          big: "0.42% MAPE",
          meta: "arXiv:2610.20374（J. Chem. Inf. Model.）",
          muted: "10 万拓扑图数据集 · 6–10 嵌段零样本外推 R² 0.80"
        },
        {
          label: "GPU 算子与系统",
          pill: "速度 2/32",
          pillClass: "amber",
          big: "17.50×",
          meta: "复数 GEMM 0.0092 ms · FFT 1.83× · MoE 4.43×",
          muted: "壁仞飞翔杯三等奖 & 线下黑客松人气奖"
        },
        {
          label: "量化机器学习",
          pill: "5/5 全相位",
          pillClass: "blue",
          big: "+10.16%/年",
          meta: "中证 800 申万有向图指增盲测年化超额",
          muted: "1,913 维首窗口多因子 OOF 日频 IC 0.1123"
        }
      ],
      research: {
        title: "核心研究方向",
        pill: "3 大研究主线",
        sub: "方法论设计、量化基准对比与可复现工程体系",
        banner: "<strong>研究主线：</strong>将结构化先验（聚合物拓扑图、自由能泛函变分约束与因果行业关联图）与高性能数值计算结合，面向高维软物质物理预测、GPU 算子加速及金融时序建模问题。",
        pillars: [
          {
            title: "软物质与高分子图表示学习",
            desc: "面向任意多嵌段共聚物架构的拓扑图编码器",
            pill: "AI4S · GNN",
            pillClass: "green",
            metrics: [
              ["图数据集规模", "10 万拓扑图（2–5 嵌段）"],
              ["域内 5 种子 MAPE", "0.42% ± 0.09%"],
              ["零样本外推 (6–10)", "R² 0.80 ± 0.11"],
              ["百样本小样本迁移", "10.58% → 3.77% MAPE"]
            ],
            checkTitle: "核心工作",
            checks: [
              { ico: "✓", cls: "pass", label: "统一拓扑表征：", text: "五层 GINE 图编码器覆盖线形、星形、环状、支化等架构，替代传统逐架构解析 RPA 推导。" },
              { ico: "✓", cls: "pass", label: "跨尺寸泛化与迁移：", text: "显著优于固定描述符 MLP（2.21% MAPE）与 Transformer 外推（R² -0.17），并有效迁移至失稳波数预测。" }
            ],
            takeawayClass: "passed",
            takeaway: "第一作者论文已发布于 arXiv:2610.20374，目前在 J. Chem. Inf. Model. 审稿中。"
          },
          {
            title: "物理信息神经网络与 SCFT 加速",
            desc: "面向聚合物自组装的变分自由能代理建模",
            pill: "PINN · SCFT",
            pillClass: "blue",
            metrics: [
              ["目标物理量", "AB 共聚物平衡尺寸 Ds"],
              ["物理约束损失", "δH[φ]/δφ = 0 变分残差"],
              ["模型演进", "PINN-v1/v2/v3（11 系数）"],
              ["SCFT 收敛加速", "2,750 → ~1,650 步"]
            ],
            checkTitle: "核心工作",
            checks: [
              { ico: "•", cls: "blue", label: "PINN-DFT 融合：", text: "预测密度泛函自由能展开系数而非黑盒回归元胞尺寸，消除高 χN 外推区系统偏差。" },
              { ico: "•", cls: "blue", label: "接入数值求解器：", text: "嵌入课题组 Polyorder.jl SCFT 流程，相对 RPA 初值减少 50–100 步迭代并避免多倍周期亚稳态。" }
            ],
            takeawayClass: "",
            takeaway: "复旦大学本科毕业论文工作，探索可微物理先验与自洽场数值求解器的深度耦合。"
          },
          {
            title: "GPU 算子优化与量化机器学习",
            desc: "高性能底层 Kernel 调优与因果图多因子建模",
            pill: "SUPA · Quant",
            pillClass: "amber",
            metrics: [
              ["复数 GEMM", "0.0092 ms (17.50×, 2/32)"],
              ["MoE / C2C FFT", "4.43× / 1.83× 活跃周期"],
              ["中证 800 有向图", "年化 +13.88%（超额 +10.16%）"],
              ["首窗口多因子", "累计 +225.70%（IC 0.112）"]
            ],
            checkTitle: "核心工作",
            checks: [
              { ico: "✓", cls: "pass", label: "Tensor Core 算子优化：", text: "在壁仞 GPU 上独立实现 WGMMA/TMA 双缓冲流水、radix-8 FFT 与三路径自适应 MoE 分发。" },
              { ico: "✓", cls: "pass", label: "因果金融图建模：", text: "构建申万 PIT 行业有向门控图网络及全执行约束日内多因子组合，完成多维极端压测。" }
            ],
            takeawayClass: "",
            takeaway: "将科学计算的严谨实验范式（防泄漏切分、系统消融与性能剖析）贯通至实际工程与量化系统。"
          }
        ]
      },
      publications: {
        title: "论文与学位成果",
        pill: "1 篇一作预印本 · 1 篇本科论文",
        sub: "点击“摘要”或“BibTeX”展开详细内容与一键引用",
        btnArxiv: "arXiv:2610.20374",
        btnAbstract: "展开摘要",
        btnBibtex: "BibTeX",
        btnCopyBib: "复制 BibTeX",
        items: [
          {
            type: "preprint",
            badge: "预印本 · Under Review",
            badgeClass: "green",
            title: "Effective Graph Neural Representation of Chain Architectures of Block Copolymers Tested by Predicting RPA Instability Limits",
            authors: [
              { name: "Xiyue Zhang (张曦月)", me: true },
              { name: "Yutong Wu", me: false },
              { name: "Yi-Xin Liu", me: false }
            ],
            venue: "Journal of Chemical Information and Modeling（审稿中）· arXiv:2610.20374 [cond-mat.soft, physics.comp-ph]，2026 年 10 月",
            metrics: [
              { label: "域内预测 MAPE（5 随机种子）", val: "0.42% ± 0.09%", pct: 95, cls: "green", left: "GINE：0.42%", right: "固定描述符 MLP：2.21%" },
              { label: "零样本外推（6–10 嵌段）", val: "R² = 0.80 ± 0.11", pct: 80, cls: "", left: "GINE：+0.80", right: "Transformer：-0.17" },
              { label: "小样本迁移（100 标签）", val: "10.58% → 3.77%", pct: 64, cls: "green", left: "零样本：10.58%", right: "百样本迁移：3.77% MAPE" }
            ],
            abstract: "针对传统随机相近似（RPA）需逐架构解析推导、难以覆盖指数级多嵌段共聚物拓扑组合空间的问题，本文提出面向非环 AB 多嵌段共聚物链架构的通用图表示学习框架。我们在 10 万种 2–5 嵌段共聚物拓扑图数据集上训练五层 GINE 图编码器，单模型 5 种子域内预测 MAPE 达 0.42% ± 0.09%（显著优于固定描述符 MLP 的 2.21% ± 0.10%）；冻结参数零样本外推至未见 6–10 嵌段拓扑仍保持 R² = 0.80 ± 0.11（Transformer 为 -0.17 ± 0.67）；仅使用 100 条目标标签微调即可将外推 MAPE 从 10.58% 降至 3.77%，并可迁移至失稳波数预测任务。",
            hasArxiv: true,
            bibtex: BIBTEX_RPA
          },
          {
            type: "thesis",
            badge: "本科毕业论文 · 2025",
            badgeClass: "blue",
            title: "基于物理信息神经网络（PINN）的嵌段共聚物平衡相结构尺寸预测",
            authors: [
              { name: "张曦月 (Xiyue Zhang)", me: true }
            ],
            venue: "复旦大学 高分子科学系 本科毕业论文，2025 年 6 月",
            metrics: [],
            abstract: "自洽场理论（SCFT）对初始元胞尺寸 Ds 高度敏感。针对直接黑盒回归在高 χN 外推区存在系统偏差的问题，本文提出 PINN-DFT 融合框架，将平衡态自由能泛函变分导数为零（δH[φ]/δφ = 0）的物理条件写入损失函数，通过三代模型迭代预测 11 个自由能展开系数并重构密度场。将预测初值接入课题组 Polyorder.jl SCFT 求解器后，相对无经验随机初值将迭代步数由约 2,750 步降至约 1,650 步，相对 RPA 初值亦可减少约 50–100 步迭代，并有效规避多倍周期亚稳态缺陷。",
            hasArxiv: false,
            bibtex: ""
          }
        ]
      },
      news: {
        title: "近期动态",
        pill: "2023 – 2026",
        sub: "论文发表、竞赛获奖与科研实习进展",
        items: [
          { date: "2026.10", html: "第一作者论文 <strong>arXiv:2610.20374</strong>（图表示学习预测嵌段共聚物 RPA 失稳极限）上线 arXiv，并投稿至 <em>J. Chem. Inf. Model.</em>（审稿中）。" },
          { date: "2026.09", html: "在<strong>壁仞飞翔杯·模型与算子挑战赛</strong>（上海 AI Lab × 壁仞科技）中从 3,000 余名选手入选 <strong>29 人线下 SUPA 黑客松</strong>，获<strong>三等奖</strong>（7 月）与<strong>黑客松人气奖</strong>（9 月）。" },
          { date: "2026.08", html: "加入<strong>高维基金</strong>担任量化研究实习生，负责开盘首窗口多因子建模、全约束回放与下尾风险控制。" },
          { date: "2026.06", html: "开源并上线<strong>复旦校园数字孪生用电预测生产系统</strong>，覆盖四校区与江湾化学楼的定时训练与滚动写库。" },
          { date: "2026.05", html: "加入<strong>量函科技</strong>担任量化研究实习生，开展中证 800 申万先验有向图指增与行业 ETF 轮动归因研究。" },
          { date: "2025.09", html: "进入<strong>复旦大学高分子凝聚态物理</strong>方向攻读理学硕士，获复旦大学<strong>硕士优秀奖学金</strong>。" }
        ]
      },
      experience: {
        title: "科研与实习经历",
        sub: "按方向筛选",
        filters: [
          { id: "all", label: "全部 (4)" },
          { id: "academic", label: "科研与系统工程 (2)" },
          { id: "quant", label: "量化研究实习 (2)" }
        ],
        items: [
          {
            cat: "academic",
            role: "硕士研究生（科研）",
            org: "复旦大学 高分子科学系",
            period: "2025.09 – 至今",
            tag: "AI4S · GNN / PINN",
            tagClass: "green",
            bullets: [
              "<strong>多嵌段聚合物拓扑图表示学习：</strong>构建 10 万种 2–5 嵌段共聚物拓扑图数据集与五层 GINE 编码器，5 种子域内预测 MAPE 达 <strong>0.42% ± 0.09%</strong>，零样本外推至 6–10 嵌段仍保持 <strong>R² 0.80 ± 0.11</strong>。",
              "<strong>场论加速与物理先验：</strong>构建基于自由能变分残差约束的 PINN-DFT 代理模型，为 Polyorder.jl SCFT 求解提供高精度初值。"
            ]
          },
          {
            cat: "quant",
            role: "量化研究实习生",
            org: "高维基金 · 上海",
            period: "2026.08 – 2026.11",
            tag: "日内多因子建模",
            tagClass: "blue",
            bullets: [
              "<strong>开盘首窗口多因子体系：</strong>以 10:00 为决策时点整合 1,913 维特征（91 维首半小时量价、1,051 维公式因子、771 维前日日频），完成行业与 log 市值中性化；2020–2024 五折扩展 OOF 日频截面 IC 由 <strong>0.0950 提至 0.1123</strong>（Rank IC 0.0596 → 0.0685）。",
              "<strong>全约束回放与下尾风控：</strong>结合 15 维可买概率预测与 EWMA 排名平滑纳入涨跌停、T+1、5% 成交量参与率与真实费率约束，主策略扣费净收益 <strong>225.70%</strong>（年化 26.60%、Sharpe 0.998）；13 组因子 Transformer 下尾二分类将 Sharpe 提至 <strong>1.158</strong>、最大回撤收窄至 -25.32%。",
              "<strong>贝叶斯调参与信号归因：</strong>开展 GP+EI 年度折调参（OOF IC 0.1174 / 0.0879），并验证 LambdaRank 信号层优化将 2021–2024 基线 Sharpe 由 0.848 提至 1.076。"
            ]
          },
          {
            cat: "quant",
            role: "量化研究实习生",
            org: "量函科技有限公司 · 上海",
            period: "2026.05 – 2026.08",
            tag: "有向图网络 · ETF 轮动",
            tagClass: "blue",
            bullets: [
              "<strong>中证 800 申万先验有向图指增：</strong>构建申万 PIT 行业先验与成交额有向门控图网络，结合 Qlib Alpha158（158→32 瓶颈 + 5 步 GRU）与 8 折严格因果滚动重训（5 日 Purge、3 种子集成）；2025.01–2026.10 盲测期 5/5 全相位跑赢中证 800，1.5bp 费率下年化 <strong>+13.88%、超额 +10.16%/年</strong>（无图 MLP 仅 +0.54%），Sharpe +0.95、回撤 14.06%。",
              "<strong>行业 ETF 轮动与极端压力测试：</strong>完成 90 组信号×风控对照，选定 16 维因果特征 GRU + Top-5/8 缓冲 + 回撤/MA20 刹车方案，年化净收益 <strong>+30.52%</strong>（Alpha +19.91%、IR +2.08）；通过 36 组双参高原、20bp 滑点、禁买 Top-20 交易消融及 1,540 只全市场 ETF 因果去重审计。"
            ]
          },
          {
            cat: "academic",
            role: "科研与工程助管",
            org: "复旦大学信息化办公室",
            period: "2026.03 – 2026.06 · 2024.08 – 2025.02",
            tag: "数字孪生 · 生产管线",
            tagClass: "green",
            bullets: [
              "<strong>校园数字孪生用电预测系统：</strong>独立开发覆盖江湾化学楼与复旦四校区的定时训练、未来 30 天滚动推理及 5 张 PostgreSQL 业务表自动 upsert 生产管线（18/52 维天气与校历特征），化学楼集成模型达 <strong>R² 0.856、MAPE 4.53%</strong>。",
              "<strong>物理约束 1D 逃生模拟（2024–2025）：</strong>结合物理约束优化深度学习代理模拟，降低计算开销 20%，并负责校园网与教学平台 BI 数据可视化支持。"
            ]
          }
        ]
      },
      projects: {
        title: "代表项目与学科竞赛",
        pill: "开源与性能基准",
        sub: "GPU 算子优化、开源生产管线与建模竞赛",
        items: [
          {
            title: "壁仞飞翔杯 · 模型与算子挑战赛",
            sub: "上海人工智能实验室 × 壁仞科技 · 2026.07 – 2026.09",
            badge: "三等奖 & 黑客松人气奖",
            badgeClass: "amber",
            desc: "从 3,000 余名参赛者中入选 29 人线下 SUPA 黑客松。独立完成 SUPA/C++ Spectral Convolution PyTorch Extension（13/13 数值用例通过，最大相对误差 8.93e-08）；线下赛独立优化三项 GPU 算子（活跃周期基准实测）：复数 GEMM 0.0092 ms（2/32，WGMMA/TMA 双缓冲加速 17.50×）、C2C FFT 0.00575 ms（8/32，radix-8 加速 1.83×）、MoE 分发 0.211 ms（9/32，三路径自适应 warp 路由加速 4.43×）。",
            tags: ["SUPA / C++", "WGMMA / TMA", "PyTorch 扩展", "FNO"],
            link: null
          },
          {
            title: "复旦四校区与化学楼用电预测系统",
            sub: "复旦大学信息化办公室 · 开源生产级项目",
            badge: "已开源",
            badgeClass: "green",
            desc: "面向江湾化学楼及邯郸、江湾、枫林、张江四校区的自动化日用电预测生产管线。显式区分 original_only_R2 与填补点指标，避免评估失真；化学楼集成模型达 R² 0.856、MAPE 4.53%，配备自动化部署验收与写库回查脚本，滚动写回 5 张 PostgreSQL 业务表。",
            tags: ["Python", "PostgreSQL", "集成学习", "时间序列"],
            link: { label: "查看源码 →", url: "https://github.com/kachrel/Electricity_Consumption_Forecast" }
          },
          {
            title: "高频符号因子挖掘与 5/60 分钟收益预测",
            sub: "华东杯数学建模邀请赛 · 2026.05",
            badge: "3,417 万样本",
            badgeClass: "blue",
            desc: "面向 30 个 OHLCV 高频数据集（3,417 万条样本），实现支持 GPU 批量评估的 AlphaTree 遗传编程引擎与四路演化搜索，融合 26 个文献因子与 18 个演化因子构建 44 维特征；采用 Normal/Extreme 极端行情分层与 Ridge 集成，将 Extreme-Ret60 IC 由 -0.0061 提升至 +0.0495。",
            tags: ["遗传编程", "LightGBM", "Ridge 集成"],
            link: null
          },
          {
            title: "旦挞（DanXi）开源客户端 & 数学建模",
            sub: "开源维护（2024–至今）· CUMCM 上海二等奖（2023）",
            badge: "Swift & 运筹优化",
            badgeClass: "slate",
            desc: "参与复旦校园社区应用 DanXi（Swift）架构重构与性能瓶颈修复，降低 Bug 反馈率 15%。在全国大学生数学建模竞赛（上海赛区二等奖）中，整合 251 个生鲜单品流水，结合 ARIMA 预测与混合整数规划求解陈列及库存约束下的最优定价补货方案。",
            tags: ["Swift", "ARIMA", "混合整数规划"],
            link: { label: "DanXi-swift →", url: "https://github.com/DanXi-Dev/DanXi-swift" }
          }
        ]
      },
      education: {
        title: "教育背景与荣誉",
        pill: "复旦大学",
        items: [
          {
            school: "复旦大学",
            period: "2025.09 – 2028.06（预计）",
            degree: "高分子凝聚态物理 · 理学硕士",
            meta: "高分子科学系 · 硕士 GPA 3.55 / 4.00 · 研究方向：AI for Science、图神经网络、物理信息神经网络、场论计算加速 · 相关课程：《量化金融实务》（多因子机器学习、DolphinDB 因子工程与回测框架）。"
          },
          {
            school: "复旦大学",
            period: "2021.09 – 2025.06",
            degree: "高分子材料与工程 · 工学学士",
            meta: "本科毕业论文聚焦 PINN-DFT 加速嵌段共聚物 SCFT 计算 · 获复旦大学本科生二、三等奖学金。"
          }
        ],
        honorsHeading: "主要获奖与荣誉",
        honorsHeaders: ["时间", "奖项 / 荣誉", "颁发机构"],
        honors: [
          ["2026.09", "壁仞飞翔杯黑客松人气奖（29/3,000+ 线下决赛）", "上海 AI Lab × 壁仞科技"],
          ["2026.07", "壁仞飞翔杯·模型与算子赛道 三等奖", "上海 AI Lab × 壁仞科技"],
          ["2025", "硕士优秀奖学金", "复旦大学"],
          ["2023.09", "全国大学生数学建模竞赛 上海赛区二等奖", "上海市工业与应用数学学会"],
          ["2022–2024", "本科生优秀学生二等、三等奖学金", "复旦大学"]
        ]
      },
      skills: {
        title: "技术栈与工具",
        pill: "科研与工程",
        groups: [
          {
            cat: "编程语言与工程基础",
            tags: ["Python（熟练）", "C++", "SQL / PostgreSQL", "DolphinDB", "Julia", "Swift", "Git"]
          },
          {
            cat: "机器学习与 AI4S",
            tags: ["PyTorch", "PyTorch Geometric (GINE / GAT)", "物理信息神经网络 (PINN)", "Transformer", "LightGBM / XGBoost", "scikit-learn", "SCFT / RPA / DFT"]
          },
          {
            cat: "GPU 编程与高性能计算",
            tags: ["SUPA 自定义算子", "WGMMA / TMA 双缓冲", "PyTorch C++ Extension", "活跃周期 Profiling", "Radix FFT / MoE 分发"]
          },
          {
            cat: "量化研究与数据工程",
            tags: ["多因子检验 (IC / Rank IC)", "行业与市值中性化", "严格因果 Walk-Forward", "遗传编程因子挖掘", "全约束组合回测", "Qlib / VeighNa"]
          },
          {
            cat: "语言能力",
            tags: ["中文（母语）", "英语（CET-6 566，可流畅英文论文写作与技术面试）"]
          }
        ]
      },
      footer: {
        left: "© 2026 张曦月 (Xiyue Zhang) · 复旦大学高分子科学系",
        right: "部署于 GitHub Pages · 更新于 2026 年 12 月"
      }
    }
  };

  let state = {
    lang: "en",
    theme: "light",
    expFilter: "all"
  };

  let toastTimer = null;

  function initPreferences() {
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    const savedLang = localStorage.getItem("hp_lang");
    if (urlLang === "zh" || urlLang === "en") {
      state.lang = urlLang;
    } else if (savedLang === "zh" || savedLang === "en") {
      state.lang = savedLang;
    }

    const savedTheme = localStorage.getItem("hp_theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      state.theme = savedTheme;
    }
    applyTheme();
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const t = CONTENT[state.lang];
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.textContent = state.theme === "dark" ? t.themeDark : t.themeLight;
    }
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 2200);
  }

  function copyText(text, successMsg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(successMsg);
      }).catch(function () {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(successMsg);
    } catch (e) {
      showToast(text);
    }
    document.body.removeChild(ta);
  }

  function renderAll() {
    const t = CONTENT[state.lang];
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = t.pageTitle;

    // Topbar
    document.getElementById("brand-title").textContent = t.brand;
    document.getElementById("print-cv-btn").textContent = t.printBtn;
    document.getElementById("lang-en").classList.toggle("active", state.lang === "en");
    document.getElementById("lang-zh").classList.toggle("active", state.lang === "zh");
    applyTheme();

    const navEl = document.getElementById("nav-links");
    navEl.innerHTML = t.nav.map(function (item) {
      return '<a href="' + item.href + '">' + item.label + "</a>";
    }).join("");

    // Hero
    document.getElementById("hero-name").textContent = t.hero.name;
    document.getElementById("hero-alt-name").textContent = t.hero.altName;
    document.getElementById("hero-status").innerHTML = '<span class="dot"></span>' + t.hero.status;
    document.getElementById("hero-affil").textContent = t.hero.affil;
    document.getElementById("hero-bio").innerHTML = t.hero.bio;
    document.getElementById("hero-tags").innerHTML = t.hero.tags.map(function (tag) {
      return '<span class="pill blue">' + tag + "</span>";
    }).join("");

    document.getElementById("hero-actions").innerHTML =
      '<a class="btn btn-blue" href="mailto:' + EMAIL + '">✉ ' + EMAIL + "</a>" +
      '<button type="button" class="btn" id="copy-email-btn">' + t.hero.copyEmail + "</button>" +
      '<a class="btn" href="' + GITHUB_URL + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>' +
      '<a class="btn btn-green" href="' + ARXIV_URL + '" target="_blank" rel="noopener noreferrer">arXiv:2610.20374 ↗</a>';

    document.getElementById("copy-email-btn").addEventListener("click", function () {
      copyText(EMAIL, t.hero.emailCopied);
    });

    // KPI Grid
    document.getElementById("kpi-grid").innerHTML = t.kpis.map(function (k) {
      return (
        '<div class="kpi-card">' +
          '<div class="kpi-hd">' +
            '<span class="kpi-label">' + k.label + "</span>" +
            '<span class="pill ' + k.pillClass + '">' + k.pill + "</span>" +
          "</div>" +
          '<div class="kpi-big">' + k.big + "</div>" +
          '<div class="kpi-meta">' + k.meta + "</div>" +
          '<div class="kpi-muted">' + k.muted + "</div>" +
        "</div>"
      );
    }).join("");

    // Research Pillars (#sec-gates inspired)
    document.getElementById("research-title").textContent = t.research.title;
    document.getElementById("research-pill").textContent = t.research.pill;
    document.getElementById("research-sub").textContent = t.research.sub;
    document.getElementById("research-banner").innerHTML = t.research.banner;
    document.getElementById("research-grid").innerHTML = t.research.pillars.map(function (p) {
      const kvRows = p.metrics.map(function (m) {
        return '<div class="kv-row"><span class="kv-k">' + m[0] + '</span><span class="kv-v">' + m[1] + "</span></div>";
      }).join("");
      const checks = p.checks.map(function (c) {
        return (
          '<div class="check-row">' +
            '<span class="check-ico ' + c.cls + '">' + c.ico + "</span>" +
            '<div><span class="check-label">' + c.label + "</span> " + c.text + "</div>" +
          "</div>"
        );
      }).join("");
      return (
        '<article class="gate-card">' +
          '<div class="gate-hd">' +
            "<div>" +
              '<div class="gate-title">' + p.title + "</div>" +
              '<div class="gate-desc">' + p.desc + "</div>" +
            "</div>" +
            '<span class="pill ' + p.pillClass + '">' + p.pill + "</span>" +
          "</div>" +
          '<div class="app-raw-box">' + kvRows + "</div>" +
          "<div>" +
            '<div class="check-title">' + p.checkTitle + "</div>" +
            '<div class="check-list">' + checks + "</div>" +
          "</div>" +
          '<div class="feedback-box ' + p.takeawayClass + '">' + p.takeaway + "</div>" +
        "</article>"
      );
    }).join("");

    // Publications
    document.getElementById("pub-title").textContent = t.publications.title;
    document.getElementById("pub-pill").textContent = t.publications.pill;
    document.getElementById("pub-sub").textContent = t.publications.sub;
    document.getElementById("pub-list").innerHTML = t.publications.items.map(function (pub, idx) {
      const authorsHtml = pub.authors.map(function (a) {
        return a.me ? '<span class="me">' + a.name + "</span>" : a.name;
      }).join(", ");

      const metricsHtml = pub.metrics.length
        ? '<div class="pub-metrics">' + pub.metrics.map(function (m) {
            return (
              '<div class="threshold-wrap">' +
                '<div class="threshold-hd"><span>' + m.label + "</span><strong>" + m.val + "</strong></div>" +
                '<div class="threshold-track"><div class="threshold-fill ' + m.cls + '" style="width:' + m.pct + '%;"></div></div>' +
                '<div class="threshold-ticks"><span>' + m.left + "</span><span>" + m.right + "</span></div>" +
              "</div>"
            );
          }).join("") + "</div>"
        : "";

      const arxivBtn = pub.hasArxiv
        ? '<a class="btn btn-blue" href="' + ARXIV_URL + '" target="_blank" rel="noopener noreferrer">' + t.publications.btnArxiv + " ↗</a>"
        : "";

      const bibBtn = pub.bibtex
        ? '<button type="button" class="btn" data-toggle="bib-' + idx + '">' + t.publications.btnBibtex + "</button>" +
          '<button type="button" class="btn btn-green" data-copy-bib="' + idx + '">' + t.publications.btnCopyBib + "</button>"
        : "";

      const bibDrawer = pub.bibtex
        ? '<div class="drawer-box" id="bib-' + idx + '"><pre class="bibtex-pre">' + pub.bibtex + "</pre></div>"
        : "";

      return (
        '<article class="pub-item ' + pub.type + '">' +
          '<div class="pub-top">' +
            '<h3 class="pub-title">' + pub.title + "</h3>" +
            '<span class="pill ' + pub.badgeClass + '">' + pub.badge + "</span>" +
          "</div>" +
          '<div class="pub-authors">' + authorsHtml + "</div>" +
          '<div class="pub-venue">' + pub.venue + "</div>" +
          metricsHtml +
          '<div class="pub-actions">' +
            arxivBtn +
            '<button type="button" class="btn" data-toggle="abs-' + idx + '">' + t.publications.btnAbstract + "</button>" +
            bibBtn +
          "</div>" +
          '<div class="drawer-box" id="abs-' + idx + '">' + pub.abstract + "</div>" +
          bibDrawer +
        "</article>"
      );
    }).join("");

    // Bind publication drawers & copy
    document.querySelectorAll("[data-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = document.getElementById(btn.getAttribute("data-toggle"));
        if (target) target.classList.toggle("open");
      });
    });

    document.querySelectorAll("[data-copy-bib]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const idx = Number(btn.getAttribute("data-copy-bib"));
        const bib = t.publications.items[idx].bibtex;
        if (bib) copyText(bib, t.hero.bibtexCopied);
      });
    });

    // News
    document.getElementById("news-title").textContent = t.news.title;
    document.getElementById("news-pill").textContent = t.news.pill;
    document.getElementById("news-sub").textContent = t.news.sub;
    document.getElementById("news-feed").innerHTML = t.news.items.map(function (n) {
      return (
        '<div class="j-item">' +
          '<div class="j-date">' + n.date + "</div>" +
          '<div class="j-body">' + n.html + "</div>" +
        "</div>"
      );
    }).join("");

    // Experience
    document.getElementById("exp-title").textContent = t.experience.title;
    document.getElementById("exp-sub").textContent = t.experience.sub;
    renderExperience();

    // Projects
    document.getElementById("proj-title").textContent = t.projects.title;
    document.getElementById("proj-pill").textContent = t.projects.pill;
    document.getElementById("proj-sub").textContent = t.projects.sub;
    document.getElementById("proj-grid").innerHTML = t.projects.items.map(function (pr) {
      const tagsHtml = pr.tags.map(function (tg) {
        return '<span class="skill-tag">' + tg + "</span>";
      }).join("");
      const linkHtml = pr.link
        ? '<a class="btn btn-blue" href="' + pr.link.url + '" target="_blank" rel="noopener noreferrer">' + pr.link.label + "</a>"
        : "";
      return (
        '<article class="proj-card">' +
          '<div class="proj-hd">' +
            "<div>" +
              '<div class="proj-title">' + pr.title + "</div>" +
              '<div class="proj-sub">' + pr.sub + "</div>" +
            "</div>" +
            '<span class="pill ' + pr.badgeClass + '">' + pr.badge + "</span>" +
          "</div>" +
          '<p class="proj-desc">' + pr.desc + "</p>" +
          '<div class="proj-foot">' +
            '<div class="skill-tags">' + tagsHtml + "</div>" +
            linkHtml +
          "</div>" +
        "</article>"
      );
    }).join("");

    // Education & Honors
    document.getElementById("edu-title").textContent = t.education.title;
    document.getElementById("edu-pill").textContent = t.education.pill;
    document.getElementById("edu-list").innerHTML = t.education.items.map(function (e) {
      return (
        '<div class="edu-item">' +
          '<div class="edu-hd">' +
            '<span class="edu-school">' + e.school + "</span>" +
            '<span class="exp-period">' + e.period + "</span>" +
          "</div>" +
          '<div class="edu-deg">' + e.degree + "</div>" +
          '<div class="edu-meta">' + e.meta + "</div>" +
        "</div>"
      );
    }).join("");

    document.getElementById("honors-heading").textContent = t.education.honorsHeading;
    document.getElementById("honors-thead").innerHTML = t.education.honorsHeaders.map(function (h) {
      return "<th>" + h + "</th>";
    }).join("");
    document.getElementById("honors-tbody").innerHTML = t.education.honors.map(function (row) {
      return (
        "<tr>" +
          '<td class="mono" style="white-space:nowrap;">' + row[0] + "</td>" +
          "<td><strong>" + row[1] + "</strong></td>" +
          "<td>" + row[2] + "</td>" +
        "</tr>"
      );
    }).join("");

    // Skills
    document.getElementById("skills-title").textContent = t.skills.title;
    document.getElementById("skills-pill").textContent = t.skills.pill;
    document.getElementById("skills-list").innerHTML = t.skills.groups.map(function (g) {
      return (
        '<div class="skill-group">' +
          '<div class="skill-cat">' + g.cat + "</div>" +
          '<div class="skill-tags">' + g.tags.map(function (s) {
            return '<span class="skill-tag">' + s + "</span>";
          }).join("") + "</div>" +
        "</div>"
      );
    }).join("");

    // Footer
    document.getElementById("site-footer").innerHTML =
      "<span>" + t.footer.left + "</span>" +
      '<span class="mono">' + t.footer.right + "</span>";
  }

  function renderExperience() {
    const t = CONTENT[state.lang].experience;
    const filtersEl = document.getElementById("exp-filters");
    filtersEl.innerHTML = t.filters.map(function (f) {
      return (
        '<button type="button" class="seg-btn ' + (state.expFilter === f.id ? "active" : "") + '" data-exp-filter="' + f.id + '">' +
          f.label +
        "</button>"
      );
    }).join("");

    filtersEl.querySelectorAll("[data-exp-filter]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.expFilter = btn.getAttribute("data-exp-filter");
        renderExperience();
      });
    });

    const filtered = t.items.filter(function (item) {
      return state.expFilter === "all" || item.cat === state.expFilter;
    });

    document.getElementById("exp-list").innerHTML = filtered.map(function (item) {
      return (
        '<article class="exp-card">' +
          '<div class="exp-hd">' +
            '<div><span class="exp-role">' + item.role + '</span> · <span class="exp-org">' + item.org + "</span></div>" +
            '<div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">' +
              '<span class="pill ' + item.tagClass + '">' + item.tag + "</span>" +
              '<span class="exp-period">' + item.period + "</span>" +
            "</div>" +
          "</div>" +
          '<ul class="exp-bullets">' + item.bullets.map(function (b) {
            return "<li>" + b + "</li>";
          }).join("") + "</ul>" +
        "</article>"
      );
    }).join("");
  }

  function setupScrollSpy() {
    const sections = Array.from(document.querySelectorAll("section.sec-anchor"));
    if (!sections.length) return;
    window.addEventListener("scroll", function () {
      let currentId = sections[0].id;
      const offset = 110;
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= offset) {
          currentId = sections[i].id;
        }
      }
      document.querySelectorAll("#nav-links a").forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + currentId);
      });
    }, { passive: true });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initPreferences();
    renderAll();
    setupScrollSpy();

    document.getElementById("lang-en").addEventListener("click", function () {
      state.lang = "en";
      localStorage.setItem("hp_lang", "en");
      renderAll();
    });

    document.getElementById("lang-zh").addEventListener("click", function () {
      state.lang = "zh";
      localStorage.setItem("hp_lang", "zh");
      renderAll();
    });

    document.getElementById("theme-toggle").addEventListener("click", function () {
      state.theme = state.theme === "light" ? "dark" : "light";
      localStorage.setItem("hp_theme", state.theme);
      applyTheme();
    });

    document.getElementById("print-cv-btn").addEventListener("click", function () {
      window.print();
    });
  });
})();
