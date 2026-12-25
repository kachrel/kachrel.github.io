(function () {
  "use strict";

  const EMAIL = "25210440034@m.fudan.edu.cn";
  const GITHUB_URL = "https://github.com/kachrel";
  const ARXIV_URL = "https://arxiv.org/abs/2610.20374";
  const LAB_URL = "https://www.yxliu.group/";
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
      themeToDark: "深色",
      themeToLight: "浅色",
      nav: [
        { label: "学术研究", href: "#research" },
        { label: "量化实践", href: "#quant" },
        { label: "项目与荣誉", href: "#projects" }
      ],
      tutorialsNavLabel: "研究教程",
      demoNavLabel: "交互演示",
      cvNavLabel: "简历 CV ↗",
      hero: {
        kicker: '复旦大学 高分子科学系 · <a href="' + LAB_URL + '" target="_blank" rel="noopener noreferrer">Polyorder 课题组（刘一新教授）↗</a>',
        name: "张曦月",
        altName: "Xiyue Zhang",
        tagline: "高分子图表示学习、物理先验加速与量化机器学习。",
        btnCv: "完整学术简历 ↗",
        btnEmail: "复制邮箱",
        emailCopied: "已复制邮箱：" + EMAIL,
        bibtexCopied: "已复制 BibTeX 引用"
      },
      bio: '复旦大学高分子凝聚态物理方向在读硕士（2025 年获复旦工学学士），师从 <a href="' + LAB_URL + '" target="_blank" rel="noopener noreferrer">刘一新教授</a>。我的研究结合图神经网络（GNN）、物理信息神经网络（PINN）与高性能数值计算，致力于加速复杂嵌段共聚物的统计场论预测（RPA / SCFT），并在量化多因子建模与 GPU 自定义算子优化方面开展实践。',
      education: {
        kicker: "教育背景",
        items: [
          { date: "2025 – 2028", title: "复旦大学 · 高分子凝聚态物理 · 理学硕士（GPA 3.55 / 硕士优秀奖学金 · Polyorder 课题组）" },
          { date: "2021 – 2025", title: "复旦大学 · 高分子材料与工程 · 工学学士（本科生二、三等奖学金）" }
        ]
      },
      research: {
        title: "学术研究",
        moreLabel: "arXiv:2610.20374 ↗",
        zoomNote: "点击放大",
        btnArxiv: "arXiv 原文 ↗",
        btnDemo: "在线交互演示 ↗",
        btnAbstract: "展开摘要",
        btnBibtex: "BibTeX",
        btnCopyBib: "复制 BibTeX",
        spotlight: {
          venue: "J. Chem. Inf. Model. · arXiv:2610.20374 · 2026",
          status: "第一作者 · Under Review",
          title: "Effective Graph Neural Representation of Chain Architectures of Block Copolymers Tested by Predicting RPA Instability Limits",
          authorsHtml: "<strong>Xiyue Zhang (张曦月)</strong>, Yutong Wu, Yi-Xin Liu",
          figures: [
            { tab: "图 1 · 拓扑图与 GINE 架构", src: "assets/fig_rpa_arch.png", alt: "多嵌段共聚物拓扑图表示与 GINE 编码器架构", cap: "图 1 · 链架构图表示与五层 GINE 编码器（arXiv:2610.20374）" },
            { tab: "图 4 · 6–10 嵌段外推对比", src: "assets/fig_rpa_ood.png", alt: "6-10 嵌段外推对比图", cap: "图 4 · 零样本外推至未见 6–10 嵌段拓扑的性能对比（arXiv:2610.20374）" }
          ],
          summary: "在 10 万种 2–5 嵌段共聚物拓扑图上训练五层 GINE 编码器以替代逐架构解析 RPA 推导：5 种子域内 MAPE 达 0.42% ± 0.09%（固定描述符 MLP 为 2.21%），零样本外推至未见 6–10 嵌段保持 R² = 0.80 ± 0.11（Transformer 为 -0.17），百样本迁移可将外推 MAPE 压缩至 3.77%。",
          abstract: "针对传统随机相近似（RPA）需逐架构解析推导、难以覆盖高维拓扑组合空间的问题，本文提出面向非环 AB 多嵌段共聚物链架构的通用图表示学习框架。我们在 10 万种 2–5 嵌段共聚物拓扑图数据集上训练五层 GINE 编码器，单模型 5 种子域内预测 MAPE 达 0.42% ± 0.09%（显著优于固定描述符 MLP 的 2.21% ± 0.10%）；在跨嵌段数外推测试中（未见 6–10 嵌段），冻结模型零样本保持 R² = 0.80 ± 0.11（Transformer 为 -0.17 ± 0.67），少量目标标签微调可将 MAPE 由 10.58% 压缩至 3.77%，并可迁移至失稳波数预测任务。"
        },
        thesis: {
          date: "2025.06",
          title: "基于物理信息神经网络（PINN-DFT）的嵌段共聚物平衡相结构尺寸预测",
          sub: "复旦大学本科毕业论文",
          desc: "以自由能泛函变分条件 δH[φ]/δφ = 0 构造物理损失并嵌入 Polyorder.jl SCFT 求解器，将迭代步数由无经验初值约 2,750 步降至约 1,650 步。"
        }
      },
      quant: {
        title: "量化研究实践",
        moreLabel: "完整量化简历见 CV ↗",
        zoomNote: "点击放大",
        disclaimer: "* 均基于严格样本外 / 锁定盲测回放协议（含涨跌停、T+1、成交量上限及双边交易费率），仅作方法论展示。",
        strategies: [
          {
            tab: "高维基金 · 首窗口多因子",
            venue: "高维基金量化研究实习 · 2020–2024 样本外执行回放",
            badge: "2026.08 – 2026.11",
            title: "10:00 首窗口 1,913 维多因子建模与下尾风险控制",
            figures: [
              { tab: "净值与回撤对比", src: "assets/fig_quant_gaowei_nav.png", alt: "高维基金 2020-2024 净值与回撤曲线", cap: "高维基金 · 2020–2024 扣费净值与回撤对比" },
              { tab: "59 路径夏普前沿", src: "assets/fig_quant_gaowei_frontier.png", alt: "59 条路径夏普前沿", cap: "高维基金 · 59 条策略路径的收益-回撤与夏普前沿" }
            ],
            summary: "10:00 决策时点 1,913 维特征经行业/市值中性化后 OOF 日频 IC 达 0.1123；全约束 Top-50 组合累计扣费净收益 +225.70%（Sharpe 0.998），10% 下尾分类 Transformer 将 Sharpe 提至 1.158、回撤收窄至 -25.32%。"
          },
          {
            tab: "量函科技 · 选股与 ETF 轮动",
            venue: "量函科技 · 量化研究实习",
            badge: "2026.11 – 至今",
            studies: [
              {
                "id": "csi800",
                "title": "中证 800 尾盘选股",
                "model": "M3 · Temporal GNN",
                "summary": "时序图神经网络（M3）融合五日量价特征和行业有向图，在中证 800 与中证 1000 成分股上联合训练，14:55 仅在中证 800 内排序。依据前一日的评分差和补涨信号调整新单预算。扣费年化收益 43.46%，最大回撤 9.51%，夏普比率 2.21。",
                "figures": [
                  {
                    "tab": "中证 800 · 架构",
                    "src": "assets/lianghan_csi_overview.png",
                    "alt": "M3 时序图神经网络：五日量价特征、行业有向图、联合反向择时与尾盘下单流程。",
                    "cap": "M3 时序图神经网络：五日量价特征、行业有向图、联合反向择时与尾盘下单流程。"
                  },
                  {
                    "tab": "中证 800 · 回测",
                    "src": "assets/lianghan_csi.png",
                    "alt": "中证 800 尾盘选股与中证 800 指数的净值、回撤、累计收益差及月度收益",
                    "cap": "中证 800 尾盘选股与中证 800 指数的净值、回撤、累计收益差及月度收益"
                  }
                ]
              },
              {
                "id": "etf",
                "title": "行业 ETF 五日轮动",
                "model": "GRU · BOCPD",
                "summary": "共享 GRU 对历史候选池中的 591 只 ETF 逐日评分，按残差相关性去重，分五组错峰轮动。贝叶斯在线变点检测（BOCPD）识别行业排名变化，在排名不稳定时暂停新买入股票 ETF。扣费年化收益 30.80%，最大回撤 10.53%，夏普比率 1.65。",
                "figures": [
                  {
                    "tab": "行业 ETF · 架构",
                    "src": "assets/lianghan_gru_overview.png",
                    "alt": "EH7 + BOCPD：GRU 评分、相关性去重、五组错峰轮动与新仓预算。",
                    "cap": "EH7 + BOCPD：GRU 评分、相关性去重、五组错峰轮动与新仓预算。"
                  },
                  {
                    "tab": "行业 ETF · 回测",
                    "src": "assets/lianghan_gru.png",
                    "alt": "行业 ETF 轮动与两组等权基准的净值、回撤、累计收益差及月度收益。等权基准未扣交易费用。",
                    "cap": "行业 ETF 轮动与两组等权基准的净值、回撤、累计收益差及月度收益。等权基准未扣交易费用。"
                  }
                ]
              }
            ],
            disclaimer: "历史模拟区间为 2025-01-02 至 2026-10-30，共 441 个交易日。该区间也用于规则比较，收益不代表实盘表现。",
          }
        ]
      },
      projects: {
        title: "代表项目与荣誉",
        moreLabel: "GitHub @kachrel ↗",
        items: [
          {
            tag: "GPU KERNELS",
            date: "2026",
            title: "壁仞飞翔杯 GPU 算子优化",
            desc: "3,000+ 人入选 29 人线下 SUPA 黑客松；独立优化复数 GEMM（17.50×，2/32）、C2C FFT（1.83×，8/32）与 MoE 分发（4.43×，9/32）。",
            link: { label: "官方报道 ↗", url: BIREN_HACKATHON_URL }
          },
          {
            tag: "OPEN SOURCE",
            date: "2026",
            title: "复旦校园数字孪生用电预测",
            desc: "覆盖四校区与江湾化学楼的自动化 PostgreSQL 训练与滚动预测管线（化学楼 R² 0.856、MAPE 4.53%）。",
            link: { label: "GitHub ↗", url: REPO_ELEC }
          },
          {
            tag: "QUANT MODELING",
            date: "2026.05",
            title: "高频符号因子挖掘与收益预测",
            desc: "华东杯数学建模竞赛，面向 3,417 万条高频数据搭建 AlphaTree 遗传搜索与分层集成，将 Extreme-Ret60 IC 提至 +0.0495。",
            link: null
          },
          {
            tag: "OPEN SOURCE · SWIFT",
            date: "2024–至今",
            title: "旦挞（DanXi）复旦校园客户端",
            desc: "参与复旦校园社区 Swift 客户端架构重构与性能瓶颈优化，降低 Bug 反馈率 15%。",
            link: { label: "DanXi-swift ↗", url: REPO_DANXI }
          }
        ],
        honorsKicker: "主要荣誉",
        honors: [
          { date: "2026.07–09", title: "壁仞飞翔杯·模型与算子三等奖 & 线下 SUPA 黑客松人气奖（上海 AI Lab × 壁仞科技）", url: BIREN_HACKATHON_URL, linkLabel: "官方报道 ↗", url2: BIREN_TRACK_URL, linkLabel2: "赛事官网 ↗" },
          { date: "2023.09", title: "全国大学生数学建模竞赛（CUMCM）· 上海赛区二等奖", url: "", linkLabel: "" }
        ]
      },
      footerLeft: "© 2026 张曦月 (Xiyue Zhang) · Fudan University"
    },

    en: {
      pageTitle: "Xiyue Zhang (张曦月) — Academic Homepage",
      themeToDark: "Dark",
      themeToLight: "Light",
      nav: [
        { label: "Research", href: "#research" },
        { label: "Quantitative ML", href: "#quant" },
        { label: "Projects & Honors", href: "#projects" }
      ],
      tutorialsNavLabel: "Tutorials",
      demoNavLabel: "Demos",
      cvNavLabel: "Full CV ↗",
      hero: {
        kicker: 'Fudan University · <a href="' + LAB_URL + '" target="_blank" rel="noopener noreferrer">Polyorder Lab (Prof. Yi-Xin Liu) ↗</a>',
        name: "Xiyue Zhang",
        altName: "张曦月",
        tagline: "Polymer graph representation learning, physics-informed acceleration, and quantitative ML.",
        btnCv: "Full Academic CV ↗",
        btnEmail: "Copy Email",
        emailCopied: "Email copied: " + EMAIL,
        bibtexCopied: "BibTeX copied to clipboard"
      },
      bio: 'I am an M.S. student in Polymer Condensed Matter Physics at Fudan University (B.Eng. 2025), advised by <a href="' + LAB_URL + '" target="_blank" rel="noopener noreferrer">Prof. Yi-Xin Liu</a>. My work combines graph neural networks (GNNs), physics-informed neural networks (PINNs), and high-performance computing to accelerate polymer statistical field theory (RPA / SCFT), alongside quantitative multi-factor modeling and GPU kernel optimization.',
      education: {
        kicker: "Education",
        items: [
          { date: "2025 – 2028", title: "Fudan University · M.S. in Polymer Condensed Matter Physics (GPA 3.55 · Graduate Excellence Scholarship · Polyorder Lab)" },
          { date: "2021 – 2025", title: "Fudan University · B.Eng. in Polymer Materials & Engineering (2nd & 3rd Prize Scholarships)" }
        ]
      },
      research: {
        title: "Academic Research",
        moreLabel: "arXiv:2610.20374 ↗",
        zoomNote: "Click to enlarge",
        btnArxiv: "arXiv Paper ↗",
        btnDemo: "Interactive Demo ↗",
        btnAbstract: "Abstract",
        btnBibtex: "BibTeX",
        btnCopyBib: "Copy BibTeX",
        spotlight: {
          venue: "J. Chem. Inf. Model. · arXiv:2610.20374 · 2026",
          status: "First Author · Under Review",
          title: "Effective Graph Neural Representation of Chain Architectures of Block Copolymers Tested by Predicting RPA Instability Limits",
          authorsHtml: "<strong>Xiyue Zhang</strong>, Yutong Wu, Yi-Xin Liu",
          figures: [
            { tab: "Fig. 1 · Architecture & GINE", src: "assets/fig_rpa_arch.png", alt: "Polymer topology graph representation and 5-layer GINE encoder", cap: "Fig. 1 · Polymer topology graph representation and 5-layer GINE encoder (arXiv:2610.20374)" },
            { tab: "Fig. 4 · 6–10 Block Extrapolation", src: "assets/fig_rpa_ood.png", alt: "Zero-shot 6-10 block extrapolation benchmark", cap: "Fig. 4 · Zero-shot extrapolation to unseen 6–10 block topologies (arXiv:2610.20374)" }
          ],
          summary: "Trained a 5-layer GINE encoder on 100k block copolymer graphs (2–5 blocks) to replace per-architecture analytical RPA derivations: achieves 0.42% ± 0.09% 5-seed MAPE (vs. 2.21% for MLPs), generalizes zero-shot to unseen 6–10 blocks with R² = 0.80 ± 0.11 (vs. -0.17 for Transformers), and reaches 3.77% MAPE with 100-shot adaptation.",
          abstract: "Predicting microphase separation across the combinatorially large topology space of multiblock copolymers traditionally requires case-by-case analytical Random Phase Approximation (RPA) derivations. We present a general graph representation for acyclic AB multiblock copolymer chain architectures and train a five-layer GINE encoder on 100,000 topologies (2–5 blocks). The unified model achieves 0.42% ± 0.09% five-seed MAPE (versus 2.21% ± 0.10% for fixed-descriptor MLPs), generalizes zero-shot to unseen 6–10 block topologies with R² = 0.80 ± 0.11 (vs. -0.17 ± 0.67 for Transformers), reduces OOD MAPE from 10.58% to 3.77% with 100 target labels, and transfers cleanly to instability wavenumber prediction."
        },
        thesis: {
          date: "2025.06",
          title: "Physics-Informed Neural Network (PINN-DFT) Prediction of Block Copolymer Domain Spacing",
          sub: "B.Eng. Thesis · Fudan University",
          desc: "Enforced variational equilibrium δH[φ]/δφ = 0 inside a free-energy surrogate embedded into Polyorder.jl SCFT, cutting iterations from ~2,750 (uninformed init) to ~1,650."
        }
      },
      quant: {
        title: "Quantitative Research",
        moreLabel: "Full Details in CV ↗",
        zoomNote: "Click to enlarge",
        disclaimer: "* All equity and drawdown curves follow strict anti-leakage OOF / locked blind-test protocols under realistic A-share execution and fee constraints.",
        strategies: [
          {
            tab: "Gaowei · Intraday Alpha",
            venue: "Gaowei Private Fund Internship · 2020–2024 OOF Replay",
            badge: "Aug – Nov 2026",
            title: "10:00 AM Multi-Factor Alpha (1,913 Features) & Lower-Tail Risk Control",
            figures: [
              { tab: "Net Wealth & Drawdown", src: "assets/fig_quant_gaowei_nav.png", alt: "Gaowei 2020-2024 net wealth and drawdown comparison", cap: "Gaowei Private Fund · 2020–2024 Execution-Constrained Net Wealth & Drawdown" },
              { tab: "59-Path Sharpe Frontier", src: "assets/fig_quant_gaowei_frontier.png", alt: "59-path net Sharpe frontier", cap: "Gaowei Private Fund · Risk-Return & Net Sharpe Frontier across 59 Paths" }
            ],
            summary: "Neutralized 1,913 intraday & daily features lifted 5-fold OOF IC to 0.1123; execution-constrained Top-50 replay reached +225.70% net return (Sharpe 0.998), while a 10% lower-tail Factor Transformer achieved Sharpe 1.158 and MaxDD -25.32%."
          },
          {
            tab: "Lianghan · Stocks & ETFs",
            venue: "Lianghan Technology · Quantitative Research Intern",
            badge: "Nov 2026 – Present",
            studies: [
              {
                "id": "csi800",
                "title": "CSI 800 stock selection",
                "model": "M3 · Temporal GNN",
                "summary": "I trained a temporal graph neural network (M3) on CSI 800 and CSI 1000 constituents using five days of price and volume data and directed industry links. At 14:55, the model ranked CSI 800 stocks. Prior-day score gaps and catch-up signals determined new order sizes. The backtest returned 43.46% annualized after costs, with a 9.51% maximum drawdown and a Sharpe ratio of 2.21.",
                "figures": [
                  {
                    "tab": "CSI 800 · Model",
                    "src": "assets/lianghan_csi_overview.png",
                    "alt": "M3 temporal GNN: five-day inputs, directed industry links, timing signals and closing orders.",
                    "cap": "M3 temporal GNN: five-day inputs, directed industry links, timing signals and closing orders."
                  },
                  {
                    "tab": "CSI 800 · Backtest",
                    "src": "assets/lianghan_csi.png",
                    "alt": "CSI 800 stock selection vs. CSI 800 Index: wealth, drawdown, cumulative return gap and monthly returns",
                    "cap": "CSI 800 stock selection vs. CSI 800 Index: wealth, drawdown, cumulative return gap and monthly returns"
                  }
                ]
              },
              {
                "id": "etf",
                "title": "Five-day ETF rotation",
                "model": "GRU · BOCPD",
                "summary": "A shared GRU scored eligible funds from a historical universe of 591 sector and thematic ETFs. I filtered funds by residual correlation and staggered rebalancing across five sleeves. Bayesian online change-point detection (BOCPD) paused new equity ETF purchases when sector rankings became unstable. The backtest returned 30.80% annualized after costs, with a 10.53% maximum drawdown and a Sharpe ratio of 1.65.",
                "figures": [
                  {
                    "tab": "ETF · Model",
                    "src": "assets/lianghan_gru_overview.png",
                    "alt": "EH7 + BOCPD: GRU scoring, correlation filtering, staggered rotation across five sleeves and entry budgets.",
                    "cap": "EH7 + BOCPD: GRU scoring, correlation filtering, staggered rotation across five sleeves and entry budgets."
                  },
                  {
                    "tab": "ETF · Backtest",
                    "src": "assets/lianghan_gru.png",
                    "alt": "ETF rotation vs. two equal-weight benchmarks: wealth, drawdown, cumulative return gaps and monthly returns. Benchmarks exclude trading costs.",
                    "cap": "ETF rotation vs. two equal-weight benchmarks: wealth, drawdown, cumulative return gaps and monthly returns. Benchmarks exclude trading costs."
                  }
                ]
              }
            ],
            disclaimer: "Historical simulation from 2 Jan 2025 to 30 Oct 2026 (441 trading days). This period also informed rule comparisons. Results do not represent live trading.",
          }
        ]
      },
      projects: {
        title: "Selected Projects & Honors",
        moreLabel: "GitHub @kachrel ↗",
        items: [
          {
            tag: "GPU KERNELS",
            date: "2026",
            title: "BIREN GPU Kernel Optimization",
            desc: "29/3,000+ on-site SUPA hackathon finalist; accelerated Complex GEMM (17.50×, 2/32), C2C FFT (1.83×, 8/32), and MoE Dispatch (4.43×, 9/32).",
            link: { label: "Official Report ↗", url: BIREN_HACKATHON_URL }
          },
          {
            tag: "OPEN SOURCE",
            date: "2026",
            title: "Campus Digital-Twin Forecasting",
            desc: "Automated PostgreSQL forecasting pipeline across four Fudan campuses and Chemistry Building (R² 0.856, MAPE 4.53%).",
            link: { label: "GitHub ↗", url: REPO_ELEC }
          },
          {
            tag: "QUANT MODELING",
            date: "May 2026",
            title: "Symbolic Alpha Mining & HF Forecasting",
            desc: "East China Cup; engineered 44 predictive alphas via AlphaTree genetic programming across 34.17M samples, lifting Extreme-Ret60 IC to +0.0495.",
            link: null
          },
          {
            tag: "OPEN SOURCE · SWIFT",
            date: "2024–Present",
            title: "DanXi Fudan Campus App",
            desc: "Contributed Swift refactoring and performance fixes to Fudan's open-source campus community app, cutting bug feedback by 15%.",
            link: { label: "DanXi-swift ↗", url: REPO_DANXI }
          }
        ],
        honorsKicker: "Selected Honors",
        honors: [
          { date: "2026.07–09", title: "BIREN GPU Challenge Third Prize & On-Site SUPA Hackathon Popularity Award (Shanghai AI Lab × BIREN)", url: BIREN_HACKATHON_URL, linkLabel: "Official Report ↗", url2: BIREN_TRACK_URL, linkLabel2: "Competition ↗" },
          { date: "2023.09", title: "CUMCM · Shanghai Second Prize (ARIMA Forecasting & Mixed-Integer Programming)", url: "", linkLabel: "" }
        ]
      },
      footerLeft: "© 2026 Xiyue Zhang (张曦月) · Fudan University"
    }
  };

  window.strategyCards = function (strat, lang, classic = false) {
    const base = classic ? "index.html?lang=" + lang : "";
    return '<div class="strategy-cards">' + strat.studies.map(item =>
      '<a class="strategy-card" href="' + base + '#graph/4/1/read/' + item.id + '">' +
      '<img src="' + item.figures[0].src + '" alt="">' +
      '<span><small>' + item.model + '</small><strong>' + item.title + '</strong></span><b aria-hidden="true">→</b></a>'
    ).join("") + '</div>';
  };

  if (document.documentElement.hasAttribute("data-graph")) {
    window.profileContent = CONTENT;
    return;
  }

  const state = {
    lang: "zh",
    theme: "light",
    stratIdx: 1,
    stratFigIdx: 0
  };

  let toastTimer = null;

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
    const t = CONTENT[state.lang];
    const el = document.getElementById("theme-toggle");
    if (el) el.textContent = state.theme === "dark" ? t.themeToLight : t.themeToDark;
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
      navigator.clipboard.writeText(text).then(function () { showToast(msg); }).catch(function () { fallbackCopy(text, msg); });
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
    try { document.execCommand("copy"); showToast(msg); } catch (e) { showToast(text); }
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

  function renderQuantShowcase() {
    const q = CONTENT[state.lang].quant;
    const wrap = document.getElementById("quant-showcase-wrap");
    if (!wrap) return;

    const strat = q.strategies[state.stratIdx] || q.strategies[0];
    const figs = strat.figures || [];
    const fIdx = Math.min(state.stratFigIdx, figs.length - 1);
    const activeFig = figs[fIdx];

    const stratTabsHtml = q.strategies.map(function (s, i) {
      return '<button type="button" class="strat-tab ' + (i === state.stratIdx ? "active" : "") + '" data-strat-idx="' + i + '">' + s.tab + "</button>";
    }).reverse().join("");

    const figTabsHtml = !figs.length ? "" : figs.length > 1
      ? figs.map(function (f, i) {
          return '<button type="button" class="fig-tab ' + (i === fIdx ? "active" : "") + '" data-sfig-idx="' + i + '">' + f.tab + "</button>";
        }).join("")
      : '<span class="fig-tab active" style="cursor:default;">' + activeFig.tab + "</span>";

    wrap.innerHTML =
      '<article class="quant-showcase" style="margin-bottom:0;">' +
        '<div class="strat-tabs">' + stratTabsHtml + "</div>" +
        '<div class="pub-meta-bar">' +
          '<span class="pub-venue-tag" style="color:var(--teal);">' + strat.venue + "</span>" +
          '<span class="pub-status-chip">' + strat.badge + "</span>" +
        "</div>" +
        (strat.studies ? window.strategyCards(strat, state.lang, true) :
        '<h3 class="pub-spotlight-title" style="font-size:18.5px; margin-bottom:12px;">' + strat.title + "</h3>" +
        '<div class="pub-fig-stage" id="quant-fig-stage" data-zoom-src="' + activeFig.src + '" data-zoom-cap="' + activeFig.cap + '">' +
          '<img id="quant-fig-img" src="' + activeFig.src + '" alt="' + activeFig.alt + '" loading="lazy" />' +
        "</div>" +
        '<div class="fig-bar">' +
          '<div class="fig-tabs">' + figTabsHtml + "</div>" +
          '<span class="fig-zoom-note">' + q.zoomNote + "</span>" +
        "</div>" +
        '<p class="pub-summary" style="margin-bottom:6px;">' + strat.summary + "</p>") +
        '<div class="quant-disclaimer">' + (strat.disclaimer || q.disclaimer) + "</div>" +
      "</article>";

    wrap.querySelectorAll("[data-strat-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.stratIdx = Number(btn.getAttribute("data-strat-idx"));
        state.stratFigIdx = 0;
        renderQuantShowcase();
      });
    });

    wrap.querySelectorAll("[data-sfig-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.stratFigIdx = Number(btn.getAttribute("data-sfig-idx"));
        renderQuantShowcase();
      });
    });

    const stage = document.getElementById("quant-fig-stage");
    if (stage) {
      stage.addEventListener("click", function () {
        openLightbox(this.getAttribute("data-zoom-src"), this.getAttribute("data-zoom-cap"));
      });
    }
  }

  function render() {
    const t = CONTENT[state.lang];
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = t.pageTitle;
    const graph = document.getElementById("graph-link");
    if (graph) {
      graph.href = "index.html?lang=" + state.lang;
      graph.textContent = state.lang === "zh" ? "图谱" : "Graph";
    }
    document.getElementById("lang-en").classList.toggle("active", state.lang === "en");
    document.getElementById("lang-zh").classList.toggle("active", state.lang === "zh");
    applyTheme();

    // Top Nav
    document.getElementById("nav-links").innerHTML = t.nav.map(function (n) {
      return '<a href="' + n.href + '">' + n.label + "</a>";
    }).join("") +
      '<a href="tutorials.html?lang=' + state.lang + '">' + t.tutorialsNavLabel + "</a>" +
      '<a href="demos.html?lang=' + state.lang + '">' + t.demoNavLabel + "</a>" +
      '<a href="cv.html?lang=' + state.lang + '">' + t.cvNavLabel + "</a>";

    // Hero
    document.getElementById("hero-kicker").innerHTML = t.hero.kicker;
    document.getElementById("hero-name").textContent = t.hero.name;
    document.getElementById("hero-alt-name").textContent = t.hero.altName;
    document.getElementById("hero-tagline").textContent = t.hero.tagline;
    document.getElementById("hero-actions").innerHTML =
      '<a class="btn-crimson" href="cv.html?lang=' + state.lang + '">' + t.hero.btnCv + "</a>" +
      '<a class="btn-ghost" href="' + ARXIV_URL + '" target="_blank" rel="noopener noreferrer">arXiv ↗</a>' +
      '<a class="btn-ghost" href="' + GITHUB_URL + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>' +
      '<button type="button" class="btn-ghost" id="copy-email-btn">' + t.hero.btnEmail + "</button>";

    document.getElementById("copy-email-btn").addEventListener("click", function () {
      copyText(EMAIL, t.hero.emailCopied);
    });

    // Brief Intro & Education (top of page)
    document.getElementById("intro-bio").innerHTML = t.bio;
    document.getElementById("edu-kicker").textContent = t.education.kicker;
    document.getElementById("edu-list").innerHTML = t.education.items.map(function (e) {
      return (
        '<div class="ledger-row" style="padding:10px 0;">' +
          '<div class="ledger-date">' + e.date + "</div>" +
          '<div class="ledger-title" style="font-size:14.2px; margin-bottom:0; font-weight:600;">' + e.title + "</div>" +
        "</div>"
      );
    }).join("");

    // 01 Research
    document.getElementById("pub-sec-title").textContent = t.research.title;
    document.getElementById("pub-sec-link").textContent = t.research.moreLabel;

    const sp = t.research.spotlight;
    const firstFig = sp.figures[0];
    document.getElementById("pub-spotlight-wrap").innerHTML =
      '<article class="pub-spotlight" style="margin-bottom:20px;">' +
        '<div class="pub-meta-bar">' +
          '<span class="pub-venue-tag">' + sp.venue + "</span>" +
          '<span class="pub-status-chip">' + sp.status + "</span>" +
        "</div>" +
        '<h3 class="pub-spotlight-title">' + sp.title + "</h3>" +
        '<div class="pub-authors-line">' + sp.authorsHtml + "</div>" +
        '<div class="pub-fig-stage" id="pub-fig-stage" data-zoom-src="' + firstFig.src + '" data-zoom-cap="' + firstFig.cap + '">' +
          '<img id="pub-fig-img" src="' + firstFig.src + '" alt="' + firstFig.alt + '" />' +
        "</div>" +
        '<div class="fig-bar">' +
          '<div class="fig-tabs">' +
            sp.figures.map(function (f, i) {
              return '<button type="button" class="fig-tab ' + (i === 0 ? "active" : "") + '" data-fig-idx="' + i + '">' + f.tab + "</button>";
            }).join("") +
          "</div>" +
          '<span class="fig-zoom-note">' + t.research.zoomNote + "</span>" +
        "</div>" +
        '<p class="pub-summary">' + sp.summary + "</p>" +
        '<div class="inline-actions">' +
          '<a class="text-action" href="' + ARXIV_URL + '" target="_blank" rel="noopener noreferrer">' + t.research.btnArxiv + "</a>" +
          '<a class="text-action" href="https://app.yxliu.group/BCP-GraphRPA/" style="color:var(--crimson); border-bottom-color:var(--crimson-bd);">' + t.research.btnDemo + "</a>" +
          '<button type="button" class="text-action" data-toggle="pub-abs">' + t.research.btnAbstract + "</button>" +
          '<button type="button" class="text-action" data-toggle="pub-bib">' + t.research.btnBibtex + "</button>" +
          '<button type="button" class="text-action" id="copy-bib-btn">' + t.research.btnCopyBib + "</button>" +
        "</div>" +
        '<div class="drawer-box" id="pub-abs">' + sp.abstract + "</div>" +
        '<div class="drawer-box" id="pub-bib"><pre class="bibtex-pre">' + BIBTEX_RPA + "</pre></div>" +
      "</article>";

    document.getElementById("pub-fig-stage").addEventListener("click", function () {
      openLightbox(this.getAttribute("data-zoom-src"), this.getAttribute("data-zoom-cap"));
    });

    document.querySelectorAll("[data-fig-idx]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const idx = Number(btn.getAttribute("data-fig-idx"));
        const f = sp.figures[idx];
        const img = document.getElementById("pub-fig-img");
        const stage = document.getElementById("pub-fig-stage");
        img.src = f.src;
        img.alt = f.alt;
        stage.setAttribute("data-zoom-src", f.src);
        stage.setAttribute("data-zoom-cap", f.cap);
        document.querySelectorAll("[data-fig-idx]").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
      });
    });

    document.querySelectorAll("[data-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const el = document.getElementById(btn.getAttribute("data-toggle"));
        if (el) el.classList.toggle("open");
      });
    });

    document.getElementById("copy-bib-btn").addEventListener("click", function () {
      copyText(BIBTEX_RPA, t.hero.bibtexCopied);
    });

    const th = t.research.thesis;
    document.getElementById("thesis-list").innerHTML =
      '<div class="ledger-row">' +
        '<div class="ledger-date">' + th.date + "</div>" +
        "<div>" +
          '<div class="ledger-title">' + th.title + "</div>" +
          '<div class="ledger-sub">' + th.sub + "</div>" +
          '<div class="ledger-desc">' + th.desc + "</div>" +
        "</div>" +
      "</div>";

    // 02 Quant Showcase
    document.getElementById("quant-sec-title").textContent = t.quant.title;
    const qLink = document.getElementById("quant-sec-link");
    qLink.textContent = t.quant.moreLabel;
    qLink.href = "cv.html?lang=" + state.lang;
    renderQuantShowcase();

    // 03 Projects + Education & Honors
    document.getElementById("proj-sec-title").textContent = t.projects.title;
    document.getElementById("proj-sec-link").textContent = t.projects.moreLabel;
    document.getElementById("proj-grid").innerHTML = t.projects.items.map(function (pr, idx) {
      const accentCls = idx === 0 ? "accent-crimson" : "";
      const linkHtml = pr.link
        ? '<a class="text-action" href="' + pr.link.url + '" target="_blank" rel="noopener noreferrer">' + pr.link.label + "</a>"
        : "";
      return (
        '<article class="proj-entry ' + accentCls + '">' +
          '<div class="proj-top"><span class="proj-tag">' + pr.tag + '</span><span class="proj-date">' + pr.date + "</span></div>" +
          '<h3 class="proj-title">' + pr.title + "</h3>" +
          '<p class="proj-desc">' + pr.desc + "</p>" +
          '<div class="proj-foot">' + linkHtml + "</div>" +
        "</article>"
      );
    }).join("");

    document.getElementById("honors-kicker").textContent = t.projects.honorsKicker;
    document.getElementById("honors-list").innerHTML = t.projects.honors.map(function (h) {
      const p1 = h.url ? '<a class="ext-pill" href="' + h.url + '" target="_blank" rel="noopener noreferrer">' + h.linkLabel + "</a>" : "";
      const p2 = h.url2 ? '<a class="ext-pill" href="' + h.url2 + '" target="_blank" rel="noopener noreferrer">' + h.linkLabel2 + "</a>" : "";
      return (
        '<div class="ledger-row" style="padding:11px 0;">' +
          '<div class="ledger-date">' + h.date + "</div>" +
          '<div class="ledger-title" style="font-size:14.2px; margin-bottom:0; font-weight:600;">' + h.title + p1 + p2 + "</div>" +
        "</div>"
      );
    }).join("");

    // Footer
    document.getElementById("site-footer").innerHTML =
      "<span>" + t.footerLeft + "</span>" +
      '<div class="footer-links">' +
        '<a href="' + LAB_URL + '" target="_blank" rel="noopener noreferrer">Polyorder Lab ↗</a>' +
        '<a href="' + ARXIV_URL + '" target="_blank" rel="noopener noreferrer">arXiv ↗</a>' +
        '<a href="' + GITHUB_URL + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>' +
        '<a href="cv.html?lang=' + state.lang + '">CV ↗</a>' +
        '<a href="mailto:' + EMAIL + '">Email ↗</a>' +
      "</div>";
  }

  function setupScrollSpy() {
    const sections = Array.from(document.querySelectorAll("section.sec-anchor"));
    window.addEventListener("scroll", function () {
      let current = sections[0] ? sections[0].id : "about";
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= 120) current = sections[i].id;
      }
      document.querySelectorAll("#nav-links a").forEach(function (a) {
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
