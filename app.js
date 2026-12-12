(function () {
  "use strict";

  const EMAIL = "25210440034@m.fudan.edu.cn";
  const GITHUB_URL = "https://github.com/kachrel";
  const ARXIV_URL = "https://arxiv.org/abs/2610.20374";
  const REPO_ELEC = "https://github.com/kachrel/Electricity_Consumption_Forecast";
  const REPO_DANXI = "https://github.com/DanXi-Dev/DanXi-swift";
  const BIREN_HACKATHON_URL = "https://www.birentech.com/news/wt7ai73vylhdotina0w9np0f/";
  const BIREN_TRACK_URL = "https://ai4scompetition.intern-ai.org.cn/detail/operator";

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
    zh: {
      pageTitle: "张曦月 Xiyue Zhang — 个人学术主页",
      brand: "Xiyue Zhang",
      topNav: [
        { label: "个人主页", href: "index.html", active: true },
        { label: "代表研究", href: "#publications", active: false },
        { label: "项目与实习", href: "#projects", active: false },
        { label: "完整学术简历", href: "cv.html", active: false }
      ],
      hero: {
        name: "张曦月",
        subname: "Xiyue Zhang",
        role: "复旦大学 · 高分子科学系 · 在读硕士",
        lab: "高分子凝聚态物理（2025–2028） / GPA 3.55 · 硕士优秀奖学金",
        headline: "面向多嵌段高分子与复杂系统的图表示学习与物理人工智能",
        bio: "张曦月，复旦大学高分子科学系高分子凝聚态物理方向在读硕士（2025 年获复旦工学学士）。主要研究方向为 AI for Science、图神经网络与统计场论计算加速，致力于构建拓扑感知的图表示学习框架与物理信息神经网络（PINN），用于高效预测复杂嵌段共聚物的相行为与微相分离；同时长期开展 GPU 自定义算子优化与量化机器学习研究。",
        ctaPrimary: "代表论文 ↓",
        ctaCv: "完整学术简历 ↗",
        ctaContact: "联系方式 ↗",
        ctaCopy: "复制邮箱",
        emailCopied: "已复制邮箱：" + EMAIL,
        bibtexCopied: "已复制 BibTeX 引用"
      },
      subnav: [
        { label: "个人简介", href: "#about" },
        { label: "代表研究", href: "#publications" },
        { label: "科研与实习", href: "#projects" },
        { label: "荣誉与奖项", href: "#honors" },
        { label: "学术历程", href: "#timeline" }
      ],
      publications: {
        title: "代表研究",
        moreLabel: "arXiv 预印本 ↗",
        zoomHint: "点击放大",
        btnAbstract: "展开摘要",
        btnBibtex: "BibTeX",
        btnCopyBib: "复制 BibTeX",
        btnArxiv: "arXiv 原文 ↗",
        featured: [
          {
            venue: "J. Chem. Inf. Model. (Under Review) · arXiv:2610.20374 · 2026",
            title: "多嵌段共聚物拓扑图的 RPA 失稳极限预测",
            figures: [
              {
                tab: "图 1 · 拓扑图与 GINE 架构",
                src: "assets/fig_rpa_arch.png",
                alt: "多嵌段共聚物拓扑图表示学习与 GINE 编码器架构示意图",
                cap: "图 1 · 多嵌段共聚物拓扑图表示与五层 GINE 编码器架构（arXiv:2610.20374）"
              },
              {
                tab: "图 4 · 6–10 嵌段零样本外推",
                src: "assets/fig_rpa_ood.png",
                alt: "GNN、MLP 与 Transformer 在未见 6–10 嵌段共聚物上的外推误差对比",
                cap: "图 4 · 从 2–5 嵌段零样本外推至未见 6–10 嵌段拓扑的性能对比（arXiv:2610.20374）"
              }
            ],
            desc: "面向非环 AB 多嵌段共聚物的指数级拓扑组合空间，构建 10 万种 2–5 嵌段共聚物图数据集与五层 GINE 编码器，以统一图表示替代传统逐架构解析 RPA 推导。单模型 5 种子域内预测 MAPE 达 0.42% ± 0.09%（固定描述符 MLP 为 2.21% ± 0.10%）；冻结参数零样本外推至未见 6–10 嵌段拓扑仍保持 R² = 0.80 ± 0.11（Transformer 为 -0.17 ± 0.67），100 条目标标签迁移可将外推 MAPE 由 10.58% 降至 3.77%。",
            paperEn: "Effective Graph Neural Representation of Chain Architectures of Block Copolymers Tested by Predicting RPA Instability Limits",
            authorsHtml: "<strong>Zhang X.</strong>, Wu Y., Liu Y.-X., arXiv:2610.20374 [cond-mat.soft, physics.comp-ph]",
            abstract: "针对传统随机相近似（RPA）需逐架构解析推导、难以覆盖高维拓扑组合空间的问题，本文提出面向非环 AB 多嵌段共聚物链架构的通用图表示学习框架。我们在 10 万种 2–5 嵌段共聚物拓扑图数据集上训练五层 GINE 编码器，单模型 5 种子域内预测 MAPE 达 0.42% ± 0.09%（显著优于固定描述符 MLP 的 2.21% ± 0.10%）；在跨嵌段数外推测试中（未见 6–10 嵌段），冻结模型零样本保持 R² = 0.80 ± 0.11（Transformer 为 -0.17 ± 0.67），少量目标标签微调可将 MAPE 由 10.58% 压缩至 3.77%，并可迁移至失稳波数预测任务。",
            hasArxiv: true,
            bibtex: BIBTEX_RPA
          }
        ],
        otherTitle: "其他学术与系统代表工作",
        others: [
          {
            venue: "复旦大学本科毕业论文 · 2025",
            title: "基于物理信息神经网络（PINN-DFT）的嵌段共聚物平衡相结构尺寸预测",
            url: "",
            meta: "张曦月 · 将自由能泛函变分平衡条件 δH[φ]/δφ = 0 写入损失函数预测 11 个展开系数，接入 Polyorder.jl SCFT 求解器，将迭代步数由无经验初值约 2,750 步降至约 1,650 步（相对 RPA 初值亦可减少 50–100 步）。"
          },
          {
            venue: "GPU 自定义算子优化 · 壁仞飞翔杯（上海 AI Lab × 壁仞科技）· 2026",
            title: "面向壁仞 GPU 的复数 GEMM、Radix-8 FFT、自适应 MoE 分发与 Spectral Convolution 算子",
            url: BIREN_HACKATHON_URL,
            meta: "从 3,000 余人中入选 29 人线下 SUPA 黑客松；独立实现 SUPA/C++ Spectral Convolution PyTorch Extension（13/13 数值用例通过，最大相对误差 8.93e-08）；活跃周期基准实测复数 GEMM 0.0092 ms（2/32，17.50×）、C2C FFT 0.00575 ms（8/32，1.83×）、MoE 分发 0.211 ms（9/32，4.43×）。"
          },
          {
            venue: "开源生产系统 · 复旦大学信息化办公室 · 2026",
            title: "复旦校园数字孪生用电预测自动化生产管线（Electricity_Consumption_Forecast）",
            url: REPO_ELEC,
            meta: "整合 PostgreSQL 历史用电、Open-Meteo 天气与校历（18/52 维特征），显式区分 original_only_R2 与填补点指标；江湾化学楼集成模型达 R² 0.856、MAPE 4.53%，定时重训并滚动写回 5 张生产业务表。"
          }
        ],
        footnote: "* 以上公开论文与代码指标均来自已验证的实验报告与预印本。"
      },
      projects: {
        title: "科研与实习项目",
        moreLabel: "查看完整经历与指标 ↗",
        groups: [
          {
            org: "量化机器学习研究实习",
            cols: "cols-2",
            items: [
              {
                date: "2026.08 — 2026.11",
                title: "高维基金 · 开盘首窗口多因子建模与下尾风控",
                desc: "围绕 10:00 决策时点构建 1,913 维特征并完成行业/市值中性化，2020–2024 五折 OOF 日频 IC 由 0.0950 提至 0.1123；全约束回放扣费净收益 225.70%（Sharpe 0.998），13 组因子 Transformer 下尾二分类将 Sharpe 提至 1.158、最大回撤收窄至 -25.32%。",
                link: null
              },
              {
                date: "2026.05 — 2026.08",
                title: "量函科技 · 中证 800 申万有向图指增与 ETF 轮动",
                desc: "设计申万 PIT 行业先验与成交额有向门控图网络结合 8 折严格因果滚动重训，盲测 5/5 全相位跑赢中证 800（年化 +13.88%、超额 +10.16%/年 vs. 无图 MLP +0.54%）；行业 ETF 轮动年化 +30.52% 并通过 36 组双参高原、20bp 滑点与 1,540 ETF 因果去重压测。",
                link: null
              }
            ]
          },
          {
            org: "校内科研、开源与建模工程",
            cols: "",
            items: [
              {
                date: "2026.03 — 2026.06",
                title: "复旦四校区与化学楼数字孪生用电预测",
                desc: "独立部署 PostgreSQL 数据清洗、多模型集成与未来 30 天滚动预测生产管线，化学楼 R² 0.856、MAPE 4.53%。",
                link: { label: "GitHub 源码 ↗", url: REPO_ELEC }
              },
              {
                date: "2026.05",
                title: "华东杯 · 3,417 万样本高频符号因子挖掘",
                desc: "构建支持 GPU 批量评估的 AlphaTree 遗传编程框架与 Normal/Extreme 分层集成，Extreme-Ret60 IC 由 -0.0061 升至 +0.0495。",
                link: null
              },
              {
                date: "2024.01 — 至今",
                title: "旦挞（DanXi）复旦校园社区开源维护",
                desc: "参与 Swift 客户端架构重构与性能瓶颈排查，降低 Bug 反馈率 15%，持续保障校园应用稳定迭代。",
                link: { label: "DanXi-swift ↗", url: REPO_DANXI }
              }
            ]
          }
        ]
      },
      honors: {
        title: "荣誉与奖项",
        items: [
          { year: "2026.09", title: "壁仞飞翔杯线下 SUPA 黑客松 · 人气奖（3,000+ 人中入选 29 人决赛）", org: "上海 AI Lab × 壁仞科技", url: BIREN_HACKATHON_URL, linkLabel: "官方报道 ↗" },
          { year: "2026.07", title: "壁仞飞翔杯·模型与算子挑战赛 · 三等奖", org: "上海 AI Lab × 壁仞科技", url: BIREN_TRACK_URL, linkLabel: "赛事官网 ↗" },
          { year: "2025", title: "复旦大学硕士优秀奖学金", org: "复旦大学", url: "", linkLabel: "" },
          { year: "2023.09", title: "全国大学生数学建模竞赛（CUMCM）· 上海赛区二等奖", org: "上海市工业与应用数学学会", url: "", linkLabel: "" },
          { year: "2022–2024", title: "复旦大学本科生二等、三等奖学金", org: "复旦大学", url: "", linkLabel: "" }
        ]
      },
      timeline: {
        title: "学术历程与动态",
        items: [
          {
            date: "2026.10",
            title: "第一作者预印本上线 arXiv 并投稿 J. Chem. Inf. Model.",
            url: ARXIV_URL,
            desc: "发布论文 arXiv:2610.20374，系统验证图表示学习在多嵌段共聚物 RPA 失稳极限预测、跨嵌段数零样本外推及波数迁移中的有效性。"
          },
          {
            date: "2026.09",
            title: "入选壁仞飞翔杯 29 人线下 SUPA 黑客松并获人气奖",
            url: BIREN_HACKATHON_URL,
            desc: "继 7 月获模型与算子赛道三等奖后，在壁仞上海总部 36 小时线下黑客松中独立完成复数 GEMM（2/32）、C2C FFT（8/32）与 MoE 分发（9/32）三项底层 GPU 算子调优。"
          },
          {
            date: "2026.05 — 2026.11",
            title: "量函科技 & 高维基金量化研究实习",
            desc: "将图表示学习、严格因果交叉验证与高性能计算范式迁移至股票与 ETF 市场，完成申万有向图指增、行业 ETF 轮动与日内 1,913 维多因子风控研究。"
          },
          {
            date: "2025.09",
            title: "进入复旦大学高分子凝聚态物理方向攻读理学硕士",
            desc: "在本科 PINN-DFT 毕业论文基础上进一步转向大规模图表示学习与统计场论计算加速研究，获硕士优秀奖学金。"
          }
        ]
      },
      bottomLinks: [
        { label: "完整学术简历 ↗", href: "cv.html", external: false },
        { label: "arXiv:2610.20374 ↗", href: ARXIV_URL, external: true },
        { label: "GitHub ↗", href: GITHUB_URL, external: true },
        { label: "用电预测开源项目 ↗", href: REPO_ELEC, external: true },
        { label: "Email ↗", href: "mailto:" + EMAIL, external: false }
      ],
      footerLeft: "© 2026 张曦月 (Xiyue Zhang) · 复旦大学高分子科学系",
      footerRight: "GitHub Pages · 更新于 2026.12"
    },

    en: {
      pageTitle: "Xiyue Zhang (张曦月) — Academic Homepage",
      brand: "Xiyue Zhang",
      topNav: [
        { label: "Profile", href: "index.html", active: true },
        { label: "Research", href: "#publications", active: false },
        { label: "Projects", href: "#projects", active: false },
        { label: "Full CV", href: "cv.html", active: false }
      ],
      hero: {
        name: "Xiyue Zhang",
        subname: "张曦月",
        role: "Fudan University · Department of Macromolecular Science · M.S. Student",
        lab: "Polymer Condensed Matter Physics (2025–2028) / GPA 3.55 · Graduate Excellence Scholarship",
        headline: "Graph Representation Learning & Physics-Informed AI for Complex Polymer Systems",
        bio: "I am an M.S. student in Polymer Condensed Matter Physics at Fudan University (B.Eng. 2025). My research focuses on AI for Science, topology-aware graph neural networks, and physics-informed machine learning to accelerate polymer phase-behavior and statistical field-theory computation (RPA / SCFT). Alongside soft matter physics, I work on low-level GPU kernel optimization and quantitative machine learning.",
        ctaPrimary: "Selected Work ↓",
        ctaCv: "Full Academic CV ↗",
        ctaContact: "Contact ↗",
        ctaCopy: "Copy Email",
        emailCopied: "Email copied: " + EMAIL,
        bibtexCopied: "BibTeX copied to clipboard"
      },
      subnav: [
        { label: "About", href: "#about" },
        { label: "Research", href: "#publications" },
        { label: "Experience", href: "#projects" },
        { label: "Honors", href: "#honors" },
        { label: "Timeline", href: "#timeline" }
      ],
      publications: {
        title: "Selected Research",
        moreLabel: "arXiv Preprint ↗",
        zoomHint: "Click to zoom",
        btnAbstract: "Abstract",
        btnBibtex: "BibTeX",
        btnCopyBib: "Copy BibTeX",
        btnArxiv: "arXiv Paper ↗",
        featured: [
          {
            venue: "J. Chem. Inf. Model. (Under Review) · arXiv:2610.20374 · 2026",
            title: "Graph Neural Representations of Block Copolymer Architectures",
            figures: [
              {
                tab: "Fig. 1 · Architecture & GINE",
                src: "assets/fig_rpa_arch.png",
                alt: "Architecture-to-graph representation and 5-layer GINE encoder for block copolymer RPA prediction",
                cap: "Fig. 1 · Polymer topology graph representation and 5-layer GINE encoder (arXiv:2610.20374)"
              },
              {
                tab: "Fig. 4 · 6–10 Block Extrapolation",
                src: "assets/fig_rpa_ood.png",
                alt: "Out-of-distribution extrapolation comparison of GNN, MLP, and Transformer on unseen 6-10 block copolymers",
                cap: "Fig. 4 · Zero-shot extrapolation from 2–5 blocks to unseen 6–10 block topologies (arXiv:2610.20374)"
              }
            ],
            desc: "Introduces a unified block-junction graph representation and 5-layer GINE encoder trained on 100k acyclic AB multiblock copolymer topologies (2–5 blocks), replacing per-architecture analytical RPA derivations. Achieves 0.42% ± 0.09% 5-seed MAPE (vs. 2.21% ± 0.10% for fixed-descriptor MLPs), retains zero-shot R² = 0.80 ± 0.11 on unseen 6–10 block topologies (vs. -0.17 ± 0.67 for Transformers), and lowers OOD MAPE from 10.58% to 3.77% with 100 target labels.",
            paperEn: "Effective Graph Neural Representation of Chain Architectures of Block Copolymers Tested by Predicting RPA Instability Limits",
            authorsHtml: "<strong>Zhang X.</strong>, Wu Y., Liu Y.-X., arXiv:2610.20374 [cond-mat.soft, physics.comp-ph]",
            abstract: "Predicting microphase separation across the combinatorially large topology space of multiblock copolymers traditionally requires case-by-case analytical Random Phase Approximation (RPA) derivations. We present a general graph representation for acyclic AB multiblock copolymer chain architectures and train a five-layer GINE encoder on 100,000 topologies (2–5 blocks). The unified model achieves 0.42% ± 0.09% five-seed MAPE (versus 2.21% ± 0.10% for fixed-descriptor MLPs), generalizes zero-shot to unseen 6–10 block topologies with R² = 0.80 ± 0.11 (vs. -0.17 ± 0.67 for Transformers), reduces OOD MAPE from 10.58% to 3.77% with 100 target labels, and transfers cleanly to instability wavenumber prediction.",
            hasArxiv: true,
            bibtex: BIBTEX_RPA
          }
        ],
        otherTitle: "Other Selected Academic & Systems Work",
        others: [
          {
            venue: "B.Eng. Thesis · Fudan University · 2025",
            title: "Physics-Informed Neural Network Prediction of Equilibrium Domain Spacing in Block Copolymers",
            url: "",
            meta: "Xiyue Zhang · Formulated a PINN-DFT surrogate enforcing variational equilibrium δH[φ]/δφ = 0 to predict 11 free-energy coefficients; integrated into Polyorder.jl SCFT, cutting iterations from ~2,750 (uninformed init) to ~1,650 and saving 50–100 iterations over RPA initialization."
          },
          {
            venue: "GPU Kernel Optimization · BIREN Challenge (Shanghai AI Lab × BIREN) · 2026",
            title: "Tensor-Core Complex GEMM, Radix-8 C2C FFT, Adaptive MoE Dispatch & Spectral Convolution",
            url: BIREN_HACKATHON_URL,
            meta: "Selected among 29 on-site SUPA finalists out of 3,000+ entrants; built a SUPA/C++ Spectral Convolution PyTorch Extension (13/13 tests passed, max rel. error 8.93e-08) and achieved active-cycle speedups of 17.50× on Complex GEMM (0.0092 ms, 2/32), 1.83× on C2C FFT (8/32), and 4.43× on MoE Dispatch (9/32)."
          },
          {
            venue: "Open-Source Production Pipeline · Fudan University OIT · 2026",
            title: "Campus Digital-Twin Electricity Forecasting Pipeline (Electricity_Consumption_Forecast)",
            url: REPO_ELEC,
            meta: "Automated PostgreSQL + weather + academic calendar forecasting pipeline (18/52 features) separating original-only vs. imputed R²; achieved R² 0.856 and MAPE 4.53% on Jiangwan Chemistry Building, upserting rolling 30-day forecasts into 5 production tables."
          }
        ],
        footnote: "* All reported metrics are drawn from verified preprints, thesis evaluations, and reproducible benchmarks."
      },
      projects: {
        title: "Research & Industry Experience",
        moreLabel: "Full CV & Detailed Metrics ↗",
        groups: [
          {
            org: "Quantitative ML Research Internships",
            cols: "cols-2",
            items: [
              {
                date: "2026.08 — 2026.11",
                title: "Gaowei Private Fund · Intraday Multi-Factor Alpha & Tail Control",
                desc: "Engineered a 1,913-feature 10:00 AM alpha pipeline with industry/log-size neutralization (5-fold OOF IC 0.0950 → 0.1123). Execution-constrained Top-50 replay reached 225.70% cum. net return (Sharpe 0.998); lower-tail Factor Transformer lifted Sharpe to 1.158 and narrowed MaxDD to -25.32%.",
                link: null
              },
              {
                date: "2026.05 — 2026.08",
                title: "Lianghan Technology · CSI 800 Directed GNN & Sector ETF Rotation",
                desc: "Built a point-in-time Shenwan industry-hierarchy directed gated GNN with 8-fold causal rolling retraining beating CSI 800 in 5/5 phases (+13.88% ann., +10.16% excess vs. +0.54% graph-free MLP); sector ETF rotation achieved +30.52% ann. across 36-param plateau & 1,540-ETF deduplication stress tests.",
                link: null
              }
            ]
          },
          {
            org: "University Systems, Open Source & Modeling",
            cols: "",
            items: [
              {
                date: "2026.03 — 2026.06",
                title: "Fudan Campus Digital-Twin Energy Forecasting",
                desc: "Deployed automated training and 30-day rolling forecasting across four Fudan campuses and Jiangwan Chemistry Building (R² 0.856, MAPE 4.53%).",
                link: { label: "GitHub Repo ↗", url: REPO_ELEC }
              },
              {
                date: "2026.05",
                title: "East China Cup · Symbolic Alpha Mining (34.17M Rows)",
                desc: "Built a GPU-batched AlphaTree genetic programming framework with Normal/Extreme regime stratification, lifting Extreme-Ret60 IC from -0.0061 to +0.0495.",
                link: null
              },
              {
                date: "2024.01 — Present",
                title: "DanXi Campus App Open-Source Maintenance",
                desc: "Refactored Swift modules and resolved performance bottlenecks for Fudan's open-source campus community app, cutting bug feedback by 15%.",
                link: { label: "DanXi-swift ↗", url: REPO_DANXI }
              }
            ]
          }
        ]
      },
      honors: {
        title: "Honors & Awards",
        items: [
          { year: "2026.09", title: "BIREN GPU Hackathon Popularity Award (29/3,000+ On-Site Finalist)", org: "Shanghai AI Lab × BIREN", url: BIREN_HACKATHON_URL, linkLabel: "Official Report ↗" },
          { year: "2026.07", title: "BIREN GPU Model & Operator Challenge — Third Prize", org: "Shanghai AI Lab × BIREN", url: BIREN_TRACK_URL, linkLabel: "Competition ↗" },
          { year: "2025", title: "Graduate Excellence Scholarship", org: "Fudan University", url: "", linkLabel: "" },
          { year: "2023.09", title: "CUMCM — Shanghai Second Prize", org: "CSIAM Shanghai", url: "", linkLabel: "" },
          { year: "2022–2024", title: "Undergraduate 2nd & 3rd Prize Scholarships", org: "Fudan University", url: "", linkLabel: "" }
        ]
      },
      timeline: {
        title: "Academic Timeline",
        items: [
          {
            date: "2026.10",
            title: "First-Author Preprint Posted on arXiv & Submitted to J. Chem. Inf. Model.",
            url: ARXIV_URL,
            desc: "Released arXiv:2610.20374 demonstrating unified graph neural representations for block copolymer RPA instability prediction, zero-shot block-count extrapolation, and wavenumber transfer."
          },
          {
            date: "2026.09",
            title: "Selected for 29-Finalist BIREN On-Site SUPA Hackathon & Won Popularity Award",
            url: BIREN_HACKATHON_URL,
            desc: "Following the Third Prize in July, independently optimized Complex GEMM (2/32), C2C FFT (8/32), and MoE Dispatch (9/32) kernels during the 36-hour on-site hackathon at BIREN Shanghai HQ."
          },
          {
            date: "2026.05 — 2026.11",
            title: "Quantitative Research Internships at Lianghan Technology & Gaowei Private Fund",
            desc: "Applied graph learning, strict causal validation, and numerical rigor to CSI 800 industry lead-lag GNNs, ETF rotation, and 1,913-feature intraday multi-factor modeling."
          },
          {
            date: "2025.09",
            title: "Started M.S. in Polymer Condensed Matter Physics at Fudan University",
            desc: "Expanded from B.Eng. PINN-DFT thesis work into large-scale graph representation learning for polymer statistical field theory; awarded the Graduate Excellence Scholarship."
          }
        ]
      },
      bottomLinks: [
        { label: "Full Academic CV ↗", href: "cv.html", external: false },
        { label: "arXiv:2610.20374 ↗", href: ARXIV_URL, external: true },
        { label: "GitHub ↗", href: GITHUB_URL, external: true },
        { label: "Forecasting Repo ↗", href: REPO_ELEC, external: true },
        { label: "Email ↗", href: "mailto:" + EMAIL, external: false }
      ],
      footerLeft: "© 2026 Xiyue Zhang (张曦月) · Department of Macromolecular Science, Fudan University",
      footerRight: "Hosted on GitHub Pages · Updated Dec 2026"
    }
  };

  const state = {
    lang: "zh",
    theme: "light"
  };

  let toastTimer = null;

  function initPrefs() {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get("lang");
    const savedLang = localStorage.getItem("hp_lang");
    if (qLang === "en" || qLang === "zh") {
      state.lang = qLang;
    } else if (savedLang === "en" || savedLang === "zh") {
      state.lang = savedLang;
    } else {
      const navLang = (navigator.language || "en").toLowerCase();
      state.lang = navLang.startsWith("zh") ? "zh" : "en";
    }

    const savedTheme = localStorage.getItem("hp_theme");
    if (savedTheme === "dark" || savedTheme === "light") {
      state.theme = savedTheme;
    }
    applyTheme();
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.textContent = state.theme === "dark" ? "☀" : "☾";
      btn.title = state.theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode";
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

  function copyText(text, msg) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(msg);
      }).catch(function () {
        fallbackCopy(text, msg);
      });
    } else {
      fallbackCopy(text, msg);
    }
  }

  function fallbackCopy(text, msg) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast(msg);
    } catch (e) {
      showToast(text);
    }
    document.body.removeChild(ta);
  }

  function openLightbox(src, cap) {
    const lb = document.getElementById("lightbox");
    document.getElementById("lightbox-img").src = src;
    document.getElementById("lightbox-img").alt = cap;
    document.getElementById("lightbox-cap").textContent = cap;
    lb.classList.add("open");
  }

  function closeLightbox() {
    document.getElementById("lightbox").classList.remove("open");
  }

  function render() {
    const t = CONTENT[state.lang];
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = t.pageTitle;

    document.getElementById("lang-en").classList.toggle("active", state.lang === "en");
    document.getElementById("lang-zh").classList.toggle("active", state.lang === "zh");

    // Top Nav
    document.getElementById("top-nav").innerHTML = t.topNav.map(function (n) {
      const href = n.href === "cv.html" ? "cv.html?lang=" + state.lang : n.href;
      return '<a href="' + href + '" class="' + (n.active ? "active" : "") + '">' + n.label + "</a>";
    }).join("");

    // Hero
    document.getElementById("hero-name").textContent = t.hero.name;
    document.getElementById("hero-subname").textContent = t.hero.subname;
    document.getElementById("hero-role").textContent = t.hero.role;
    document.getElementById("hero-lab").textContent = t.hero.lab;
    document.getElementById("hero-headline").textContent = t.hero.headline;
    document.getElementById("hero-bio").textContent = t.hero.bio;

    document.getElementById("hero-actions").innerHTML =
      '<a class="btn-primary-soft" href="#publications">' + t.hero.ctaPrimary + "</a>" +
      '<a class="hero-link" href="cv.html?lang=' + state.lang + '">' + t.hero.ctaCv + "</a>" +
      '<a class="hero-link" href="mailto:' + EMAIL + '">' + t.hero.ctaContact + "</a>" +
      '<button type="button" class="hero-link" id="copy-email-btn">' + t.hero.ctaCopy + "</button>";

    document.getElementById("copy-email-btn").addEventListener("click", function () {
      copyText(EMAIL, t.hero.emailCopied);
    });

    // Subnav
    document.getElementById("subnav-strip").innerHTML = t.subnav.map(function (s, idx) {
      return '<a href="' + s.href + '" class="' + (idx === 0 ? "active" : "") + '">' + s.label + "</a>";
    }).join("");

    // Publications
    document.getElementById("pub-sec-title").textContent = t.publications.title;
    document.getElementById("pub-sec-more").textContent = t.publications.moreLabel;

    const repGrid = document.getElementById("rep-grid");
    const isSingle = t.publications.featured.length === 1;
    repGrid.classList.toggle("single", isSingle);

    repGrid.innerHTML = t.publications.featured.map(function (item, idx) {
      const figs = item.figures || [{ tab: "", src: item.img, alt: item.imgAlt, cap: item.title }];
      const firstFig = figs[0];
      const figTabsHtml = figs.length > 1
        ? '<div class="rep-fig-tabs">' + figs.map(function (f, fi) {
            return (
              '<button type="button" class="rep-fig-tab ' + (fi === 0 ? "active" : "") + '" ' +
                'data-fig-card="' + idx + '" data-fig-idx="' + fi + '">' + f.tab + "</button>"
            );
          }).join("") + "</div>"
        : "";
      const bibBtns = item.bibtex
        ? '<button type="button" class="inline-btn" data-toggle="bib-' + idx + '">' + t.publications.btnBibtex + "</button>" +
          '<button type="button" class="inline-btn" data-copy-bib="' + idx + '">' + t.publications.btnCopyBib + "</button>"
        : "";
      const bibDrawer = item.bibtex
        ? '<div class="drawer-box" id="bib-' + idx + '"><pre class="bibtex-pre">' + item.bibtex + "</pre></div>"
        : "";

      const mediaCol =
        '<div class="rep-media-col">' +
          '<div class="rep-fig-wrap" id="fig-wrap-' + idx + '" data-zoom-src="' + firstFig.src + '" data-zoom-cap="' + firstFig.cap + '" style="margin-bottom:0;">' +
            '<img id="fig-img-' + idx + '" src="' + firstFig.src + '" alt="' + firstFig.alt + '" loading="lazy" />' +
            '<span class="rep-fig-hint">' + t.publications.zoomHint + "</span>" +
          "</div>" +
          figTabsHtml +
        "</div>";

      const bodyCol =
        '<div class="rep-body-col">' +
          '<div class="rep-venue">' + item.venue + "</div>" +
          '<h3 class="rep-title">' + item.title + "</h3>" +
          '<p class="rep-desc">' + item.desc + "</p>" +
          '<div class="rep-citation">' +
            '<div class="rep-paper-en">' + item.paperEn + "</div>" +
            '<div class="rep-authors">' + item.authorsHtml + "</div>" +
            '<div class="inline-actions">' +
              '<a class="inline-btn" href="' + ARXIV_URL + '" target="_blank" rel="noopener noreferrer">' + t.publications.btnArxiv + "</a>" +
              '<button type="button" class="inline-btn" data-toggle="abs-' + idx + '">' + t.publications.btnAbstract + "</button>" +
              bibBtns +
            "</div>" +
            '<div class="drawer-box" id="abs-' + idx + '">' + item.abstract + "</div>" +
            bibDrawer +
          "</div>" +
        "</div>";

      return '<article class="rep-card ' + (isSingle ? "featured-wide" : "") + '">' + mediaCol + bodyCol + "</article>";
    }).join("");

    document.querySelectorAll("[data-fig-card]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const cardIdx = Number(btn.getAttribute("data-fig-card"));
        const figIdx = Number(btn.getAttribute("data-fig-idx"));
        const fig = t.publications.featured[cardIdx].figures[figIdx];
        const imgEl = document.getElementById("fig-img-" + cardIdx);
        const wrapEl = document.getElementById("fig-wrap-" + cardIdx);
        if (imgEl && wrapEl && fig) {
          imgEl.src = fig.src;
          imgEl.alt = fig.alt;
          wrapEl.setAttribute("data-zoom-src", fig.src);
          wrapEl.setAttribute("data-zoom-cap", fig.cap);
        }
        document.querySelectorAll('[data-fig-card="' + cardIdx + '"]').forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
      });
    });

    document.querySelectorAll("[data-zoom-src]").forEach(function (box) {
      box.addEventListener("click", function () {
        openLightbox(box.getAttribute("data-zoom-src"), box.getAttribute("data-zoom-cap"));
      });
    });

    document.querySelectorAll("[data-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = document.getElementById(btn.getAttribute("data-toggle"));
        if (target) target.classList.toggle("open");
      });
    });

    document.querySelectorAll("[data-copy-bib]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const idx = Number(btn.getAttribute("data-copy-bib"));
        const bib = t.publications.featured[idx].bibtex;
        if (bib) copyText(bib, t.hero.bibtexCopied);
      });
    });

    document.getElementById("other-works-title").textContent = t.publications.otherTitle;
    document.getElementById("other-works-list").innerHTML = t.publications.others.map(function (o) {
      const titleHtml = o.url
        ? '<a href="' + o.url + '" target="_blank" rel="noopener noreferrer">' + o.title + " ↗</a>"
        : o.title;
      return (
        '<div class="minimal-pub-item">' +
          '<div class="mp-venue">' + o.venue + "</div>" +
          '<div class="mp-title">' + titleHtml + "</div>" +
          '<div class="mp-meta">' + o.meta + "</div>" +
        "</div>"
      );
    }).join("");
    document.getElementById("pub-footnote").textContent = t.publications.footnote;

    // Projects & Internships
    document.getElementById("proj-sec-title").textContent = t.projects.title;
    const projMore = document.getElementById("proj-sec-more");
    projMore.textContent = t.projects.moreLabel;
    projMore.href = "cv.html?lang=" + state.lang;

    document.getElementById("org-projects").innerHTML = t.projects.groups.map(function (g) {
      return (
        '<div class="org-block">' +
          '<h3 class="org-name">' + g.org + "</h3>" +
          '<div class="proj-row-grid ' + g.cols + '">' +
            g.items.map(function (it) {
              const linkHtml = it.link
                ? '<a class="proj-cell-link" href="' + it.link.url + '" target="_blank" rel="noopener noreferrer">' + it.link.label + "</a>"
                : "";
              return (
                '<article class="proj-cell">' +
                  '<div class="proj-date">' + it.date + "</div>" +
                  '<div class="proj-cell-title">' + it.title + "</div>" +
                  '<p class="proj-cell-desc">' + it.desc + "</p>" +
                  linkHtml +
                "</article>"
              );
            }).join("") +
          "</div>" +
        "</div>"
      );
    }).join("");

    // Honors
    document.getElementById("honors-sec-title").textContent = t.honors.title;
    document.getElementById("honors-list").innerHTML = t.honors.items.map(function (h) {
      const titleHtml = h.url
        ? '<a href="' + h.url + '" target="_blank" rel="noopener noreferrer">' + h.title + '<span class="ext-tag">' + (h.linkLabel || "↗") + "</span></a>"
        : h.title;
      return (
        '<div class="honor-row">' +
          '<div class="honor-year">' + h.year + "</div>" +
          '<div class="honor-title">' + titleHtml + "</div>" +
          '<div class="honor-org">' + h.org + "</div>" +
        "</div>"
      );
    }).join("");

    // Timeline
    document.getElementById("tl-sec-title").textContent = t.timeline.title;
    document.getElementById("tl-list").innerHTML = t.timeline.items.map(function (item) {
      const titleHtml = item.url
        ? '<a href="' + item.url + '" target="_blank" rel="noopener noreferrer">' + item.title + ' <span style="color:var(--venue);">↗</span></a>'
        : item.title;
      return (
        '<div class="tl-item">' +
          '<div class="tl-date">' + item.date + "</div>" +
          '<div class="tl-card">' +
            '<div class="tl-title">' + titleHtml + "</div>" +
            '<p class="tl-desc">' + item.desc + "</p>" +
          "</div>" +
        "</div>"
      );
    }).join("");

    // Bottom Links & Footer
    document.getElementById("bottom-links").innerHTML = t.bottomLinks.map(function (l) {
      const href = l.href === "cv.html" ? "cv.html?lang=" + state.lang : l.href;
      const attrs = l.external ? ' target="_blank" rel="noopener noreferrer"' : "";
      return '<a href="' + href + '"' + attrs + ">" + l.label + "</a>";
    }).join("");

    document.getElementById("site-footer").innerHTML =
      "<span>" + t.footerLeft + "</span>" +
      '<span class="mono">' + t.footerRight + "</span>";
  }

  function setupScrollSpy() {
    const sections = Array.from(document.querySelectorAll("section.sec-anchor"));
    window.addEventListener("scroll", function () {
      let current = sections[0] ? sections[0].id : "about";
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= 130) {
          current = sections[i].id;
        }
      }
      document.querySelectorAll("#subnav-strip a").forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + current);
      });
    }, { passive: true });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initPrefs();
    render();
    setupScrollSpy();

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

    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox").addEventListener("click", function (e) {
      if (e.target.id === "lightbox") closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLightbox();
    });
  });
})();
