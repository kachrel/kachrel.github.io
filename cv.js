(function () {
  "use strict";

  const EMAIL = "25210440034@m.fudan.edu.cn";
  const GITHUB = "https://github.com/kachrel";
  const HOMEPAGE = "https://kachrel.github.io/";
  const ARXIV = "https://arxiv.org/abs/2610.20374";
  const LAB = "https://www.yxliu.group/";
  const REPO_ELEC = "https://github.com/kachrel/Electricity_Consumption_Forecast";
  const BIREN_HACKATHON = "https://www.birentech.com/news/wt7ai73vylhdotina0w9np0f/";
  const BIREN_TRACK = "https://ai4scompetition.intern-ai.org.cn/detail/operator";

  const CV = {
    en: {
      pageTitle: "Curriculum Vitae — Xiyue Zhang",
      backLabel: "← Back to Homepage",
      themeToDark: "Dark",
      themeToLight: "Light",
      printBtn: "Print / Save PDF",
      name: "Xiyue Zhang",
      contactHtml:
        'Shanghai, China | <a href="mailto:' + EMAIL + '">' + EMAIL + '</a> | ' +
        '<a href="' + HOMEPAGE + '" target="_blank" rel="noopener noreferrer">kachrel.github.io</a> | ' +
        '<a href="' + GITHUB + '" target="_blank" rel="noopener noreferrer">GitHub</a> | ' +
        '<a href="' + ARXIV + '" target="_blank" rel="noopener noreferrer">arXiv:2610.20374</a> | ' +
        '<a href="' + LAB + '" target="_blank" rel="noopener noreferrer">Polyorder Lab</a>',
      headings: {
        edu: "Education",
        skills: "Technical Skills",
        work: "Work Experience",
        research: "Selected Research & Engineering Experience",
        pubs: "Publications & Thesis",
        honors: "Honors & Competitions"
      },
      education: [
        {
          inst: "Fudan University, Shanghai, China",
          date: "Sep 2025 – Jun 2028 (Expected)",
          deg: "M.S., Polymer Condensed Matter Physics (Department of Macromolecular Science)",
          lines: [
            "GPA: 3.55 / 4.00 | Graduate Excellence Scholarship",
            "Research area: AI for Science, graph neural networks (GNN), physics-informed neural networks (PINN), statistical field theory (RPA / SCFT)",
            'Advisor: Prof. Yi-Xin Liu (<a href="' + LAB + '" target="_blank" rel="noopener noreferrer">Polyorder Lab</a>)'
          ]
        },
        {
          inst: "Fudan University, Shanghai, China",
          date: "Sep 2021 – Jun 2025",
          deg: "B.Eng., Polymer Materials & Engineering",
          lines: [
            "2nd & 3rd Prize Undergraduate Scholarships | CUMCM Shanghai Second Prize | Coursework: Quantitative Finance Practice"
          ]
        }
      ],
      skills: [
        ["Methods:", "Multi-factor alpha modeling (IC/Rank IC, industry/size neutralization, walk-forward validation), graph neural networks (GINE/GAT), physics-informed ML (PINN), statistical field theory (RPA/SCFT), genetic programming"],
        ["Machine learning:", "PyTorch, PyTorch Geometric, LightGBM, XGBoost, CatBoost, Transformer, GRU, Ridge stacking, scikit-learn"],
        ["Programming:", "Python (proficient), C++, SQL, DolphinDB, Julia, Swift, Git, Linux"],
        ["Tools & Systems:", "SUPA GPU kernel programming (WGMMA/TMA pipelining, active-cycle profiling), Qlib, VeighNa, PostgreSQL, Polyorder.jl"],
        ["Languages:", "Mandarin Chinese (native), English (CET-6: 566, academic writing & technical interviews)"]
      ],
      work: [
        {
          org: "Gaowei Private Fund",
          role: "Quantitative Research Intern, Shanghai",
          date: "2026.08 – 2026.11",
          bullets: [
            "Built a <strong>10:00 AM first-window multi-factor alpha pipeline</strong> across <strong>1,913 features</strong> (91 intraday stats, 1,051 formula alphas, 771 lagged daily) with industry/log-size neutralization; lifted 2020–2024 5-fold expanding OOF daily Pearson IC from <strong>0.0950 to 0.1123</strong> (Rank IC 0.0596 to 0.0685, +18%);",
            "Constructed an <strong>execution-constrained Top-50 portfolio</strong> integrating a 15-feature next-window tradability predictor and EWMA rank smoothing (5-day half-life) under limit-up/down, T+1, 5% volume participation, commissions, stamp duty, and dynamic half-spread; achieved <strong>225.70% cumulative net return</strong> (26.60% ann., Sharpe 0.998, 4.40% daily turnover, ~+230pct over CSI 300);",
            "Benchmarked LightGBM against a <strong>13-group Factor Transformer with 10% lower-tail classification</strong>, reducing tail holding weight from 5.78%–9.64% to 1.18%–1.35% and achieving <strong>Sharpe 1.158</strong> with MaxDD narrowed to <strong>-25.32%</strong>;",
            "Conducted <strong>GP+EI Bayesian HPO</strong> (100 LightGBM / 60 Transformer trials, OOF IC 0.1174 / 0.0879) and diagnosed signal-to-portfolio decay, validating <strong>LambdaRank</strong> to lift 2021–2024 baseline Sharpe from 0.848 to 1.076."
          ]
        },
        {
          org: "Lianghan Technology",
          role: "Quantitative Research Intern, Shanghai",
          date: "2026.05 – 2026.08",
          bullets: [
            "Evaluated <strong>6 signals × 5 risk layers (90 configs)</strong> across broad-index and 64 pure sector ETF universes; selected a <strong>16-feature causal GRU with IC-MSE loss</strong>, Top-5/8 rank buffer, 10% drawdown/MA20 brake, and 5-phase parallel execution achieving <strong>+30.52% ann.</strong> during 2025.01–2026.10 locked blind test (<strong>+19.91% Alpha, IR +2.08, Sharpe +1.27</strong>, MaxDD 18.96%, beating benchmark in 15/22 months);",
            "Stress-tested strategy robustness via <strong>36-parameter plateau</strong> (+25.1%–+32.8% ann.), <strong>20bp one-way slippage</strong> (+12.50% ann.), <strong>Top-20 trade exclusion</strong> (+15.78% ann.), and permanent Top-5 ETF removal (+12.56% ann.), ruling out outlier-trade dependence;",
            "Extended the framework to a <strong>1,540-ETF survivor-free full-market universe</strong> with causal index-tracking deduplication (463-ETF dedup pool + Top-10/20 rank buffer), cutting MaxDD to <strong>11.44%</strong> with <strong>+25.46% ann.</strong> and <strong>Calmar 2.23</strong>."
          ]
        }
      ],
      researchGroups: [
        {
          org: "Fudan University",
          role: "Graduate Researcher (Polyorder Lab), Shanghai",
          projects: [
            {
              title: "Graph representation learning for block copolymer RPA instability (arXiv:2610.20374)",
              date: "2025.09 – 2026.10",
              bullets: [
                "Constructed a <strong>100,000-topology block copolymer graph dataset</strong> (2–5 blocks) and a <strong>5-layer GINE encoder with virtual nodes</strong> replacing per-architecture analytical Random Phase Approximation (RPA) derivations;",
                "Achieved <strong>0.42% ± 0.09% 5-seed in-domain MAPE</strong>, outperforming fixed-descriptor MLP baselines (2.21% ± 0.10%) by over 5×;",
                "Demonstrated <strong>zero-shot OOD extrapolation</strong> to unseen 6–10 block topologies (<strong>R² = 0.80 ± 0.11</strong> vs. Transformer -0.17 ± 0.67) and <strong>100-shot transfer</strong> cutting extrapolation MAPE from 10.58% to 3.77%."
              ]
            },
            {
              title: "Physics-informed neural network (PINN-DFT) acceleration of block copolymer SCFT",
              date: "2024.10 – 2025.06",
              bullets: [
                "Formulated a <strong>PINN-DFT free-energy surrogate</strong> predicting 11 density-functional expansion coefficients constrained by equilibrium variational residuals (<strong>δH[φ]/δφ = 0</strong>), eliminating high-χN black-box extrapolation bias;",
                "Embedded predicted initial domain spacings into <strong>Polyorder.jl SCFT</strong>, reducing iterations from ~2,750 (uninformed init) to ~1,650 and saving 50–100 iterations over RPA initialization while preventing multi-period defects."
              ]
            }
          ]
        },
        {
          org: "High-Performance Systems & Production ML",
          role: "Independent Developer & Research Assistant",
          projects: [
            {
              title: 'BIREN GPU Kernel Optimization & On-Site SUPA Hackathon (<a href="' + BIREN_HACKATHON + '" target="_blank" rel="noopener noreferrer">Official Report ↗</a> · <a href="' + BIREN_TRACK + '" target="_blank" rel="noopener noreferrer">Competition ↗</a>)',
              date: "2026.07 – 2026.09",
              bullets: [
                "Selected among <strong>29 on-site SUPA finalists out of 3,000+ entrants</strong> (Shanghai AI Lab × BIREN); implemented a custom <strong>SUPA/C++ Spectral Convolution PyTorch Extension</strong> passing 13/13 reference tests (max rel. error 8.93e-08);",
                "Independently optimized three GPU kernels under active-cycle benchmarks: <strong>Complex GEMM 17.50×</strong> (0.0092 ms, 2/32 via WGMMA/TMA double buffering), <strong>C2C FFT 1.83×</strong> (0.00575 ms, 8/32 via radix-8), and <strong>MoE Dispatch 4.43×</strong> (0.211 ms, 9/32 via 3-path adaptive warp routing)."
              ]
            },
            {
              title: 'Campus Digital-Twin Electricity Forecasting Pipeline — Fudan University OIT (<a href="' + REPO_ELEC + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>)',
              date: "2026.03 – 2026.06",
              bullets: [
                "Deployed an <strong>automated PostgreSQL + weather + academic calendar forecasting pipeline</strong> (18/52 features) across four Fudan campuses and Jiangwan Chemistry Building (<strong>R² 0.856, MAPE 4.53%</strong>), writing rolling 30-day forecasts to 5 production tables with automated acceptance verification."
              ]
            },
            {
              title: "Symbolic Alpha Mining & 5/60-Min High-Frequency Return Forecasting (East China Cup)",
              date: "2026.05",
              bullets: [
                "Engineered <strong>44 predictive alphas</strong> via GPU-batched <strong>AlphaTree genetic programming</strong> across 34.17M high-frequency samples (30 datasets) with Normal/Extreme regime stratification and Ridge stacking, lifting <strong>Extreme-Ret60 IC from -0.0061 to +0.0495</strong>."
              ]
            }
          ]
        }
      ],
      publications: [
        '<span class="cv-pub-me">Xiyue Zhang</span>, Yutong Wu, Yi-Xin Liu. “Effective Graph Neural Representation of Chain Architectures of Block Copolymers Tested by Predicting RPA Instability Limits.” <em>Journal of Chemical Information and Modeling</em> (Under Review, 2026). <a href="' + ARXIV + '" target="_blank" rel="noopener noreferrer">arXiv:2610.20374</a>',
        '<span class="cv-pub-me">Xiyue Zhang</span>. “Physics-Informed Neural Network Prediction of Equilibrium Domain Spacing in Block Copolymers.” <em>B.Eng. Thesis</em>, Department of Macromolecular Science, Fudan University (2025).'
      ],
      honors: [
        '<strong>2026.09</strong> — BIREN On-Site SUPA Hackathon Popularity Award (29/3,000+ Finalist), Shanghai AI Lab × BIREN (<a href="' + BIREN_HACKATHON + '" target="_blank" rel="noopener noreferrer">Official Report ↗</a>)',
        '<strong>2026.07</strong> — BIREN GPU Model & Operator Challenge, Third Prize, Shanghai AI Lab × BIREN (<a href="' + BIREN_TRACK + '" target="_blank" rel="noopener noreferrer">Competition ↗</a>)',
        "<strong>2025</strong> — Graduate Excellence Scholarship, Fudan University",
        "<strong>2023.09</strong> — Contemporary Undergraduate Mathematical Contest in Modeling (CUMCM), Shanghai Second Prize",
        "<strong>2022–2024</strong> — Undergraduate 2nd & 3rd Prize Scholarships, Fudan University"
      ]
    },

    zh: {
      pageTitle: "学术与量化简历 — 张曦月",
      backLabel: "← 返回个人主页",
      themeToDark: "深色",
      themeToLight: "浅色",
      printBtn: "打印 / 导出 PDF",
      name: "张曦月 (Xiyue Zhang)",
      contactHtml:
        '中国上海 | <a href="mailto:' + EMAIL + '">' + EMAIL + '</a> | ' +
        '<a href="' + HOMEPAGE + '" target="_blank" rel="noopener noreferrer">kachrel.github.io</a> | ' +
        '<a href="' + GITHUB + '" target="_blank" rel="noopener noreferrer">GitHub</a> | ' +
        '<a href="' + ARXIV + '" target="_blank" rel="noopener noreferrer">arXiv:2610.20374</a> | ' +
        '<a href="' + LAB + '" target="_blank" rel="noopener noreferrer">Polyorder 课题组</a>',
      headings: {
        edu: "教育背景 EDUCATION",
        skills: "专业技能 TECHNICAL SKILLS",
        work: "量化实习经历 WORK EXPERIENCE",
        research: "科研与工程经历 SELECTED RESEARCH & ENGINEERING",
        pubs: "论文成果 PUBLICATIONS & THESIS",
        honors: "荣誉与竞赛 HONORS & COMPETITIONS"
      },
      education: [
        {
          inst: "复旦大学，中国上海",
          date: "2025.09 – 2028.06（预计）",
          deg: "理学硕士 · 高分子凝聚态物理（高分子科学系）",
          lines: [
            "硕士 GPA：3.55 / 4.00 ｜ 复旦大学硕士优秀奖学金",
            "研究方向：AI for Science、图神经网络（GNN）、物理信息神经网络（PINN）、统计场论计算加速（RPA / SCFT）",
            '导师：刘一新教授（<a href="' + LAB + '" target="_blank" rel="noopener noreferrer">Polyorder 课题组</a>）'
          ]
        },
        {
          inst: "复旦大学，中国上海",
          date: "2021.09 – 2025.06",
          deg: "工学学士 · 高分子材料与工程",
          lines: [
            "本科生二、三等奖学金 ｜ 全国大学生数学建模竞赛上海赛区二等奖 ｜ 相关课程：《量化金融实务》"
          ]
        }
      ],
      skills: [
        ["研究方法：", "多因子体系（IC/Rank IC、行业市值中性化、严格因果 Walk-Forward）、图神经网络（GINE/GAT）、物理信息神经网络（PINN）、统计场论（RPA/SCFT）、遗传编程因子挖掘"],
        ["机器学习：", "PyTorch、PyTorch Geometric、LightGBM、XGBoost、CatBoost、Transformer、GRU、Ridge 集成、scikit-learn"],
        ["编程语言：", "Python（熟练）、C++、SQL、DolphinDB、Julia、Swift、Git、Linux"],
        ["系统与工具：", "SUPA GPU 自定义算子开发（WGMMA/TMA 双缓冲、活跃周期 Profiling）、Qlib、VeighNa、PostgreSQL、Polyorder.jl"],
        ["语言能力：", "中文（母语）、英语（CET-6 566，可流畅英文论文写作与技术面试）"]
      ],
      work: [
        {
          org: "高维基金",
          role: "量化研究实习生，上海",
          date: "2026.08 – 2026.11",
          bullets: [
            "<strong>开盘首窗口多因子体系：</strong>以 10:00 为决策时点构建 <strong>1,913 维特征</strong>（91 维首半小时量价、1,051 维公式因子、771 维前日日频），按行业与 log 市值中性化；全 A 可交易池 2020–2024 五折扩展 OOF 日频 Pearson IC 由 <strong>0.0950 提至 0.1123</strong>（Rank IC 0.0596 → 0.0685，+18%）；",
            "<strong>全约束组合构建与回放：</strong>结合 15 维可买概率预测与 EWMA 排名平滑（5 日半衰期），纳入涨跌停、T+1、5% 成交量参与率、双边佣金、卖出印花税及动态半价差约束，主策略 2020–2024 扣费净收益 <strong>225.70%</strong>（年化 26.60%、Sharpe 0.998、日均换手 4.40%，相对沪深 300 超额约 230pct）；",
            "<strong>下尾风控与调参归因：</strong>对比 LightGBM 与 <strong>13 组因子 Transformer + 10% 下尾二分类</strong>，将尾部持仓权重由 5.78%–9.64% 降至 1.18%–1.35%，达到 <strong>Sharpe 1.158、最大回撤 -25.32%</strong>；GP+EI 年度折调参（100 / 60 组）将 OOF IC 提至 0.1174 / 0.0879，并验证 <strong>LambdaRank</strong> 将 2021–2024 基线 Sharpe 由 0.848 提至 1.076。"
          ]
        },
        {
          org: "量函科技有限公司",
          role: "量化研究实习生，上海",
          date: "2026.05 – 2026.08",
          bullets: [
            "<strong>行业 ETF 轮动与机构级归因：</strong>完成 <strong>6 信号底座 × 5 风控层（90 组）</strong>控制变量对照，锁定 64 只纯净行业 ETF 的 <strong>16 维因果量价 GRU（IC-MSE 联合损失）</strong>+ Top-5/8 排名缓冲带 + 10% 回撤/MA20 动态刹车与五相位并行方案，双边 0.08% 佣金下 2025.01–2026.10 锁定盲测年化 <strong>+30.52%</strong>（相对等权基准 <strong>Alpha +19.91%、IR +2.08、Sharpe +1.27</strong>、回撤 18.96%，22 个月中 15 个月跑赢）；",
            "<strong>极端压力测试与收益归因审计：</strong>完成 <strong>36 组双参高原检验</strong>（五相位年化全落 +25.1%–+32.8%）、<strong>单边 20bp 滑点压测</strong>（仍达 +12.50%/年）及<strong>最赚钱交易消融</strong>（事前禁买 Top-20 笔顺延替补仍达 +15.78%/年、永久剔除 Top-5 只 ETF 仍有 +12.56%/年），排除单笔暴击依赖；",
            "<strong>全市场扩池与跟踪指数因果去重：</strong>在全市场 <strong>1,540 只零幸存者偏差 ETF</strong> 上验证跟踪指数因果去重，463 只股票去重池 + Top-10/20 缓冲将回撤压至 <strong>11.44%</strong>，实现盲测年化 <strong>+25.46%、卡玛比率 2.23</strong>。"
          ]
        }
      ],
      researchGroups: [
        {
          org: "复旦大学",
          role: "硕士研究生（Polyorder 课题组），上海",
          projects: [
            {
              title: "图表示学习预测嵌段共聚物 RPA 失稳极限（arXiv:2610.20374）",
              date: "2025.09 – 2026.10",
              bullets: [
                "构建 <strong>10 万种 2–5 嵌段共聚物拓扑图数据集</strong>与<strong>五层 GINE 虚拟节点编码器</strong>，替代传统逐架构解析 RPA 推导，覆盖指数级多嵌段拓扑组合空间；",
                "单模型 5 个随机种子域内预测 MAPE 达 <strong>0.42% ± 0.09%</strong>，相对固定描述符 MLP（2.21% ± 0.10%）误差降低逾 5 倍；",
                "冻结参数零样本外推至未见 6–10 嵌段拓扑仍保持 <strong>R² = 0.80 ± 0.11</strong>（Transformer 为 -0.17 ± 0.67），100 条目标标签迁移将外推 MAPE 由 10.58% 降至 3.77%。"
              ]
            },
            {
              title: "基于物理信息神经网络（PINN-DFT）的嵌段共聚物 SCFT 求解加速",
              date: "2024.10 – 2025.06",
              bullets: [
                "将自由能泛函变分平衡条件（<strong>δH[φ]/δφ = 0</strong>）写入物理损失预测 11 个展开系数，消除直接回归在高 χN 外推区的系统偏差；",
                "嵌入课题组 <strong>Polyorder.jl SCFT</strong> 求解器，将迭代步数由无经验初值约 2,750 步降至约 1,650 步（相对 RPA 初值减少 50–100 步）并规避多倍周期亚稳态。"
              ]
            }
          ]
        },
        {
          org: "高性能计算与生产级 ML 系统",
          role: "独立开发者 / 科研工程助管",
          projects: [
            {
              title: '壁仞飞翔杯 GPU 算子优化 & 线下 SUPA 黑客松（<a href="' + BIREN_HACKATHON + '" target="_blank" rel="noopener noreferrer">官方报道 ↗</a> · <a href="' + BIREN_TRACK + '" target="_blank" rel="noopener noreferrer">赛事官网 ↗</a>）',
              date: "2026.07 – 2026.09",
              bullets: [
                "从 <strong>3,000+ 人中入选 29 人线下 SUPA 黑客松</strong>（上海 AI Lab × 壁仞科技）；独立实现 <strong>SUPA/C++ Spectral Convolution PyTorch Extension</strong>（13/13 数值用例通过，最大相对误差 8.93e-08）；",
                "在 36 小时线下赛独立优化三项底层算子（活跃周期基准）：<strong>复数 GEMM 17.50×</strong>（0.0092 ms，2/32，WGMMA/TMA 双缓冲）、<strong>C2C FFT 1.83×</strong>（0.00575 ms，8/32，radix-8）、<strong>MoE 分发 4.43×</strong>（0.211 ms，9/32，三路径自适应 warp 路由）。"
              ]
            },
            {
              title: '复旦校园数字孪生用电预测生产系统 — 复旦信息化办公室（<a href="' + REPO_ELEC + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>）',
              date: "2026.03 – 2026.06",
              bullets: [
                "独立部署覆盖江湾化学楼与复旦四校区的 <strong>PostgreSQL + 天气 + 校历自动化预测管线</strong>（18/52 维特征），化学楼 Ensemble 达 <strong>R² 0.856、MAPE 4.53%</strong>，滚动写入 5 张生产业务表并配备自动化验收脚本。"
              ]
            },
            {
              title: "高频符号因子挖掘与 5/60 分钟收益预测（华东杯数学建模竞赛）",
              date: "2026.05",
              bullets: [
                "面向 30 个高频数据集（3,417 万条样本），搭建 GPU 批量评估 <strong>AlphaTree 遗传编程</strong>融合 44 维因子与 Normal/Extreme 行情分层集成，将 <strong>Extreme-Ret60 IC 由 -0.0061 提升至 +0.0495</strong>。"
              ]
            }
          ]
        }
      ],
      publications: [
        '<span class="cv-pub-me">Xiyue Zhang (张曦月)</span>, Yutong Wu, Yi-Xin Liu. “Effective Graph Neural Representation of Chain Architectures of Block Copolymers Tested by Predicting RPA Instability Limits.” <em>Journal of Chemical Information and Modeling</em>（审稿中，2026）. <a href="' + ARXIV + '" target="_blank" rel="noopener noreferrer">arXiv:2610.20374</a>',
        '<span class="cv-pub-me">张曦月</span>. “基于物理信息神经网络（PINN）的嵌段共聚物平衡相结构尺寸预测.” <em>复旦大学本科毕业论文</em>，高分子科学系（2025）.'
      ],
      honors: [
        '<strong>2026.09</strong> — 壁仞飞翔杯线下 SUPA 黑客松 · 人气奖（3,000+ 人中入选 29 人决赛），上海 AI Lab × 壁仞科技（<a href="' + BIREN_HACKATHON + '" target="_blank" rel="noopener noreferrer">官方报道 ↗</a>）',
        '<strong>2026.07</strong> — 壁仞飞翔杯·模型与算子挑战赛 · 三等奖，上海 AI Lab × 壁仞科技（<a href="' + BIREN_TRACK + '" target="_blank" rel="noopener noreferrer">赛事官网 ↗</a>）',
        "<strong>2025</strong> — 复旦大学硕士优秀奖学金",
        "<strong>2023.09</strong> — 全国大学生数学建模竞赛（CUMCM）上海赛区二等奖",
        "<strong>2022–2024</strong> — 复旦大学本科生二等、三等奖学金"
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

    const eduHtml = t.education.map(function (e) {
      return (
        '<div class="cv-entry">' +
          '<div class="cv-entry-hd">' +
            '<div class="cv-entry-title">' + e.inst + "</div>" +
            '<div class="cv-entry-date">' + e.date + "</div>" +
          "</div>" +
          '<div class="cv-entry-sub">' + e.deg + "</div>" +
          e.lines.map(function (ln) { return '<div class="cv-entry-meta">' + ln + "</div>"; }).join("") +
        "</div>"
      );
    }).join("");

    const skillsHtml =
      '<div class="cv-skills-inline">' +
        t.skills.map(function (row) {
          return "<div><strong>" + row[0] + "</strong> " + row[1] + "</div>";
        }).join("") +
      "</div>";

    const workHtml = t.work.map(function (w) {
      return (
        '<div class="cv-entry">' +
          '<div class="cv-entry-hd">' +
            '<div class="cv-entry-title">' + w.org + ', <span class="cv-entry-role">' + w.role + "</span></div>" +
            '<div class="cv-entry-date">' + w.date + "</div>" +
          "</div>" +
          '<ul class="cv-bullets">' + w.bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("") + "</ul>" +
        "</div>"
      );
    }).join("");

    const researchHtml = t.researchGroups.map(function (g) {
      return (
        '<div class="cv-entry">' +
          '<div class="cv-entry-title" style="margin-bottom:5px;">' + g.org + ', <span class="cv-entry-role">' + g.role + "</span></div>" +
          g.projects.map(function (p) {
            return (
              '<div class="cv-entry" style="margin-bottom:9px;">' +
                '<div class="cv-entry-hd">' +
                  '<div class="cv-entry-title">' + p.title + "</div>" +
                  '<div class="cv-entry-date">' + p.date + "</div>" +
                "</div>" +
                '<ul class="cv-bullets">' + p.bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("") + "</ul>" +
              "</div>"
            );
          }).join("") +
        "</div>"
      );
    }).join("");

    const pubsHtml = '<ul class="cv-bullets">' + t.publications.map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul>";
    const honorsHtml = '<ul class="cv-bullets">' + t.honors.map(function (h) { return "<li>" + h + "</li>"; }).join("") + "</ul>";

    document.getElementById("cv-root").innerHTML =
      '<div class="cv-head">' +
        "<div>" +
          '<h1 class="cv-name">' + t.name + "</h1>" +
          '<div class="cv-contact-line">' + t.contactHtml + "</div>" +
        "</div>" +
        '<button type="button" class="btn-crimson no-print" id="print-btn">' + t.printBtn + "</button>" +
      "</div>" +
      '<section class="cv-sec"><h2 class="cv-sec-hd">' + t.headings.edu + "</h2>" + eduHtml + "</section>" +
      '<section class="cv-sec"><h2 class="cv-sec-hd">' + t.headings.skills + "</h2>" + skillsHtml + "</section>" +
      '<section class="cv-sec"><h2 class="cv-sec-hd">' + t.headings.work + "</h2>" + workHtml + "</section>" +
      '<section class="cv-sec"><h2 class="cv-sec-hd">' + t.headings.research + "</h2>" + researchHtml + "</section>" +
      '<section class="cv-sec"><h2 class="cv-sec-hd">' + t.headings.pubs + "</h2>" + pubsHtml + "</section>" +
      '<section class="cv-sec" style="margin-bottom:0;"><h2 class="cv-sec-hd">' + t.headings.honors + "</h2>" + honorsHtml + "</section>";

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
