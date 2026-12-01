import type { ClientProfile } from '../types';

/**
 * 三套完整职业客户定制样板（直接落地标准作品集方案的所有页面、8模块详情页与差异化重心）
 * 媒体素材均采用高清真实 WebP 与 R2 MP4 动态流，保证视觉质感与参考站完全同级
 */
export const STANDARD_CLIENT_TEMPLATES: Record<string, ClientProfile> = {
  // 样板 1：求职型 · 视觉/交互与三维动效设计师（继承 motionsites.ai 暗黑 3D 方块墙 + 动态视频流）
  'designer-job': {
    clientSlug: 'designer-job',
    templateLabel: '求职型 · 交互视觉设计师 (暗黑动效)',
    goalType: 'job',
    theme: 'motion-dark',
    name: '沈知远 Zhiyuan',
    roleTitle: '资深交互与三维动态视觉设计师 · 6年经验',
    badge: '目标岗位：资深体验设计师 / 品牌创意交互负责人',
    heroTitle: 'CRAFTING LIVING',
    heroTitleLine2: 'WEB EXPERIENCES',
    heroSubtitle:
      '专注高转化品牌互动官网、3D 空间叙事与设计系统工程化 · 用可量化的动效体验驱动商业增长',
    ctaText: '查看简历与经历 →',
    secondaryCtaText: '下载 PDF 简历',
    availability: '在职看机会 · 2周内到岗',
    location: '上海 / 深圳 / 可远程',
    bio: '6 年数字产品与品牌互动网页设计经验，曾主导新消费 DTC 旗舰站、北欧建筑数字导览与多品牌 Design System 从 0 到 1 搭建。擅长在 Figma 原型阶段介入 Three.js / GSAP 动效可行性验证，让高表现力视觉在移动端依然保持 60fps 与秒级首屏加载。',
    strengths: [
      '品牌旗舰官网互动叙事与转化漏斗设计',
      'Three.js / Rive / GSAP 动态交互原型监修',
      '跨端多品牌 Design Tokens 设计系统构建',
      '高保真可用性测试与 A/B 实验数据复盘',
    ],
    experiences: [
      {
        period: '2023.04 — 至今',
        company: '某头部数字体验创新实验室',
        title: '资深交互与动态视觉设计师（Lead）',
        summary:
          '负责海外 DTC 品牌独立站与 3D 互动展厅体验架构，带领 4 人小组完成 12 个商业上线项目，平均首屏互动率提升 42%。',
      },
      {
        period: '2020.07 — 2023.03',
        company: '知名互联网科技公司 · 品牌设计中心',
        title: '高级 UI/UX 设计师',
        summary:
          '主导年度旗舰硬件发布会官网与集团级暗色组件库 2.0 升级，统一 Web 与移动端 60+ 核心交互组件规范。',
      },
    ],
    education: ['中国美术学院 · 数字媒体艺术 本科（2016 — 2020）'],
    awards: [
      '2025 Awwwards Site of the Day 提名（Card Tunnel 空间作品展）',
      '2024 FWA of the Day 短名单（Blendy DTC 品牌互动站）',
    ],
    wechat: 'ShenZY_Design',
    email: 'zhiyuan.shen@portfolio-demo.com',
    socialLinks: [
      { label: 'Behance', url: 'https://www.behance.net' },
      { label: 'Dribbble', url: 'https://dribbble.com' },
    ],
    categories: ['品牌互动官网', '3D 空间体验', '电商与新消费', '地产与建筑'],
    projects: [
      {
        id: 'dj-1',
        slug: 'card-tunnel',
        title: 'Card Tunnel 三维弧形画廊系统',
        tagline: '以空间透视弧面替代传统平铺网格，单次会话作品浏览深度提升 2.6 倍',
        category: '3D 空间体验',
        year: '2026',
        clientOrBrand: 'Atelier Nord 数字创意机构（已上线公开）',
        aspectRatio: '1.778 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261124_023838_87ec9dea-8339-459d-833c-03d1a7fd252b.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/card-tunnel-portfolio.mp4',
        featured: true,
        liveUrl: 'https://motionsites.ai/?prompt=card-tunnel',
        role: '体验架构主创 & 动效曲线调校（独立负责交互方案，协同 1 名 WebGL 开发）',
        team: '创意总监 1 人 · 交互视觉（本人）· 前端 WebGL 工程师 1 人',
        deliverables: '空间交互原型、镜头阻尼曲线参数表、全套响应式详情抽屉 UI',
        background:
          '客户是一家拥有 60+ 历史影像与品牌案例的北欧设计机构。旧版官网采用传统 3 列长列表，访客平均只滚过前 6 个项目即离开，大量高水准归档案例曝光率不足 8%。',
        constraints: [
          '必须在普通办公笔记本核显与手机浏览器保持 60fps 流畅度',
          '不能因为炫技牺牲检索效率，访客需在 2 次点击内定位任意行业案例',
        ],
        contributions: [
          '设计“俯视聚光灯展厅 + 双层弧形轨道”空间隐喻，将 48 张高频海报浓缩进单屏视野',
          '制定滚轮速度与弧面旋转角速度的非线性阻尼公式，消除 3D 眩晕感',
          '设计右上角一键切回二维索引目录（Index Mode）的无障碍降级通道',
        ],
        keyDecisions: [
          {
            title: '放弃第一人称自由漫游，改用固定机位单轴轨道滚动',
            detail:
              '早期测试发现 WASD/拖拽自由视角会让 45% 招聘方与甲方迷失方向；改为滚轮单轴推进后，操作门槛降至零，移动端单指滑动同样顺畅。',
          },
          {
            title: '卡片贴图采用二级 LOD 动态清晰度切换',
            detail:
              '远景使用 512px 压缩 WebP，仅当卡片转入中心聚焦区才预载高清视频帧，首屏总包体从 18MB 压降至 2.1MB。',
          },
        ],
        processMedia: [
          {
            url: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260715_020402_14047c8b-e116-4ac5-bc7d-1ab18d18a358.png&w=1280&q=85',
            caption: '阶段一：空间多卡片布局与视差景深早期探索方案对比',
          },
          {
            url: 'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261111_235702_96657831-077d-468a-8da9-2a2e27cc18bb.png&w=1280&q=85',
            caption: '阶段二：暗色系案例详情抽屉与二维快速检索视图（Index View）定稿',
          },
        ],
        metrics: [
          { value: '2.6x', label: '人均浏览案例数提升' },
          { value: '1.4s', label: '首屏可交互加载耗时' },
          { value: '+39%', label: '底部商务咨询点击率' },
        ],
        feedback: '上线首月获设计社区自发传播超 12 万次浏览，客户当季海外品牌委托询盘翻倍。',
        tags: ['空间交互', 'Three.js 监修', '作品集架构', '性能优化'],
      },
      {
        id: 'dj-2',
        slug: 'blendy-smoothie',
        title: 'Blendy 鲜果饮品 DTC 旗舰站改版',
        tagline: '首屏口味推拉互动直连加购漏斗，新品系列首月线上加购率提升 34%',
        category: '电商与新消费',
        year: '2026',
        clientOrBrand: 'Blendy 欧洲健康果昔品牌',
        aspectRatio: '1.793 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261117_061855_3cc0b3cc-0cea-4370-a06e-1cb37e2b5898.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/blendy-smoothie-slider.mp4',
        featured: true,
        liveUrl: 'https://motionsites.ai/?prompt=smoothie-slider',
        role: '主视觉与微交互设计师',
        team: '品牌策略 1 人 · UI/动效设计（本人）· Shopify 前端 2 人',
        deliverables: '全站响应式视觉规范、首屏风味切换动效 Demo、加购抽屉交互流程',
        background:
          '品牌推出奇异果、莓果、芒果等 4 款冷压鲜果昔，但传统电商商详页无法在首屏传达“新鲜果肉与清爽口感”，广告投放落地页跳出率高达 62%。',
        contributions: [
          '设计全屏高饱和风味主题色联动系统（背景色、巨型标题、悬浮鲜果切片随瓶身同步过渡）',
          '将口味切换操作与“一键混合装加购”捆绑在同一视口内，缩短购买路径',
        ],
        keyDecisions: [
          {
            title: '用轻量分层 PNG 位移视差替代重型三维流体渲染',
            detail:
              '实测手机端社媒广告点击流量占 82%，采用 CSS 硬件加速分层果片视差后，完美保留立体层次且包体减少 85%。',
          },
        ],
        metrics: [
          { value: '+34.2%', label: '首屏快速加购转化率' },
          { value: '-27%', label: '广告落地页跳出率下降' },
        ],
        tags: ['DTC 电商', '高转化首屏', '色彩系统', '微交互'],
      },
      {
        id: 'dj-3',
        slug: 'fjord-villa-tour',
        title: 'Fjordlund 北欧峡湾木屋实景预订系统',
        tagline: '实景航拍推进无缝衔接户型毛玻璃参数卡，官网直订占比跃升至 52%',
        category: '地产与建筑',
        year: '2025',
        clientOrBrand: 'Fjordlund 挪威高端度假酒店集团',
        aspectRatio: '1.778 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_053351_dd239da1-0857-4b07-9fb3-b21355007857.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/fjordlund-villa-tour.mp4',
        featured: true,
        liveUrl: 'https://motionsites.ai/?prompt=villa-tour',
        role: '数字产品体验设计师（独立负责信息架构与视觉）',
        background:
          '高客单价度假村过去高度依赖第三方 OTA 抽佣平台，官网因无法直观呈现每栋独立木屋的朝向、景观视野与私密间距，直接预订转化低迷。',
        contributions: [
          '首创“峡湾全景落点导览（Drop Your Pin）”交互，点击地图屋顶直接推进至对应木屋实景视角',
          '设计高通透暗色毛玻璃房态面板，不遮挡自然风光的同时清晰呈现面积、卧室数与空房日历',
        ],
        metrics: [
          { value: '52%', label: '官网免佣金直订占比' },
          { value: '3m42s', label: '平均单次选房停留时长' },
        ],
        tags: ['实景交互导览', '酒店预订体验', 'Glassmorphism'],
      },
      {
        id: 'dj-4',
        slug: 'atelier-lookbook',
        title: 'Try the Look 极简时装成套穿搭购',
        tagline: '横向真人上身轮播实时联动右侧三件套单品尺码，客单连带率提升 41%',
        category: '电商与新消费',
        year: '2025',
        aspectRatio: '1.793 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261105_051536_4f458170-47a1-440e-a08c-8ed434394ce8.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/try-the-look-hero.mp4',
        featured: true,
        role: '电商体验设计师',
        background:
          '针对服饰独立站用户“看秀场图好看、买单品不会搭”的痛点，重构季度新品发布专栏页面。',
        contributions: [
          '采用纯净留白画布突出服饰剪裁细节，切换模特造型时右侧毫秒级同步刷新上衣、裤装与鞋履库存',
        ],
        metrics: [{ value: '+41%', label: '整套连带加购客单价' }],
        tags: ['时尚电商', 'Lookbook', '转化率优化'],
      },
      {
        id: 'dj-5',
        slug: 'orvel-headphones',
        title: 'Orvel 旗舰声学耳机硬件发布官网',
        tagline: '滚动驱动工业设计爆炸图拆解，直观传达声学腔体与降噪芯片优势',
        category: '品牌互动官网',
        year: '2025',
        aspectRatio: '1.778 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261128_130015_7614ebd9-61ba-4af2-96ce-cd238d7db61e.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/orvel-liquid-scroll.mp4',
        featured: false,
        role: '动态视觉与滚动叙事设计',
        background: '配合万元级无线耳机首发打造产品故事页，用序列帧滚动控制展现内部钛金属振膜结构。',
        tags: ['智能硬件', '滚动叙事', '3D 产品渲染'],
      },
      {
        id: 'dj-6',
        slug: 'fernhollow-valley',
        title: 'Fernhollow 生物科技数字展陈',
        tagline: '实时景深微光粒子与编辑级衬线排版融合，强化可持续科技品牌辨识度',
        category: '品牌互动官网',
        year: '2025',
        aspectRatio: '1.793 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261103_061637_11907771-15ce-494b-81a4-9051861d6ce5.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/fernhollow.mp4',
        featured: true,
        role: '视觉概念主创',
        background: '打破传统生物材料企业冰冷的实验室蓝白基调，建立有温度的自然科技视觉语言。',
        tags: ['品牌升级', '粒子视觉', '字体排版'],
      },
      {
        id: 'dj-7',
        slug: 'jack-3d-bento',
        title: '3D Bento 交互视觉概念系统',
        tagline: '多列反向视差与三维角色护目镜高光联动，打造高记忆点设计语言',
        category: '3D 空间体验',
        year: '2025',
        aspectRatio: '4 / 3',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260715_020402_14047c8b-e116-4ac5-bc7d-1ab18d18a358.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/uploaded/jackportofplio.mp4',
        featured: false,
        role: '独立交互与三维视觉设计',
        background: '探索高信息密度 Bento 卡片网格与实时 3D 视差结合的响应式布局范式。',
        tags: ['Bento UI', '3D 视差', '概念探索'],
      },
      {
        id: 'dj-8',
        slug: 'orsa-crane-architecture',
        title: 'Orsa 模块化建筑工程品牌站',
        tagline: '滚轮驱动塔吊精密吊装叙事，海外工程大客户询盘转化提升 29%',
        category: '地产与建筑',
        year: '2025',
        aspectRatio: '1.778 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261129_111954_8b4d9f54-0b76-48d4-a2f2-8c63346256fd.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/orsa-stoneworks.mp4',
        featured: false,
        liveUrl: 'https://motionsites.ai/?prompt=crane-lift',
        role: '品牌数字体验设计师',
        metrics: [{ value: '+29%', label: '海外工程业务询盘转化' }],
        background: '以极简工业网格结合钢索吊装动态叙事，直观传递装配式石材建筑的工程精度。',
        tags: ['瑞士网格', '滚动叙事', 'B端品牌站'],
      },
    ],
  },

  // 样板 2：求职型 · 产品经理 / 增长运营（白底杂志皮肤 Editorial Light，突出目标、关键策略判断与数据口径）
  'pm-editorial': {
    clientSlug: 'pm-editorial',
    templateLabel: '求职型 · AI产品经理/运营 (极简白底)',
    goalType: 'job',
    theme: 'editorial-light',
    name: '周予安 Yu’an Zhou',
    roleTitle: '高级 AI 产品经理（商业化与增长方向）· 5年经验',
    badge: '目标岗位：AI 应用资深产品经理 / B2B SaaS 增长负责人',
    heroTitle: '周予安 · 产品作品集',
    heroSubtitle:
      '5 年 AI 工具与跨境电商 SaaS 产品经验 · 擅长从业务漏斗诊断中找准高杠杆抓手，主导过 0→1 ARR 破千万级商业化产品落地',
    ctaText: '查看在线完整简历',
    secondaryCtaText: '复制微信直联',
    availability: '已离职 · 随时到岗',
    location: '北京 / 杭州 / 上海',
    bio: '关注“技术能力如何转化为用户愿意付费的确定性价值”。拥有计算机与经济学复合背景，既能深入评估大模型 Prompt 链路、评测集准确率与推理成本，也能独立操盘 PLG（产品驱动增长）注册激活、订阅定价实验与留存体系搭建。',
    strengths: [
      'AI Native 工作流产品 0→1 定义与 Badcase 闭环评测',
      'PLG SaaS 激活漏斗优化（Aha Moment 提效与付费墙设计）',
      '多维 A/B 实验设计与 SQL/BI 商业数据归因分析',
      '跨研发、算法、设计、销售团队复杂项目推进',
    ],
    experiences: [
      {
        period: '2023.02 — 2026.10',
        company: '某出海 AI 视觉SaaS独角兽',
        title: '高级产品经理（增长与商业化组负责人）',
        summary:
          '负责海外电商商品图与穿搭生成工作台核心产品线，主导自服务订阅改版，付费转化率从 2.8% 提升至 5.4%，年经常性收入（ARR）增长 210%。',
      },
      {
        period: '2021.06 — 2023.01',
        company: '头部互联网房产交易平台',
        title: 'C端交易产品经理',
        summary:
          '负责线上实景看房与高意向线索分发链路，重构房源对比与预约咨询闭环，线索有效接通率提升 23%。',
      },
    ],
    education: ['复旦大学 · 信息管理与信息系统 本科（2017 — 2021）'],
    awards: ['公司年度最佳商业化突破产品奖（2025）', 'PMP 项目管理专业人士认证'],
    wechat: 'ZhouYA_PM2026',
    email: 'yuan.zhou@pm-portfolio.com',
    categories: ['AI 商业化产品', 'PLG 增长实验', '交易撮合转化'],
    projects: [
      {
        id: 'pm-1',
        slug: 'ai-style-studio-growth',
        title: 'AI 电商虚拟试衣工作台 0→1 商业化',
        tagline: '重构新手首次出图链路，首日激活率从 19% 跃升至 47%，月订阅留存提升 18pct',
        category: 'AI 商业化产品',
        year: '2026',
        clientOrBrand: '出海时尚电商 SaaS 旗舰线（数据已做脱敏百分比处理）',
        aspectRatio: '1.793 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261112_042122_cf936edb-b3fe-4c16-9376-65d04123b24e.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/style-studio-hero.mp4',
        featured: true,
        role: '产品负责人（独立负责需求调研、PRD、定价实验与上线复盘）',
        team: '产品经理（本人）· 图像算法 3 人 · 全栈研发 4 人 · 设计师 1 人',
        deliverables: '商业化立项书、工作流交互 PRD、2000 组服装一致性评测集标准、分层定价方案',
        background:
          '中小型服装独立站卖家拍摄一套真人外模穿搭图成本高达 $800+ 且周期长达两周。团队虽有底层换装生成模型，但早期开放式 Prompt 工具门槛极高，81% 注册卖家在首次上传平铺衣图后因生成边缘瑕疵或不会写提示词而直接流失。',
        constraints: [
          '单张高清生成 GPU 算力成本较高，免费试用额度不能无限制放开',
          '海外中小商家无专业修图能力，生成结果必须达到“免二次 PS 直接上架 Shopify”水准',
        ],
        contributions: [
          '砍掉自由文本输入框，抽象为“选模特体型 + 选棚拍场景 + 上传平铺服装”三步确定性流水线',
          '联合算法建立服装纹理还原度自动打分器，低于阈值在后台静默重绘后再返回前端，屏蔽劣质首图',
          '设计“首套成片免费带水印预览 + 下载高清无水印触发首月阶梯订阅”付费卡点',
        ],
        keyDecisions: [
          {
            title: '推翻“按算力点数零售”方案，改推“按月包套图数分级订阅”',
            detail:
              '访谈 35 位店主发现，商家算不清每次重试消耗多少算力会产生强烈扣费焦虑；改为“按最终成功导出的上架套图数计费（生成不满意不扣额度）”后，付费转化率在双周 A/B 实验内直接翻倍。',
          },
          {
            title: '新客冷启动默认预置 3 件样衣一键体验，而非强制要求先传自有商品图',
            detail:
              '埋点发现 42% 手机端流量来自通勤途中浏览，手头没有白底商品图；增加免传图一键试玩样板后，注册→首次体验完成率从 31% 升至 79%。',
          },
        ],
        metrics: [
          { value: '19%→47%', label: '新注册 24h 核心激活率（实验组口径）' },
          { value: '+92%', label: '免费转付费订阅转化率提升' },
          { value: '$1.4M', label: '上线 6 个月新增 ARR 贡献' },
        ],
        feedback: '成为公司第二增长曲线核心营收模块，获评年度最佳商业化突破奖。',
        tags: ['AI 工作流', 'PLG 激活漏斗', '定价策略实验', 'B2B SaaS'],
      },
      {
        id: 'pm-2',
        slug: 'mossline-b2b-onboarding',
        title: 'Mossline 企业级碳排 SaaS 自助入驻改造',
        tagline: '用智能账单解析替代人工填表，企业客户平均上线周期从 14 天压缩至 35 分钟',
        category: 'PLG 增长实验',
        year: '2025',
        aspectRatio: '1.793 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261106_032528_99eb9a00-a553-40b6-8b97-017e918971c6.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/mossline-hero.mp4',
        featured: true,
        role: '增长产品经理',
        background:
          '传统企业 SaaS 依赖实施顾问线下导入历史能耗数据，客单价低于 5 万的中小客户交付即亏损。',
        contributions: [
          '设计多格式发票/电费单 OCR + LLM 字段自动映射引擎与置信度人工复核台',
          '重构新客引导清单（Onboarding Checklist），30 分钟内即可生成首份合规仪表盘预览',
        ],
        metrics: [
          { value: '-88%', label: '中小客户人工实施工时成本' },
          { value: '+31%', label: '试用期满正式签约率' },
        ],
        tags: ['企业服务 SaaS', 'LLM 文档解析', '降本增效'],
      },
      {
        id: 'pm-3',
        slug: 'zenith-lead-conversion',
        title: '高端房产线上深度看房与高意向线索分级',
        tagline: '基于浏览行为意图打分重构顾问分发策略，高净值线索成交转化率提升 26%',
        category: '交易撮合转化',
        year: '2024',
        aspectRatio: '1.778 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_040206_1ac48dbb-cb64-4225-bf6a-c54e85b4e467.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/deepfrost-hero.mp4',
        featured: true,
        role: 'C端交易产品经理',
        background:
          '过去页面盲目弹窗索取手机号导致用户反感，且收集到的大量低意向线索严重消耗线下资深顾问精力。',
        contributions: [
          '取消首屏骚扰式留资弹窗，改为在“测算税费/下载户型平面图/对比周边学区”三个高意图节点自然触发顾问一对一服务',
        ],
        metrics: [
          { value: '+26%', label: '线下带看转成交率（双月口径）' },
          { value: '-40%', label: '无效骚扰投诉率下降' },
        ],
        tags: ['线索漏斗', '意图识别', 'A/B 实验'],
      },
      {
        id: 'pm-4',
        slug: 'logios-rag-eval-platform',
        title: 'Logios 企业知识库检索准确率治理体系',
        tagline: '建立 1,500 条行业金标评测集与混合重排策略，客服采纳率由 58% 升至 89%',
        category: 'AI 商业化产品',
        year: '2025',
        aspectRatio: '1.793 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261118_072457_78e8d2d5-d491-4473-9d48-e4bcafbfe9ca.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/logios-hero.mp4',
        featured: false,
        role: 'AI 平台产品经理',
        background:
          '大客户接入智能客服知识库后因多表格 PDF 切片丢失上下文，幻觉率偏高导致续费受阻。',
        contributions: [
          '制定 Badcase 四象限归因分类法（解析错误 / 召回遗漏 / 排序偏移 / 模型幻觉），推动向量+关键词混合重排落地',
        ],
        metrics: [
          { value: '58%→89%', label: '一线坐席答案直接采纳率' },
          { value: '100%', label: '头部 KA 客户年度续约率' },
        ],
        tags: ['RAG 评测', '企业级 Agent', 'Badcase 治理'],
      },
      {
        id: 'pm-5',
        slug: 'bundled-checkout-experiment',
        title: '跨境独立站连带搭配购（Shop the Look）改版',
        tagline: '基于同单共现算法重构商详连带推荐栏，全站平均客单价（AOV）提升 34%',
        category: 'PLG 增长实验',
        year: '2024',
        aspectRatio: '1.793 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261105_051536_4f458170-47a1-440e-a08c-8ed434394ce8.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/try-the-look-hero.mp4',
        featured: false,
        role: '电商增长产品经理',
        background: '单一爆款引流获客成本持续上涨，急需提升单次进店流量的跨品类连带购买件数。',
        metrics: [{ value: '+34%', label: '全站平均客单价 AOV 增长' }],
        tags: ['推荐策略', '连带购买率', '电商增长'],
      },
      {
        id: 'pm-6',
        slug: 'modular-supply-portal',
        title: '装配式建材供应链在线询价与交付协同台',
        tagline: '打通非标构件参数自动报价与排产追踪，销售首轮报价响应提速 6 倍',
        category: '交易撮合转化',
        year: '2023',
        aspectRatio: '1.778 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261129_111954_8b4d9f54-0b76-48d4-a2f2-8c63346256fd.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/orsa-stoneworks.mp4',
        featured: false,
        role: '供应链 B2B 产品经理',
        metrics: [{ value: '6x', label: '非标询盘首轮报价响应速度' }],
        tags: ['B2B 交易', '参数化报价', '流程数字化'],
      },
    ],
  },

  // 样板 3：接单合作型 · 独立商业导演 / 动态视觉工作室（突出作品集锦、服务范围与合作咨询表单）
  'director-freelance': {
    clientSlug: 'director-freelance',
    templateLabel: '接单型 · 商业短片与三维工作室 (联系委托)',
    goalType: 'freelance',
    theme: 'motion-dark',
    name: 'KINETIC LAB · 陆野',
    roleTitle: '独立三维动态视觉导演 & 品牌交互委托工作室',
    badge: '2026 Q2 商业档期开放预约中',
    heroTitle: 'COMMERCIAL 3D',
    heroTitleLine2: '& MOTION REEL',
    heroSubtitle:
      '为科技硬件、先锋时尚与新消费品牌打造高辨识度产品三维短片（TVC）与互动发布网页 · 支持全案承接或专项环节合作',
    ctaText: '发起项目合作咨询 →',
    secondaryCtaText: '浏览作品系列',
    availability: '可承接 5月后新项目档期',
    location: '上海静安 · 支持全球远程协作',
    bio: '由导演陆野创立的独立动态影像与交互视觉工作室。专注将精密工业产品渲染、流体物理模拟与网页实时交互结合，合作客户涵盖消费电子、智能出行、先锋香氛与精品游戏厂牌。',
    strengths: [
      '消费电子硬件三维产品大片（Cinema 4D / Houdini / Octane）',
      '品牌新品首发互动落地页设计与开发交付',
      '线下发布会裸眼 3D 与巨幕动态主视觉（KV & Motion Identity）',
    ],
    services: [
      {
        title: '三维产品短片（CG Product Film）',
        deliverables: '创意分镜脚本、材质灯光设定、30s–90s 4K 成片及社媒竖版裁切套片',
        timeline: '标准周期 3–5 周',
      },
      {
        title: '品牌互动发布站（Interactive Launch Site）',
        deliverables: '交互原型、三维序列帧/WebGL 资产、前端全响应式上线代码交付',
        timeline: '标准周期 4–6 周',
      },
      {
        title: '动态品牌视觉系统（Motion Identity）',
        deliverables: '动态 Logo 演绎、字体动效规范、发布会屏幕视觉资产包',
        timeline: '标准周期 2–4 周',
      },
    ],
    wechat: 'KineticLab_Lu',
    email: 'booking@kineticlab-demo.studio',
    categories: ['硬件产品大片', '三维空间零售', '先锋影像叙事'],
    projects: [
      {
        id: 'df-1',
        slug: 'loops-3d-retail',
        title: 'LOOPS 虚拟概念买手店三维视觉全案',
        tagline: '融合超写实材质渲染与实时空间导览，助力新锐潮流品牌首季联名款 48 小时售罄',
        category: '三维空间零售',
        year: '2026',
        clientOrBrand: 'LOOPS 东京潮流买手厂牌',
        aspectRatio: '1.49 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261024_010948_048422f0-152e-4f66-8f6e-88dd6aca7d9d.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/loops-virtual-store.mp4',
        featured: true,
        role: '视觉导演 & 三维主创（负责空间概念、灯光烘焙与镜头设计）',
        team: '导演/灯光（本人）· 建模师 1 人 · 合成音效 1 人 · 前端集成 1 人',
        background: '为品牌春季限定胶囊系列打造的线上快闪空间与宣发先导短片，需兼具线下策展质感与社媒传播话题度。',
        contributions: [
          '设计极简混凝土与阳极氧化铝展台系统，通过烘焙全局光照贴图（Baked GI）让网页端呈现出离线级光影质感',
        ],
        metrics: [{ value: '48h', label: '首发联名系列全线售罄' }],
        tags: ['Cinema 4D', 'Octane', '虚拟零售', '全案导演'],
      },
      {
        id: 'df-2',
        slug: 'sanctum-forge-gate',
        title: '《Sanctum》次世代幻想大作概念先导片',
        tagline: '巨构建筑开合动态分镜与网页滚轮同步控制，全球预约页首周突破 80 万预约',
        category: '先锋影像叙事',
        year: '2025',
        aspectRatio: '1.778 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261123_073929_93933843-ae25-4c0a-94d4-cb5f62403bf5.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/sanctum-gate-scroll.mp4',
        featured: true,
        role: '动态分镜导演 & Houdini 特效指导',
        background: '游戏首曝悬念站核心视觉委托，要求将世界观核心地标“圣殿锻造之门”做出史诗级重量感。',
        tags: ['游戏宣发 CG', 'Houdini', '分镜设计'],
      },
      {
        id: 'df-3',
        slug: 'orvel-acoustic-film',
        title: 'Orvel Audio 液态金属声学概念短片',
        tagline: '微距工业材质特写与声波流体模拟，用于全球新品发布会开场大屏与官网首屏',
        category: '硬件产品大片',
        year: '2025',
        aspectRatio: '1.778 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261128_130015_7614ebd9-61ba-4af2-96ce-cd238d7db61e.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/orvel-liquid-scroll.mp4',
        featured: true,
        role: '独立全流程制作（创意 / 渲染 / 剪辑调色）',
        deliverables: '60s 发布会开场 4K 母片、官网首屏无缝循环流媒体资产',
        metrics: [{ value: '120w+', label: '新品首发视频全网自然播放' }],
        tags: ['硬件 TVC', '材质渲染', '发布会视觉'],
      },
      {
        id: 'df-4',
        slug: 'zestwell-art-commerce',
        title: 'Zestwell 弧形画廊独立站全案设计开发',
        tagline: '从三维空间展陈概念到 Shopify 无头前端落地，品牌客单价提升 46%',
        category: '三维空间零售',
        year: '2026',
        clientOrBrand: 'Zestwell 艺术衍生品独立品牌',
        aspectRatio: '1.793 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261120_092118_e87bf2ac-38dd-413e-a9ed-17ba8a940916.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/zestwell-citrus-season.mp4',
        featured: true,
        liveUrl: 'https://motionsites.ai/?prompt=print-gallery',
        role: '全案承接（空间视觉指导 + WebGL 前端交付）',
        metrics: [{ value: '+46%', label: '限量版画系列客单价提升' }],
        tags: ['全案建站', '3D 画廊', '无头电商'],
      },
      {
        id: 'df-5',
        slug: 'protein-bars-campaign',
        title: 'HYPER 新消费能量棒社媒病毒三维短片',
        tagline: '高帧率包装翻转与口味色彩爆破转场，TikTok / 小红书投放 ROI 达 1:4.2',
        category: '硬件产品大片',
        year: '2025',
        aspectRatio: '1.793 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261116_165100_f97e5fa9-4f9f-418c-96aa-c5eb4869baa7.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/protein-bars.mp4',
        featured: false,
        role: '三维动态导演',
        metrics: [{ value: '1:4.2', label: '社媒信息流投放冷启动 ROI' }],
        tags: ['快消品 CG', '高饱和转场', '信息流素材'],
      },
      {
        id: 'df-6',
        slug: 'particle-identity-installation',
        title: 'Oracite AI 峰会主舞台实时粒子视觉系统',
        tagline: '12 万颗 GPU 点云随演讲声场实时演化，同步交付大会官网互动首屏',
        category: '先锋影像叙事',
        year: '2026',
        aspectRatio: '1.686 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261022_044718_d7559ffb-718c-4fc8-a360-4e025c44cca7.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/oraciteslArea.mp4',
        featured: false,
        role: '实时视觉技术指导',
        tags: ['发布会主视觉', '点云粒子', 'WebGL 移植'],
      },
      {
        id: 'df-7',
        slug: 'infinity-architectural-film',
        title: 'Horizon 未来社区无限推镜数字影片',
        tagline: '一镜到底跨尺度空间穿越动画，用于城市展厅弧幕与全球招商落地页',
        category: '先锋影像叙事',
        year: '2025',
        aspectRatio: '1.793 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261127_113059_1bff8148-3ed1-4ace-a264-44e365ac3d4e.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/infinity-zoom.mp4',
        featured: false,
        role: '三维镜头设计与合成总监',
        tags: ['一镜到底', '地产数字展厅', 'Infinity Zoom'],
      },
      {
        id: 'df-8',
        slug: 'artisan-tin-unboxing',
        title: 'Maison 节日限定礼盒线上开箱互动页',
        tagline: '滚轮阻尼控制金属礼盒开合光影，节日礼赠专场转化率提升 38%',
        category: '三维空间零售',
        year: '2025',
        aspectRatio: '1.778 / 1',
        posterUrl:
          'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261128_121254_07be3762-1c4c-4662-8153-7ceabed30cc2.png&w=1280&q=85',
        videoUrl:
          'https://pub-86dc5b5484314368ac5436a674b0d919.r2.dev/aaaf/cookie-tin-scroll.mp4',
        featured: false,
        role: '三维材质与交互动效交付',
        metrics: [{ value: '+38%', label: '限定礼盒专场购买转化率' }],
        tags: ['线上开箱交互', 'PBR 金属材质', '节日营销'],
      },
    ],
  },
};
