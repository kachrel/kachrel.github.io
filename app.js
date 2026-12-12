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
      sidebar: {
        name: "张曦月",
        altName: "Xiyue Zhang",
        affil: '<strong>复旦大学 · 高分子科学系</strong><br/>高分子凝聚态物理 · 理学硕士在读<br/><a href="' + LAB_URL + '" target="_blank" rel="noopener noreferrer">Polyorder 课题组（刘一新教授）↗</a>',
        meta: [
          { k: "Email", v: "复制复旦邮箱", action: "copyEmail" },
          { k: "Lab", v: "yxliu.group ↗", href: LAB_URL },
          { k: "arXiv", v: "2610.20374 ↗", href: ARXIV_URL },
          { k: "GitHub", v: "@kachrel ↗", href: GITHUB_URL },
          { k: "CV", v: "完整学术简历 ↗", href: "cv.html" }
        ],
        nav: [
          { idx: "00", label: "研究概述", href: "#about" },
          { idx: "01", label: "代表论文与工作", href: "#publications" },
          { idx: "02", label: "科研与实习经历", href: "#experience" },
          { idx: "03", label: "项目与开源竞赛", href: "#projects" },
          { idx: "04", label: "教育、荣誉与技能", href: "#education" }
        ]
      },
      opening: {
        kicker: "Architecture → Algorithms → Systems · Polyorder Lab, Fudan University",
        headline: "用图表示学习、物理先验与高性能计算理解复杂高分子与时序系统。",
        bio: "我是复旦大学高分子科学系 <strong>Polyorder 课题组</strong>（刘一新教授）在读硕士（2025 年获复旦工学学士，硕士 GPA <strong>3.55/4.00</strong>，获硕士优秀奖学金）。科研工作聚焦 <strong>AI for Science</strong>、<strong>拓扑图神经网络（GNN）</strong>与<strong>物理信息神经网络（PINN）</strong>，面向复杂嵌段共聚物统计场论（RPA / SCFT）的快速建模与跨尺度外推；同时在 <strong>GPU 自定义算子调优</strong>与<strong>量化机器学习</strong>领域保持持续实践。",
        btnCv: "查看完整学术简历 ↗",
        btnArxiv: "阅读 arXiv:2610.20374 ↗",
        btnEmail: "复制邮箱",
        emailCopied: "已复制邮箱：" + EMAIL,
        bibtexCopied: "已复制 BibTeX 引用",
        focus: [
          { num: "01", title: "拓扑与图表示", desc: "10 万拓扑图 GINE 编码器预测 RPA 失稳极限，零样本外推至未见 6–10 嵌段。" },
          { num: "02", title: "物理先验与求解器", desc: "以自由能变分约束 δH[φ]/δφ = 0 预测平衡尺寸，显著加速 Polyorder.jl SCFT 迭代。" },
          { num: "03", title: "算子与量化系统", desc: "壁仞 GPU 底层 WGMMA/TMA 算子调优，以及因果图网络与高频多因子建模。" }
        ]
      },
      publications: {
        title: "代表论文与工作",
        note: "1 篇一作预印本 · 3 项代表工作",
        zoomNote: "点击图片放大查看",
        btnArxiv: "arXiv 原文 ↗",
        btnAbstract: "展开摘要",
        btnBibtex: "BibTeX",
        btnCopyBib: "复制 BibTeX",
        spotlight: {
          venue: "Journal of Chemical Information and Modeling · arXiv:2610.20374 · Oct 2026",
          status: "第一作者 · Under Review",
          title: "Effective Graph Neural Representation of Chain Architectures of Block Copolymers Tested by Predicting RPA Instability Limits",
          authorsHtml: "<strong>Xiyue Zhang (张曦月)</strong>, Yutong Wu, Yi-Xin Liu · cond-mat.soft / physics.comp-ph",
          figures: [
            { tab: "Fig. 1 · 拓扑图与 GINE 架构", src: "assets/fig_rpa_arch.png", alt: "多嵌段共聚物拓扑图表示与 GINE 编码器架构", cap: "Fig. 1 · 多嵌段共聚物链架构的图表示学习与五层 GINE 编码器（arXiv:2610.20374）" },
            { tab: "Fig. 4 · 6–10 嵌段外推对比", src: "assets/fig_rpa_ood.png", alt: "6-10 嵌段外推对比图", cap: "Fig. 4 · 2–5 嵌段训练后零样本外推至未见 6–10 嵌段拓扑的性能对比（arXiv:2610.20374）" }
          ],
          summary: "针对传统随机相近似（RPA）需逐架构解析推导、难以覆盖指数级多嵌段拓扑组合空间的问题，提出面向非环 AB 多嵌段共聚物的统一图表示与五层 GINE 编码器，在 10 万拓扑图数据集（2–5 嵌段）上实现高精度端到端预测，并展现出显著优于固定描述符 MLP 与序列 Transformer 的跨嵌段数外推及波数迁移能力。",
          metrics: [
            { k: "域内 5 种子 MAPE", v: "0.42% ± 0.09%", sub: "对比固定描述符 MLP: 2.21%" },
            { k: "6–10 嵌段零样本外推", v: "R² = 0.80 ± 0.11", sub: "对比 Transformer: -0.17" },
            { k: "百样本目标迁移", v: "10.58% → 3.77%", sub: "仅需 100 条目标架构标签" }
          ],
          abstract: "针对传统随机相近似（RPA）需逐架构解析推导、难以覆盖高维拓扑组合空间的问题，本文提出面向非环 AB 多嵌段共聚物链架构的通用图表示学习框架。我们在 10 万种 2–5 嵌段共聚物拓扑图数据集上训练五层 GINE 编码器，单模型 5 种子域内预测 MAPE 达 0.42% ± 0.09%（显著优于固定描述符 MLP 的 2.21% ± 0.10%）；在跨嵌段数外推测试中（未见 6–10 嵌段），冻结模型零样本保持 R² = 0.80 ± 0.11（Transformer 为 -0.17 ± 0.67），少量目标标签微调可将 MAPE 由 10.58% 压缩至 3.77%，并可迁移至失稳波数预测任务。"
        },
        otherKicker: "其他学术与系统代表工作",
        others: [
          {
            date: "2025.06",
            title: "基于物理信息神经网络（PINN-DFT）的嵌段共聚物平衡相结构尺寸预测",
            sub: "复旦大学本科毕业论文 · 独立研究",
            desc: "将平衡态自由能泛函变分条件 δH[φ]/δφ = 0 写入物理损失预测 11 个展开系数；接入课题组 Polyorder.jl SCFT 求解器，将迭代步数由无经验初值约 2,750 步降至约 1,650 步（相对 RPA 初值亦可减少 50–100 步）并规避多倍周期亚稳态。",
            url: "",
            linkLabel: ""
          },
          {
            date: "2026.07–09",
            title: "壁仞 GPU 复数 GEMM、Radix-8 FFT、自适应 MoE 分发与 Spectral Convolution 算子优化",
            sub: "壁仞飞翔杯（上海 AI Lab × 壁仞科技）· 三等奖 & 线下 29 人黑客松人气奖",
            desc: "独立实现 SUPA/C++ Spectral Convolution PyTorch Extension（13/13 用例通过，最大相对误差 8.93e-08）；36 小时线下黑客松基于 WGMMA/TMA 双缓冲、radix-8 分解与三路径自适应 warp 路由实现活跃周期加速：复数 GEMM 17.50×（2/32）、C2C FFT 1.83×（8/32）、MoE 分发 4.43×（9/32）。",
            url: BIREN_HACKATHON_URL,
            linkLabel: "官方报道 ↗"
          },
          {
            date: "2026.03–06",
            title: "复旦四校区与江湾化学楼数字孪生用电预测生产系统",
            sub: "复旦大学信息化办公室 · 开源生产管线",
            desc: "整合 PostgreSQL 历史用电、Open-Meteo 天气与校历（18/52 维特征），显式区分 original_only_R2 与填补点指标；化学楼集成模型达 R² 0.856、MAPE 4.53%，定时自动重训并滚动写回 5 张生产业务表。",
            url: REPO_ELEC,
            linkLabel: "GitHub ↗"
          }
        ]
      },
      experience: {
        title: "量化研究与实习经历",
        quantShowcase: {
          zoomNote: "点击回测图放大查看",
          disclaimer: "* 注：所有净值与回撤曲线均基于严格防前视泄漏的样本外 / 锁定盲测回放协议（含涨跌停、T+1、成交量参与率上限及真实双边佣金与印花税），仅作研究方法与性能结果展示。",
          strategies: [
            {
              tab: "高维基金 · 10:00 首窗口多因子",
              venue: "Gaowei Private Fund · 2020–2024 OOF Execution Replay · 1,212 Signal Days",
              badge: "2026.08 – 2026.11",
              title: "开盘首窗口 1,913 维多因子建模与下尾风险控制",
              figures: [
                {
                  tab: "净值与回撤对比（2020–2024）",
                  src: "assets/fig_quant_gaowei_nav.png",
                  alt: "2020-2024 高维基金首窗口多因子与下尾风控净值回撤曲线对比",
                  cap: "高维基金 · 2020–2024 全执行约束净值与回撤对比（Baseline → V132 HL5 225.70% → 下尾 Transformer Sharpe 1.158）"
                },
                {
                  tab: "59 条路径风险收益前沿",
                  src: "assets/fig_quant_gaowei_frontier.png",
                  alt: "59 条候选策略路径的累计收益、最大回撤与夏普前沿分布",
                  cap: "高维基金 · 59 条策略路径的累计收益 vs. 最大回撤与净夏普前沿分布"
                }
              ],
              summary: "以 10:00 为决策时点整合 1,913 维特征（91 维首半小时量价、1,051 维公式因子、771 维前日日频）并完成行业/log 市值中性化；结合 15 维可买概率预测、EWMA 排名平滑与 10% 下尾分类 Transformer，在涨跌停、T+1、5% 成交量参与率及双边费率约束下实现高夏普与显著回撤收窄。",
              metrics: [
                { k: "主策略扣费累计净收益", v: "+225.70%", sub: "年化 26.60% · 相对沪深 300 超额 ~230pct" },
                { k: "下尾风控 Transformer", v: "Sharpe 1.158", sub: "最大回撤收窄至 -25.32% · 尾部权重降至 1.2%" },
                { k: "5 折扩展 OOF 日频 IC", v: "0.1123", sub: "较基线 0.0950 提升 · Rank IC 0.0685 (+18%)" }
              ]
            },
            {
              tab: "量函科技 · 中证 800 有向图指增",
              venue: "Lianghan Technology · CSI 800 Directed GNN · 2025.01–2026.10 Locked Blind Test",
              badge: "2026.05 – 2026.08",
              title: "中证 800 申万先验有向图指数增强（五相位并行）",
              figures: [
                {
                  tab: "四年净值、超额与五相位柱图",
                  src: "assets/fig_quant_lianghan_csi800.png",
                  alt: "中证 800 申万有向图指增四年串联净值、超额净值与五相位盲测稳定性",
                  cap: "量函科技 · 中证 800 申万有向图指增：四年净值、累计超额、五相位全胜与逐月超额分布"
                },
                {
                  tab: "申万有向图模型与指增架构",
                  src: "assets/fig_quant_lianghan_arch.png",
                  alt: "中证 800 申万先验大带小有向图指增架构图",
                  cap: "量函科技 · Qlib Alpha158（158→32 瓶颈）+ 申万 PIT 四支路有向门控图网络架构"
                }
              ],
              summary: "针对大截面统计图伪相关问题，构建申万 PIT 一二级行业先验与成交额有向门控图网络（龙头向滞涨股单向传导），结合 Qlib Alpha158 与 8 折半年严格因果滚动重训（5 日 Purge、3 种子集成）；在 2025.01–2026.10 锁定盲测期 1.5bp 与 8bp 双费率下均实现 5/5 全相位跑赢中证 800。",
              metrics: [
                { k: "盲测期年化净收益 (1.5bp)", v: "+13.88% / yr", sub: "夏普 +0.95 · 最大回撤 14.06% · Beta 0.53" },
                { k: "相对中证 800 年化超额", v: "+10.16% / yr", sub: "无图 MLP 仅 +0.54%/年 · CAPM Alpha +11.34%" },
                { k: "五相位盲测胜率", v: "5 / 5 全相位", sub: "双费率 (1.5bp / 8bp) 全部跑赢指数" }
              ]
            },
            {
              tab: "量函科技 · 行业 ETF 轮动与避险",
              venue: "Lianghan Technology · Sector ETF Rotation & Cross-Asset Safe Haven · 2023–2026",
              badge: "2026.05 – 2026.08",
              title: "全行业 ETF 残差相关性去重与跨资产动态风控",
              figures: [
                {
                  tab: "2023–2026 四年净值与动态回撤",
                  src: "assets/fig_quant_lianghan_etf.png",
                  alt: "全行业 ETF 残差去重与跨资产避险 2023-2026 四年串联净值与动态回撤曲线",
                  cap: "量函科技 · 2023–2026 开发期与锁定盲测期行业 ETF 轮动串联净值及动态水下回撤"
                }
              ],
              summary: "在 6 信号 × 5 风控（90 组）控制变量对照基础上，锁定 16 维因果量价 GRU + Top-5/8 缓冲带 + 回撤/MA20 动态刹车与跨资产避险锚；通过 36 组双参高原、单边 20bp 滑点、禁买 Top-20 交易消融及 1,540 只零幸存者偏差 ETF 因果去重压测。",
              metrics: [
                { k: "64 行业 ETF 盲测年化", v: "+30.52% / yr", sub: "相对等权基准 Alpha +19.91% · 15/22 月跑赢" },
                { k: "风险调整收益", v: "IR +2.08", sub: "夏普 +1.27（加避险锚回撤压至 16.44%）" },
                { k: "1,540 ETF 因果去重审计", v: "Calmar 2.23", sub: "463 只去重池年化 +25.46% · 回撤 11.44%" }
              ]
            }
          ]
        },
        filters: [
          { id: "all", label: "全部 (4)" },
          { id: "academic", label: "科研与工程 (2)" },
          { id: "quant", label: "量化研究 (2)" }
        ],
        items: [
          {
            cat: "academic",
            date: "2025.09 – 至今",
            title: "复旦大学 高分子科学系 · 硕士研究生",
            sub: "高分子凝聚态物理 · AI for Science / 统计场论加速",
            bullets: [
              "独立构建 10 万拓扑图嵌段共聚物数据集与五层 GINE 编码器（<strong>arXiv:2610.20374</strong>），系统完成架构消融、6–10 嵌段零样本外推与小样本波数迁移研究。",
              "结合本科 PINN-DFT 自由能变分约束工作，探索深度学习先验与 Polyorder.jl SCFT 数值求解器的耦合加速。"
            ]
          },
          {
            cat: "quant",
            date: "2026.08 – 2026.11",
            title: "高维基金 · 量化研究实习生",
            sub: "上海 · 股票日内多因子建模与下尾风险控制",
            bullets: [
              "围绕 10:00 首窗口构建 <strong>1,913 维</strong>量价与前日日频特征并完成行业/log 市值中性化；2020–2024 五折扩展 OOF 日频 Pearson IC 由 <strong>0.0950 提至 0.1123</strong>（Rank IC 0.0596 → 0.0685）。",
              "结合 15 维可买概率与 EWMA 排名平滑纳入涨跌停、T+1、5% 成交量参与率与真实费率约束，主策略扣费净收益 <strong>225.70%</strong>（Sharpe 0.998）；13 组因子 Transformer 下尾二分类将 Sharpe 提至 <strong>1.158</strong>、最大回撤收窄至 -25.32%。",
              "完成 GP+EI 年度折调参（OOF IC 0.1174 / 0.0879），并验证信号层 LambdaRank 将 2021–2024 基线 Sharpe 由 0.848 提至 1.076。"
            ]
          },
          {
            cat: "quant",
            date: "2026.05 – 2026.08",
            title: "量函科技有限公司 · 量化研究实习生",
            sub: "上海 · 中证 800 申万有向图指增与行业 ETF 轮动",
            bullets: [
              "构建申万 PIT 一二级行业先验与成交额有向门控图网络（结合 Qlib Alpha158 与 8 折严格因果滚动重训、5 日 Purge），2025.01–2026.10 盲测 5/5 全相位跑赢中证 800，1.5bp 下年化 <strong>+13.88%、超额 +10.16%/年</strong>（无图 MLP 仅 +0.54%），Sharpe +0.95、回撤 14.06%。",
              "完成 90 组信号×风控对照，行业 ETF 轮动年化净收益 <strong>+30.52%</strong>（Alpha +19.91%、IR +2.08）；通过 36 组双参高原、20bp 滑点、Top-20 交易消融及 1,540 ETF 因果去重压测。"
            ]
          },
          {
            cat: "academic",
            date: "2024.08 – 2026.06",
            title: "复旦大学信息化办公室 · 科研工程助管",
            sub: "上海 · 校园数字孪生用电预测（2026.03–06）与物理约束逃生模拟（2024.08–2025.02）",
            bullets: [
              "独立开发并部署复旦四校区与江湾化学楼日用电滚动预测生产管线，化学楼集成模型 <strong>R² 0.856、MAPE 4.53%</strong>，并开源至 GitHub。",
              "结合物理约束优化 1D 火灾逃生深度学习代理模拟，降低计算开销 20%，同步负责校园网 BI 数据看板整理。"
            ]
          }
        ]
      },
      projects: {
        title: "项目、开源与竞赛",
        note: "可复现工程与极限性能基准",
        items: [
          {
            tag: "GPU KERNELS",
            date: "2026.07–09",
            title: "壁仞飞翔杯 · 模型与算子 & 线下 SUPA 黑客松",
            desc: "3,000+ 人中入选 29 人线下 36 小时极限挑战。实现 Spectral Convolution SUPA/C++ 扩展（13/13 通过），独立优化复数 GEMM（17.50×，2/32）、C2C FFT（1.83×，8/32）与 MoE 分发（4.43×，9/32）。",
            stack: "SUPA · C++ · WGMMA/TMA",
            link: { label: "壁仞官方报道 ↗", url: BIREN_HACKATHON_URL }
          },
          {
            tag: "OPEN SOURCE",
            date: "2026.03–06",
            title: "复旦校园数字孪生用电预测管线",
            desc: "覆盖四校区与江湾化学楼的自动化 PostgreSQL 训练/推理系统，显式区分原始与填补 R²，配备部署验收与回查脚本（化学楼 R² 0.856, MAPE 4.53%）。",
            stack: "Python · PostgreSQL · Ensemble",
            link: { label: "GitHub 源码 ↗", url: REPO_ELEC }
          },
          {
            tag: "QUANT MODELING",
            date: "2026.05",
            title: "华东杯 · 高频符号因子挖掘与收益预测",
            desc: "面向 30 个高频数据集（3,417 万条样本），搭建 GPU 批量评估 AlphaTree 遗传编程框架并融合 44 维因子，Extreme-Ret60 IC 由 -0.0061 升至 +0.0495。",
            stack: "Genetic Prog. · LightGBM · Ridge",
            link: null
          },
          {
            tag: "OPEN SOURCE & OR",
            date: "2023 – 至今",
            title: "旦挞（DanXi）Swift 维护 & 数学建模",
            desc: "参与复旦校园社区应用 DanXi 架构重构与性能优化（Bug 反馈下降 15%）；CUMCM 上海二等奖中结合 ARIMA 与混合整数规划优化 251 个生鲜 SKU 补货定价。",
            stack: "Swift · ARIMA · MIP",
            link: { label: "DanXi-swift ↗", url: REPO_DANXI }
          }
        ]
      },
      education: {
        title: "教育背景、荣誉与技能",
        note: "Fudan University · 2021 – 2028",
        edu: [
          {
            period: "2025.09 – 2028.06（预计）",
            deg: "理学硕士 · 高分子凝聚态物理",
            inst: "复旦大学 · 高分子科学系",
            note: "硕士 GPA 3.55 / 4.00 · 硕士优秀奖学金 · 研究方向：AI for Science、图神经网络、物理信息神经网络、场论加速 · 课程：《量化金融实务》。"
          },
          {
            period: "2021.09 – 2025.06",
            deg: "工学学士 · 高分子材料与工程",
            inst: "复旦大学 · 高分子科学系",
            note: "本科毕业论文聚焦 PINN-DFT 加速嵌段共聚物 SCFT · 获复旦大学本科生二、三等奖学金与全国数学建模竞赛上海赛区二等奖。"
          }
        ],
        honorsKicker: "荣誉与奖项",
        honors: [
          { date: "2026.09", title: "壁仞飞翔杯线下 SUPA 黑客松 · 人气奖（3,000+ 人中入选 29 人决赛）", sub: "上海人工智能实验室 × 壁仞科技", url: BIREN_HACKATHON_URL, linkLabel: "官方报道 ↗" },
          { date: "2026.07", title: "壁仞飞翔杯·模型与算子挑战赛 · 三等奖", sub: "上海人工智能实验室 × 壁仞科技", url: BIREN_TRACK_URL, linkLabel: "赛事官网 ↗" },
          { date: "2025", title: "复旦大学硕士优秀奖学金", sub: "复旦大学", url: "", linkLabel: "" },
          { date: "2023.09", title: "全国大学生数学建模竞赛（CUMCM）· 上海赛区二等奖", sub: "上海市工业与应用数学学会", url: "", linkLabel: "" },
          { date: "2022–2024", title: "复旦大学本科生二等、三等奖学金", sub: "复旦大学", url: "", linkLabel: "" }
        ],
        stackKicker: "技术栈与语言",
        stack: [
          ["Languages", "Python（熟练）、C++、SQL / PostgreSQL、DolphinDB、Julia、Swift、Git"],
          ["AI4S & ML", "PyTorch、PyTorch Geometric (GINE / GAT)、PINN、Transformer、LightGBM / XGBoost、SCFT / RPA"],
          ["GPU & HPC", "SUPA 自定义算子、WGMMA / TMA 双缓冲、PyTorch C++ Extension、活跃周期 Profiling"],
          ["Quant ML", "多因子检验 (IC / Rank IC)、行业市值中性化、严格因果 Walk-Forward、遗传编程挖掘、Qlib / VeighNa"],
          ["English", "CET-6 566（英文学术论文写作与技术面试）"]
        ]
      },
      footerLeft: "© 2026 张曦月 (Xiyue Zhang) · Fudan University",
      footerRight: "kachrel.github.io · Updated 2026.12"
    },

    en: {
      pageTitle: "Xiyue Zhang (张曦月) — Academic Homepage",
      themeToDark: "Dark",
      themeToLight: "Light",
      sidebar: {
        name: "Xiyue Zhang",
        altName: "张曦月",
        affil: '<strong>Fudan University</strong><br/>M.S. Student, Polymer Condensed Matter Physics<br/><a href="' + LAB_URL + '" target="_blank" rel="noopener noreferrer">Polyorder Lab (Prof. Yi-Xin Liu) ↗</a>',
        meta: [
          { k: "Email", v: "Copy Fudan Email", action: "copyEmail" },
          { k: "Lab", v: "yxliu.group ↗", href: LAB_URL },
          { k: "arXiv", v: "2610.20374 ↗", href: ARXIV_URL },
          { k: "GitHub", v: "@kachrel ↗", href: GITHUB_URL },
          { k: "CV", v: "Full Academic CV ↗", href: "cv.html" }
        ],
        nav: [
          { idx: "00", label: "Research Overview", href: "#about" },
          { idx: "01", label: "Publications & Work", href: "#publications" },
          { idx: "02", label: "Experience", href: "#experience" },
          { idx: "03", label: "Projects & Contests", href: "#projects" },
          { idx: "04", label: "Education & Honors", href: "#education" }
        ]
      },
      opening: {
        kicker: "Architecture → Algorithms → Systems · Polyorder Lab, Fudan University",
        headline: "Combining graph representation learning, physics priors, and high-performance computing for polymer and time-series systems.",
        bio: "I am an M.S. student in the <strong>Polyorder Lab</strong> (Prof. Yi-Xin Liu) at Fudan University (B.Eng. 2025, M.S. GPA <strong>3.55/4.00</strong>, Graduate Excellence Scholarship). My research sits at the intersection of <strong>AI for Science</strong>, <strong>topology-aware graph neural networks</strong>, and <strong>physics-informed neural networks (PINNs)</strong> to accelerate block copolymer statistical field theory (RPA / SCFT). Alongside soft matter physics, I work on <strong>low-level GPU kernel optimization</strong> and <strong>quantitative machine learning</strong>.",
        btnCv: "Full Academic CV ↗",
        btnArxiv: "Read arXiv:2610.20374 ↗",
        btnEmail: "Copy Email",
        emailCopied: "Email copied: " + EMAIL,
        bibtexCopied: "BibTeX copied to clipboard",
        focus: [
          { num: "01", title: "Topology & GNNs", desc: "100k-topology GINE encoder predicting RPA instability with zero-shot 6–10 block extrapolation." },
          { num: "02", title: "Physics & Solvers", desc: "Variational free-energy loss δH[φ]/δφ = 0 to warm-start Polyorder.jl SCFT solvers." },
          { num: "03", title: "Kernels & Quant ML", desc: "WGMMA/TMA GPU kernels on BIREN hardware alongside directed industry GNNs & intraday alpha." }
        ]
      },
      publications: {
        title: "Publications & Selected Work",
        note: "1 First-Author Preprint · 3 Technical Works",
        zoomNote: "Click figure to enlarge",
        btnArxiv: "arXiv Paper ↗",
        btnAbstract: "Abstract",
        btnBibtex: "BibTeX",
        btnCopyBib: "Copy BibTeX",
        spotlight: {
          venue: "Journal of Chemical Information and Modeling · arXiv:2610.20374 · Oct 2026",
          status: "First Author · Under Review",
          title: "Effective Graph Neural Representation of Chain Architectures of Block Copolymers Tested by Predicting RPA Instability Limits",
          authorsHtml: "<strong>Xiyue Zhang</strong>, Yutong Wu, Yi-Xin Liu · cond-mat.soft / physics.comp-ph",
          figures: [
            { tab: "Fig. 1 · Architecture & GINE", src: "assets/fig_rpa_arch.png", alt: "Polymer topology graph representation and 5-layer GINE encoder", cap: "Fig. 1 · Polymer topology graph representation and 5-layer GINE encoder (arXiv:2610.20374)" },
            { tab: "Fig. 4 · 6–10 Block Extrapolation", src: "assets/fig_rpa_ood.png", alt: "Zero-shot 6-10 block extrapolation benchmark", cap: "Fig. 4 · Zero-shot extrapolation from 2–5 blocks to unseen 6–10 block topologies (arXiv:2610.20374)" }
          ],
          summary: "Replaces per-architecture analytical Random Phase Approximation (RPA) derivations across the combinatorial space of acyclic AB multiblock copolymers with a unified block-junction graph representation and 5-layer GINE encoder trained on 100,000 topologies (2–5 blocks), demonstrating strong zero-shot extrapolation to unseen 6–10 block architectures and transfer to instability wavenumbers.",
          metrics: [
            { k: "5-Seed In-Domain MAPE", v: "0.42% ± 0.09%", sub: "vs. Fixed-Descriptor MLP: 2.21%" },
            { k: "Zero-Shot 6–10 Blocks", v: "R² = 0.80 ± 0.11", sub: "vs. Transformer: -0.17" },
            { k: "100-Shot Adaptation", v: "10.58% → 3.77%", sub: "MAPE with 100 target labels" }
          ],
          abstract: "Predicting microphase separation across the combinatorially large topology space of multiblock copolymers traditionally requires case-by-case analytical Random Phase Approximation (RPA) derivations. We present a general graph representation for acyclic AB multiblock copolymer chain architectures and train a five-layer GINE encoder on 100,000 topologies (2–5 blocks). The unified model achieves 0.42% ± 0.09% five-seed MAPE (versus 2.21% ± 0.10% for fixed-descriptor MLPs), generalizes zero-shot to unseen 6–10 block topologies with R² = 0.80 ± 0.11 (vs. -0.17 ± 0.67 for Transformers), reduces OOD MAPE from 10.58% to 3.77% with 100 target labels, and transfers cleanly to instability wavenumber prediction."
        },
        otherKicker: "Other Selected Academic & Systems Work",
        others: [
          {
            date: "2025.06",
            title: "Physics-Informed Neural Network Prediction of Equilibrium Domain Spacing in Block Copolymers",
            sub: "B.Eng. Thesis · Department of Macromolecular Science, Fudan University",
            desc: "Formulated a PINN-DFT surrogate enforcing variational equilibrium δH[φ]/δφ = 0 to predict 11 free-energy coefficients; integrated into Polyorder.jl SCFT, reducing iterations from ~2,750 (uninformed init) to ~1,650 and saving 50–100 iterations over RPA initialization.",
            url: "",
            linkLabel: ""
          },
          {
            date: "2026.07–09",
            title: "Tensor-Core Complex GEMM, Radix-8 FFT, Adaptive MoE Dispatch & Spectral Convolution on BIREN GPUs",
            sub: "BIREN Challenge (Shanghai AI Lab × BIREN) · Third Prize & 29-Finalist Hackathon Popularity Award",
            desc: "Built a SUPA/C++ Spectral Convolution PyTorch Extension (13/13 tests passed, max rel. error 8.93e-08) and achieved active-cycle speedups during the 36-hour on-site hackathon: Complex GEMM 17.50× (2/32), C2C FFT 1.83× (8/32), and MoE Dispatch 4.43× (9/32).",
            url: BIREN_HACKATHON_URL,
            linkLabel: "Official Report ↗"
          },
          {
            date: "2026.03–06",
            title: "Campus Digital-Twin Electricity Forecasting Pipeline",
            sub: "Fudan University Office of Information Technology · Open-Source Production System",
            desc: "Automated PostgreSQL + Open-Meteo weather + calendar pipeline (18/52 features) separating original-only vs. imputed R²; Chemistry Building Ensemble achieved R² 0.856 and MAPE 4.53%, upserting rolling 30-day forecasts into 5 production tables.",
            url: REPO_ELEC,
            linkLabel: "GitHub ↗"
          }
        ]
      },
      experience: {
        title: "Quantitative Research & Experience",
        quantShowcase: {
          zoomNote: "Click chart to enlarge",
          disclaimer: "* All equity and drawdown curves are generated under strict anti-leakage OOF / locked blind-test replay protocols incorporating limit-up/down, T+1, volume participation caps, commissions, and stamp duty; shown solely as methodological research results.",
          strategies: [
            {
              tab: "Gaowei · 10:00 Intraday Alpha",
              venue: "Gaowei Private Fund · 2020–2024 OOF Execution Replay · 1,212 Signal Days",
              badge: "Aug – Nov 2026",
              title: "10:00 AM First-Window Multi-Factor Alpha (1,913 Features) & Lower-Tail Control",
              figures: [
                {
                  tab: "Net Wealth & Drawdown (2020–2024)",
                  src: "assets/fig_quant_gaowei_nav.png",
                  alt: "2020-2024 Net wealth and drawdown comparison across LightGBM and lower-tail Transformer vs CSI 300",
                  cap: "Gaowei Private Fund · 2020–2024 Execution-Constrained Net Wealth & Drawdown (Baseline → V132 HL5 +225.70% → Lower-Tail Transformer Sharpe 1.158)"
                },
                {
                  tab: "59-Path Sharpe Frontier",
                  src: "assets/fig_quant_gaowei_frontier.png",
                  alt: "Net cumulative return vs maximum drawdown frontier colored by net Sharpe across 59 paths",
                  cap: "Gaowei Private Fund · Risk-Return & Net Sharpe Frontier across 59 Unique Strategy Paths"
                }
              ],
              summary: "Engineered 1,913 features at the 10:00 AM decision window (91 intraday stats, 1,051 formula alphas, 771 lagged daily) with industry/log-size neutralization; paired a 15-feature tradability predictor and EWMA rank smoothing with a 10% lower-tail Factor Transformer under full A-share execution constraints.",
              metrics: [
                { k: "Main Strategy Net Return", v: "+225.70%", sub: "26.60% ann. · ~+230pct excess vs. CSI 300" },
                { k: "Lower-Tail Transformer", v: "Sharpe 1.158", sub: "MaxDD narrowed to -25.32% · Tail weight 1.2%" },
                { k: "5-Fold Expanding OOF IC", v: "0.1123", sub: "Up from 0.0950 baseline · Rank IC 0.0685 (+18%)" }
              ]
            },
            {
              tab: "Lianghan · CSI 800 Directed GNN",
              venue: "Lianghan Technology · CSI 800 Directed GNN · 2025.01–2026.10 Locked Blind Test",
              badge: "May – Aug 2026",
              title: "Shenwan Industry-Hierarchy Directed Lead-Lag GNN Index Enhancement",
              figures: [
                {
                  tab: "4-Yr NAV, Excess & 5-Phase Stability",
                  src: "assets/fig_quant_lianghan_csi800.png",
                  alt: "CSI 800 Shenwan directed GNN 4-year NAV, relative excess curve, 5-phase bars, and monthly excess",
                  cap: "Lianghan Technology · CSI 800 Directed GNN: 4-Year NAV, Relative Excess, 5/5 Phase Wins & Monthly Blind-Test Distribution"
                },
                {
                  tab: "Directed GNN Architecture",
                  src: "assets/fig_quant_lianghan_arch.png",
                  alt: "Shenwan point-in-time directed gated graph architecture diagram",
                  cap: "Lianghan Technology · Qlib Alpha158 (158→32 bottleneck) + 4-Branch Point-in-Time Shenwan Directed GNN"
                }
              ],
              summary: "Addressed spurious undirected correlations via a point-in-time Shenwan industry-hierarchy directed gated GNN paired with Qlib Alpha158 and 8-fold causal rolling retraining (5-day purge, 3-seed ensemble); outperformed CSI 800 in 5/5 rebalance phases under both 1.5bp and 8bp fee tiers.",
              metrics: [
                { k: "Blind-Test Ann. Return (1.5bp)", v: "+13.88% / yr", sub: "Sharpe +0.95 · MaxDD 14.06% · Beta 0.53" },
                { k: "Excess Return vs. CSI 800", v: "+10.16% / yr", sub: "Graph-free MLP +0.54%/yr · CAPM Alpha +11.34%" },
                { k: "5-Phase Blind-Test Consistency", v: "5 / 5 Phases", sub: "Beat CSI 800 across all phases at 1.5bp & 8bp" }
              ]
            },
            {
              tab: "Lianghan · Sector ETF Rotation",
              venue: "Lianghan Technology · Sector ETF Rotation & Cross-Asset Safe Haven · 2023–2026",
              badge: "May – Aug 2026",
              title: "Survivor-Free ETF Deduplication & Regime-Aware Rotation",
              figures: [
                {
                  tab: "2023–2026 NAV & Dynamic Drawdown",
                  src: "assets/fig_quant_lianghan_etf.png",
                  alt: "2023-2026 Sector ETF rotation and cross-asset safe-haven NAV and underwater drawdown curves",
                  cap: "Lianghan Technology · 2023–2026 Development vs. Locked Blind-Test Sector ETF Rotation NAV & Underwater Drawdown"
                }
              ],
              summary: "Selected a 16-feature causal GRU with IC-MSE loss, Top-5/8 rank buffer, drawdown/MA20 brake, and cross-asset safe-haven anchors from 90 signal × risk configs; validated across 36-param plateaus, 20bp slippage, Top-20 trade exclusion, and 1,540-ETF index deduplication.",
              metrics: [
                { k: "64-ETF Blind-Test Return", v: "+30.52% / yr", sub: "Alpha +19.91% vs. equal-weight · 15/22 mo. wins" },
                { k: "Risk-Adjusted Performance", v: "IR +2.08", sub: "Sharpe +1.27 (safe-haven anchor MaxDD 16.44%)" },
                { k: "1,540-ETF Dedup Audit", v: "Calmar 2.23", sub: "463-ETF dedup pool +25.46%/yr · MaxDD 11.44%" }
              ]
            }
          ]
        },
        filters: [
          { id: "all", label: "All (4)" },
          { id: "academic", label: "Research & Systems (2)" },
          { id: "quant", label: "Quant Research (2)" }
        ],
        items: [
          {
            cat: "academic",
            date: "2025.09 – Present",
            title: "Fudan University · Graduate Researcher",
            sub: "Department of Macromolecular Science · AI for Science & Field Theory",
            bullets: [
              "Built a 100k-topology block copolymer graph dataset and 5-layer GINE encoder (<strong>arXiv:2610.20374</strong>), establishing systematic benchmarks across in-domain accuracy, zero-shot 6–10 block extrapolation, and wavenumber transfer.",
              "Extended undergraduate PINN-DFT variational free-energy surrogates for warm-starting Polyorder.jl SCFT numerical solvers."
            ]
          },
          {
            cat: "quant",
            date: "2026.08 – 2026.11",
            title: "Gaowei Private Fund · Quantitative Research Intern",
            sub: "Shanghai · Intraday Multi-Factor Alpha & Lower-Tail Risk Control",
            bullets: [
              "Built a 10:00 AM multi-factor pipeline across <strong>1,913 features</strong> with industry/log-size neutralization, lifting 2020–2024 5-fold OOF daily Pearson IC from <strong>0.0950 to 0.1123</strong> (Rank IC 0.0596 → 0.0685).",
              "Constructed an execution-constrained Top-50 portfolio with a 15-feature tradability predictor and EWMA smoothing reaching <strong>225.70%</strong> cum. net return (Sharpe 0.998); lower-tail Factor Transformer lifted Sharpe to <strong>1.158</strong> and cut MaxDD to -25.32%.",
              "Ran GP+EI HPO (OOF IC 0.1174 / 0.0879) and LambdaRank attribution (2021–2024 baseline Sharpe 0.848 → 1.076)."
            ]
          },
          {
            cat: "quant",
            date: "2026.05 – 2026.08",
            title: "Lianghan Technology · Quantitative Research Intern",
            sub: "Shanghai · Directed Industry GNN & Sector ETF Rotation",
            bullets: [
              "Designed a point-in-time Shenwan industry-hierarchy directed lead-lag GNN with Qlib Alpha158 and 8-fold causal rolling retraining (5-day purge); beat CSI 800 in 5/5 phases during 2025.01–2026.10 blind test (<strong>+13.88% ann., +10.16% excess</strong> vs. +0.54% graph-free MLP, Sharpe +0.95, MaxDD 14.06%).",
              "Evaluated 90 signal × risk configs; sector ETF rotation achieved <strong>+30.52% ann.</strong> (+19.91% Alpha, IR +2.08), stress-tested across 36-param plateaus, 20bp slippage, Top-20 trade exclusion, and 1,540-ETF deduplication."
            ]
          },
          {
            cat: "academic",
            date: "2024.08 – 2026.06",
            title: "Fudan University OIT · Graduate Research Assistant",
            sub: "Shanghai · Campus Digital-Twin Forecasting (2026) & Physics-Constrained Simulation (2024–2025)",
            bullets: [
              "Deployed automated training and 30-day rolling forecasting across four Fudan campuses and Jiangwan Chemistry Building (<strong>R² 0.856, MAPE 4.53%</strong>); open-sourced on GitHub.",
              "Optimized a physics-constrained 1D evacuation surrogate cutting simulation cost by 20% alongside campus BI analytics."
            ]
          }
        ]
      },
      projects: {
        title: "Projects, Open Source & Competitions",
        note: "Reproducible Systems & Benchmarks",
        items: [
          {
            tag: "GPU KERNELS",
            date: "2026.07–09",
            title: "BIREN GPU Model & Operator Challenge + SUPA Hackathon",
            desc: "Selected among 29 finalists out of 3,000+ entrants for the 36-hour on-site challenge. Built Spectral Convolution SUPA/C++ extension (13/13 passed) and accelerated Complex GEMM (17.50×, 2/32), C2C FFT (1.83×, 8/32), and MoE Dispatch (4.43×, 9/32).",
            stack: "SUPA · C++ · WGMMA/TMA",
            link: { label: "Official Report ↗", url: BIREN_HACKATHON_URL }
          },
          {
            tag: "OPEN SOURCE",
            date: "2026.03–06",
            title: "Fudan Campus Digital-Twin Electricity Forecasting",
            desc: "Production PostgreSQL forecasting pipeline across four campuses and Jiangwan Chemistry Building with original-only R² diagnostics and automated acceptance tests (R² 0.856, MAPE 4.53%).",
            stack: "Python · PostgreSQL · Ensemble",
            link: { label: "GitHub Repo ↗", url: REPO_ELEC }
          },
          {
            tag: "QUANT MODELING",
            date: "2026.05",
            title: "East China Cup · Symbolic Alpha Mining (34.17M Rows)",
            desc: "Engineered 44 predictive alphas via GPU-batched AlphaTree genetic programming across 30 high-frequency datasets with Normal/Extreme stratification, lifting Extreme-Ret60 IC from -0.0061 to +0.0495.",
            stack: "Genetic Prog. · LightGBM · Ridge",
            link: null
          },
          {
            tag: "OPEN SOURCE & OR",
            date: "2023 – Present",
            title: "DanXi Campus App & CUMCM Optimization",
            desc: "Refactored Swift modules in Fudan's open-source DanXi app (cutting bug feedback by 15%). In CUMCM (Shanghai 2nd Prize), coupled ARIMA demand forecasting with mixed-integer programming across 251 SKUs.",
            stack: "Swift · ARIMA · MIP",
            link: { label: "DanXi-swift ↗", url: REPO_DANXI }
          }
        ]
      },
      education: {
        title: "Education, Honors & Technical Stack",
        note: "Fudan University · 2021 – 2028",
        edu: [
          {
            period: "Sep 2025 – Jun 2028 (Expected)",
            deg: "M.S. in Polymer Condensed Matter Physics",
            inst: "Department of Macromolecular Science, Fudan University",
            note: "GPA 3.55 / 4.00 · Graduate Excellence Scholarship · Focus: AI for Science, GNNs, PINNs, Statistical Field Theory · Coursework: Quantitative Finance Practice."
          },
          {
            period: "Sep 2021 – Jun 2025",
            deg: "B.Eng. in Polymer Materials & Engineering",
            inst: "Department of Macromolecular Science, Fudan University",
            note: "Undergraduate Thesis on PINN-DFT acceleration of block copolymer SCFT · 2nd & 3rd Prize Scholarships · CUMCM Shanghai Second Prize."
          }
        ],
        honorsKicker: "Honors & Awards",
        honors: [
          { date: "2026.09", title: "BIREN On-Site SUPA Hackathon · Popularity Award (29 / 3,000+ Finalist)", sub: "Shanghai AI Laboratory × BIREN Technology", url: BIREN_HACKATHON_URL, linkLabel: "Official Report ↗" },
          { date: "2026.07", title: "BIREN GPU Model & Operator Challenge · Third Prize", sub: "Shanghai AI Laboratory × BIREN Technology", url: BIREN_TRACK_URL, linkLabel: "Competition ↗" },
          { date: "2025", title: "Graduate Excellence Scholarship", sub: "Fudan University", url: "", linkLabel: "" },
          { date: "2023.09", title: "CUMCM · Shanghai Second Prize", sub: "CSIAM Shanghai", url: "", linkLabel: "" },
          { date: "2022–2024", title: "Undergraduate 2nd & 3rd Prize Scholarships", sub: "Fudan University", url: "", linkLabel: "" }
        ],
        stackKicker: "Technical Stack & Languages",
        stack: [
          ["Languages", "Python (Proficient), C++, SQL / PostgreSQL, DolphinDB, Julia, Swift, Git"],
          ["AI4S & ML", "PyTorch, PyTorch Geometric (GINE / GAT), PINN, Transformer, LightGBM / XGBoost, SCFT / RPA"],
          ["GPU & HPC", "SUPA Kernel Programming, WGMMA / TMA Double Buffering, PyTorch C++ Extensions, Active-Cycle Profiling"],
          ["Quant ML", "Multi-Factor Alpha (IC / Rank IC), Neutralization, Causal Walk-Forward, GP Factor Mining, Qlib / VeighNa"],
          ["English", "CET-6 566 (Academic Writing & Technical Interviews)"]
        ]
      },
      footerLeft: "© 2026 Xiyue Zhang (张曦月) · Fudan University",
      footerRight: "kachrel.github.io · Updated Dec 2026"
    }
  };

  const state = {
    lang: "zh",
    theme: "light",
    expFilter: "all",
    stratIdx: 0,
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
    const label = state.theme === "dark" ? t.themeToLight : t.themeToDark;
    ["theme-toggle", "m-theme-toggle"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.textContent = label;
    });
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

  function renderQuantShowcase() {
    const qs = CONTENT[state.lang].experience.quantShowcase;
    const wrap = document.getElementById("quant-showcase-wrap");
    if (!qs || !wrap) return;

    const strat = qs.strategies[state.stratIdx] || qs.strategies[0];
    const figs = strat.figures;
    const fIdx = Math.min(state.stratFigIdx, figs.length - 1);
    const activeFig = figs[fIdx];

    const stratTabsHtml = qs.strategies.map(function (s, i) {
      return '<button type="button" class="strat-tab ' + (i === state.stratIdx ? "active" : "") + '" data-strat-idx="' + i + '">' + s.tab + "</button>";
    }).join("");

    const figTabsHtml = figs.length > 1
      ? figs.map(function (f, i) {
          return '<button type="button" class="fig-tab ' + (i === fIdx ? "active" : "") + '" data-sfig-idx="' + i + '">' + f.tab + "</button>";
        }).join("")
      : '<span class="fig-tab active" style="cursor:default;">' + activeFig.tab + "</span>";

    wrap.innerHTML =
      '<article class="quant-showcase">' +
        '<div class="strat-tabs">' + stratTabsHtml + "</div>" +
        '<div class="pub-meta-bar">' +
          '<span class="pub-venue-tag" style="color:var(--teal);">' + strat.venue + "</span>" +
          '<span class="pub-status-chip">' + strat.badge + "</span>" +
        "</div>" +
        '<h3 class="pub-spotlight-title" style="font-size:18.5px; margin-bottom:12px;">' + strat.title + "</h3>" +
        '<div class="pub-fig-stage" id="quant-fig-stage" data-zoom-src="' + activeFig.src + '" data-zoom-cap="' + activeFig.cap + '">' +
          '<img id="quant-fig-img" src="' + activeFig.src + '" alt="' + activeFig.alt + '" loading="lazy" />' +
        "</div>" +
        '<div class="fig-bar">' +
          '<div class="fig-tabs">' + figTabsHtml + "</div>" +
          '<span class="fig-zoom-note">' + qs.zoomNote + "</span>" +
        "</div>" +
        '<p class="pub-summary">' + strat.summary + "</p>" +
        '<div class="metrics-strip" style="margin-bottom:4px;">' +
          strat.metrics.map(function (m) {
            return (
              '<div class="m-cell">' +
                '<div class="m-k">' + m.k + "</div>" +
                '<div class="m-v">' + m.v + "</div>" +
                '<div class="m-sub">' + m.sub + "</div>" +
              "</div>"
            );
          }).join("") +
        "</div>" +
        '<div class="quant-disclaimer">' + qs.disclaimer + "</div>" +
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

  function renderExperience() {
    const t = CONTENT[state.lang].experience;
    const filtersEl = document.getElementById("exp-filters");
    filtersEl.innerHTML = t.filters.map(function (f) {
      return (
        '<button type="button" class="filter-tab ' + (state.expFilter === f.id ? "active" : "") + '" data-exp-filter="' + f.id + '">' +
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

    const filtered = t.items.filter(function (it) {
      return state.expFilter === "all" || it.cat === state.expFilter;
    });

    document.getElementById("exp-list").innerHTML = filtered.map(function (it) {
      return (
        '<div class="ledger-row">' +
          '<div class="ledger-date">' + it.date + "</div>" +
          "<div>" +
            '<div class="ledger-title">' + it.title + "</div>" +
            '<div class="ledger-sub">' + it.sub + "</div>" +
            '<ul class="exp-bullets">' + it.bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("") + "</ul>" +
          "</div>" +
        "</div>"
      );
    }).join("");
  }

  function render() {
    const t = CONTENT[state.lang];
    document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
    document.title = t.pageTitle;

    ["lang-en", "m-lang-en"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("active", state.lang === "en");
    });
    ["lang-zh", "m-lang-zh"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.classList.toggle("active", state.lang === "zh");
    });
    applyTheme();

    // Sidebar & Mobile Brand
    document.getElementById("mobile-brand").textContent = t.sidebar.name;
    document.getElementById("side-name").textContent = t.sidebar.name;
    document.getElementById("side-alt-name").textContent = t.sidebar.altName;
    document.getElementById("side-affil").innerHTML = t.sidebar.affil;

    document.getElementById("side-meta").innerHTML = t.sidebar.meta.map(function (m) {
      if (m.action === "copyEmail") {
        return '<button type="button" class="side-meta-link" data-copy-email="1"><span class="k">' + m.k + '</span><span class="v">' + m.v + "</span></button>";
      }
      const href = m.href === "cv.html" ? "cv.html?lang=" + state.lang : m.href;
      const attrs = m.href.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : "";
      return '<a class="side-meta-link" href="' + href + '"' + attrs + '><span class="k">' + m.k + '</span><span class="v">' + m.v + "</span></a>";
    }).join("");

    document.getElementById("side-nav").innerHTML = t.sidebar.nav.map(function (n, idx) {
      return '<a href="' + n.href + '" class="' + (idx === 0 ? "active" : "") + '"><span class="idx">' + n.idx + "</span><span>" + n.label + "</span></a>";
    }).join("");

    // Opening Statement
    document.getElementById("opening-kicker").textContent = t.opening.kicker;
    document.getElementById("opening-headline").textContent = t.opening.headline;
    document.getElementById("opening-bio").innerHTML = t.opening.bio;
    document.getElementById("opening-actions").innerHTML =
      '<a class="btn-crimson" href="cv.html?lang=' + state.lang + '">' + t.opening.btnCv + "</a>" +
      '<a class="btn-outline" href="' + ARXIV_URL + '" target="_blank" rel="noopener noreferrer">' + t.opening.btnArxiv + "</a>" +
      '<button type="button" class="btn-outline" data-copy-email="1">' + t.opening.btnEmail + "</button>";

    document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        copyText(EMAIL, t.opening.emailCopied);
      });
    });

    document.getElementById("focus-strip").innerHTML = t.opening.focus.map(function (f, i) {
      const idx = i + 1;
      return (
        "<div>" +
          '<div class="axis-node-row">' +
            '<span class="axis-circle c' + idx + '">' + f.num + "</span>" +
            '<span class="axis-line l' + idx + '"></span>' +
          "</div>" +
          '<div class="axis-title">' + f.title + "</div>" +
          '<div class="axis-desc">' + f.desc + "</div>" +
        "</div>"
      );
    }).join("");

    // 01 Publications Spotlight
    document.getElementById("pub-sec-title").textContent = t.publications.title;
    document.getElementById("pub-sec-note").textContent = t.publications.note;

    const sp = t.publications.spotlight;
    const firstFig = sp.figures[0];
    document.getElementById("pub-spotlight-wrap").innerHTML =
      '<article class="pub-spotlight">' +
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
          '<span class="fig-zoom-note">' + t.publications.zoomNote + "</span>" +
        "</div>" +
        '<p class="pub-summary">' + sp.summary + "</p>" +
        '<div class="metrics-strip">' +
          sp.metrics.map(function (m) {
            return (
              '<div class="m-cell">' +
                '<div class="m-k">' + m.k + "</div>" +
                '<div class="m-v">' + m.v + "</div>" +
                '<div class="m-sub">' + m.sub + "</div>" +
              "</div>"
            );
          }).join("") +
        "</div>" +
        '<div class="inline-actions">' +
          '<a class="text-action" href="' + ARXIV_URL + '" target="_blank" rel="noopener noreferrer">' + t.publications.btnArxiv + "</a>" +
          '<button type="button" class="text-action" data-toggle="pub-abs">' + t.publications.btnAbstract + "</button>" +
          '<button type="button" class="text-action" data-toggle="pub-bib">' + t.publications.btnBibtex + "</button>" +
          '<button type="button" class="text-action" id="copy-bib-btn">' + t.publications.btnCopyBib + "</button>" +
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
      copyText(BIBTEX_RPA, t.opening.bibtexCopied);
    });

    // Other Selected Work
    document.getElementById("other-kicker").textContent = t.publications.otherKicker;
    document.getElementById("other-list").innerHTML = t.publications.others.map(function (o) {
      const linkPill = o.url
        ? '<a class="ext-pill" href="' + o.url + '" target="_blank" rel="noopener noreferrer">' + o.linkLabel + "</a>"
        : "";
      return (
        '<div class="ledger-row">' +
          '<div class="ledger-date">' + o.date + "</div>" +
          "<div>" +
            '<div class="ledger-title">' + o.title + linkPill + "</div>" +
            '<div class="ledger-sub">' + o.sub + "</div>" +
            '<div class="ledger-desc">' + o.desc + "</div>" +
          "</div>" +
        "</div>"
      );
    }).join("");

    // 02 Experience & Quant Backtest Showcase
    document.getElementById("exp-sec-title").textContent = t.experience.title;
    renderQuantShowcase();
    renderExperience();

    // 03 Projects
    document.getElementById("proj-sec-title").textContent = t.projects.title;
    document.getElementById("proj-sec-note").textContent = t.projects.note;
    document.getElementById("proj-grid").innerHTML = t.projects.items.map(function (pr, idx) {
      const linkHtml = pr.link
        ? '<a class="text-action" href="' + pr.link.url + '" target="_blank" rel="noopener noreferrer">' + pr.link.label + "</a>"
        : "";
      const accentCls = idx % 2 === 0 ? "accent-crimson" : "";
      return (
        '<article class="proj-entry ' + accentCls + '">' +
          '<div class="proj-top"><span class="proj-tag">' + pr.tag + '</span><span class="proj-date">' + pr.date + "</span></div>" +
          '<h3 class="proj-title">' + pr.title + "</h3>" +
          '<p class="proj-desc">' + pr.desc + "</p>" +
          '<div class="proj-foot"><span>' + pr.stack + "</span>" + linkHtml + "</div>" +
        "</article>"
      );
    }).join("");

    // 04 Education, Honors & Stack
    document.getElementById("edu-sec-title").textContent = t.education.title;
    document.getElementById("edu-sec-note").textContent = t.education.note;
    document.getElementById("edu-grid").innerHTML = t.education.edu.map(function (e) {
      return (
        '<div class="edu-box">' +
          '<div class="edu-period">' + e.period + "</div>" +
          '<div class="edu-deg">' + e.deg + "</div>" +
          '<div class="edu-inst">' + e.inst + "</div>" +
          '<div class="edu-note">' + e.note + "</div>" +
        "</div>"
      );
    }).join("");

    document.getElementById("honors-kicker").textContent = t.education.honorsKicker;
    document.getElementById("honors-list").innerHTML = t.education.honors.map(function (h) {
      const pill = h.url
        ? '<a class="ext-pill" href="' + h.url + '" target="_blank" rel="noopener noreferrer">' + h.linkLabel + "</a>"
        : "";
      return (
        '<div class="ledger-row">' +
          '<div class="ledger-date">' + h.date + "</div>" +
          "<div>" +
            '<div class="ledger-title">' + h.title + pill + "</div>" +
            '<div class="ledger-desc">' + h.sub + "</div>" +
          "</div>" +
        "</div>"
      );
    }).join("");

    document.getElementById("stack-kicker").textContent = t.education.stackKicker;
    document.getElementById("stack-grid").innerHTML = t.education.stack.map(function (row) {
      return '<div class="stack-k">' + row[0] + '</div><div class="stack-v">' + row[1] + "</div>";
    }).join("");

    // Footer
    document.getElementById("col-footer").innerHTML =
      "<span>" + t.footerLeft + "</span><span>" + t.footerRight + "</span>";
  }

  function setupScrollSpy() {
    const sections = Array.from(document.querySelectorAll("section.sec-anchor"));
    window.addEventListener("scroll", function () {
      let current = sections[0] ? sections[0].id : "about";
      for (let i = 0; i < sections.length; i++) {
        if (sections[i].getBoundingClientRect().top <= 120) {
          current = sections[i].id;
        }
      }
      document.querySelectorAll("#side-nav a").forEach(function (a) {
        a.classList.toggle("active", a.getAttribute("href") === "#" + current);
      });
    }, { passive: true });
  }

  function bindLangTheme() {
    function setLang(l) {
      state.lang = l;
      localStorage.setItem("hp_lang", l);
      render();
    }
    function toggleTheme() {
      state.theme = state.theme === "light" ? "dark" : "light";
      localStorage.setItem("hp_theme", state.theme);
      applyTheme();
    }
    ["lang-en", "m-lang-en"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", function () { setLang("en"); });
    });
    ["lang-zh", "m-lang-zh"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", function () { setLang("zh"); });
    });
    ["theme-toggle", "m-theme-toggle"].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", toggleTheme);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initPrefs();
    render();
    bindLangTheme();
    setupScrollSpy();

    document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
    document.getElementById("lightbox").addEventListener("click", function (e) {
      if (e.target.id === "lightbox") closeLightbox();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeLightbox();
    });
  });
})();
