import { siteConfig } from "@/config/site";
import type { Article, ArticleFAQ, ArticleSection } from "@/data/articles";

type Axis = {
  label: string;
  slug: string;
  detail: string;
};

type ArticleKind = "activation" | "benefit" | "tutorial" | "account" | "prompt" | "news" | "compare" | "faq" | "safety";

type MegaSpec = {
  title: string;
  slug: string;
  category: string;
  keyword: string;
  intent: string;
  audience: string;
  situation: string;
  value: string;
  obstacle: string;
  steps: [string, string, string, string];
  cautions: [string, string, string];
  kind: ArticleKind;
};

const targetArticleCount = 900;
const today = "2026-06-05";

const products: Axis[] = [
  { label: "Grok", slug: "grok", detail: "适合先了解基础聊天、搜索、写作、代码和资料整理能力" },
  { label: "SuperGrok", slug: "supergrok", detail: "适合高频使用、希望更高额度和更完整体验的用户" },
  { label: "Grok 账号服务", slug: "grok-account-service", detail: "适合希望减少账号准备、付款沟通和交付等待成本的用户" },
  { label: "Grok App", slug: "grok-app", detail: "适合手机端问答、图片查看、碎片化学习和移动办公" },
  { label: "Grok 网页版", slug: "grok-web", detail: "适合长文、代码、资料整理和多窗口对照使用" },
  { label: "SuperGrok 会员", slug: "supergrok-membership", detail: "适合持续写作、搜索、学习、代码和创作任务" },
];

const audiences: Axis[] = [
  { label: "国内新手", slug: "china-beginner", detail: "第一次接触 Grok，最需要看清账号、登录、付款和售后边界" },
  { label: "学生", slug: "students", detail: "常见需求是学习计划、概念解释、资料总结和复习练习" },
  { label: "程序员", slug: "programmers", detail: "常见需求是代码解释、报错排查、技术学习和方案讨论" },
  { label: "自媒体创作者", slug: "creators", detail: "常见需求是选题、脚本、标题、封面和热点资料整理" },
  { label: "上班族", slug: "office-workers", detail: "常见需求是邮件、会议纪要、报告提纲和资料摘要" },
  { label: "跨境电商卖家", slug: "cross-border-sellers", detail: "常见需求是 Listing、卖点、客服回复和竞品资料" },
  { label: "市场运营", slug: "marketers", detail: "常见需求是广告文案、用户画像、竞品分析和投放素材" },
  { label: "产品经理", slug: "product-managers", detail: "常见需求是 PRD、竞品拆解、用户反馈和需求优先级" },
  { label: "设计师", slug: "designers", detail: "常见需求是视觉 brief、图片提示词、提案文案和灵感整理" },
  { label: "老师", slug: "teachers", detail: "常见需求是备课、练习题、课堂互动和知识点解释" },
  { label: "研究人员", slug: "researchers", detail: "常见需求是文献摘要、资料分类、研究问题和来源核对" },
  { label: "创业者", slug: "founders", detail: "常见需求是商业计划、市场验证、产品定位和增长方案" },
  { label: "客服团队", slug: "support-teams", detail: "常见需求是回复模板、问题归类、知识库和售后话术" },
  { label: "财务人员", slug: "finance-users", detail: "常见需求是报表说明、资料摘要、风险清单和汇报提纲" },
  { label: "HR 用户", slug: "hr-users", detail: "常见需求是 JD、面试题、员工沟通和培训材料" },
  { label: "法律学习者", slug: "law-learners", detail: "常见需求是概念解释、案例摘要和问题清单，必须保留人工核对" },
  { label: "医学学习者", slug: "medical-learners", detail: "常见需求是术语解释和公开资料学习，不适合替代诊疗判断" },
  { label: "留学生", slug: "overseas-students", detail: "常见需求是英文资料、论文提纲、课程笔记和跨语言整理" },
  { label: "独立开发者", slug: "indie-hackers", detail: "常见需求是产品原型、代码排查、文档和上线清单" },
  { label: "小团队负责人", slug: "small-team-leads", detail: "常见需求是团队工作流、账号边界、资料安全和协作规范" },
  { label: "短视频博主", slug: "short-video-creators", detail: "常见需求是脚本、分镜、标题、口播和封面创意" },
  { label: "SEO 编辑", slug: "seo-editors", detail: "常见需求是关键词拓展、文章结构、FAQ 和内容更新计划" },
  { label: "淘宝卖家", slug: "taobao-sellers", detail: "常见需求是商品标题、详情页卖点、客服回复和活动文案" },
  { label: "亚马逊卖家", slug: "amazon-sellers", detail: "常见需求是英文 Listing、Review 摘要、竞品对比和邮件模板" },
  { label: "数据分析师", slug: "data-analysts", detail: "常见需求是指标解释、SQL 思路、报告摘要和异常分析" },
  { label: "内容团队", slug: "content-teams", detail: "常见需求是选题库、文章大纲、审稿清单和发布节奏" },
  { label: "英语学习者", slug: "english-learners", detail: "常见需求是翻译、改写、口语练习和阅读理解" },
  { label: "AI 工具爱好者", slug: "ai-tool-users", detail: "常见需求是功能对比、模型体验、订阅选择和提示词玩法" },
  { label: "企业员工", slug: "enterprise-users", detail: "常见需求是办公提效、资料安全、权限边界和输出审核" },
  { label: "高频使用者", slug: "power-users", detail: "常见需求是额度规划、任务分批、提示词模板和账号稳定性" },
];

const channels: Axis[] = [
  { label: "国内使用", slug: "china-use", detail: "重点确认访问、登录、付款、售后材料和账号稳定性" },
  { label: "网页版", slug: "web", detail: "更适合长文本输入、代码片段、资料对照和多轮修改" },
  { label: "App 端", slug: "app", detail: "更适合移动问答、图片查看、临时资料和碎片化学习" },
  { label: "iOS 端", slug: "ios", detail: "要额外关注应用内订阅、账单凭证和账号邮箱对应关系" },
  { label: "安卓端", slug: "android", detail: "要额外关注浏览器兼容、缓存、权限和应用来源" },
  { label: "新手第一次", slug: "first-time", detail: "重点是少操作、多确认、先测试基础功能" },
  { label: "续费阶段", slug: "renewal", detail: "重点是到期时间、账号邮箱、付款凭证和状态同步" },
  { label: "购买前", slug: "before-order", detail: "重点是账号类型、交付方式、售后范围和使用限制" },
];

const tasks: Axis[] = [
  { label: "中文写作", slug: "chinese-writing", detail: "可用于选题、提纲、初稿、改写和语气调整" },
  { label: "英文写作", slug: "english-writing", detail: "可用于翻译、邮件、英文提纲和跨语言表达" },
  { label: "代码排错", slug: "code-debugging", detail: "可用于解释报错、定位原因、给出排查顺序和测试建议" },
  { label: "学习计划", slug: "study-plan", detail: "可用于拆解目标、安排阶段、生成练习和复盘清单" },
  { label: "PDF 总结", slug: "pdf-summary", detail: "可用于摘要、重点、术语、行动项和复习提纲" },
  { label: "图片生成", slug: "image-generation", detail: "可用于封面、头像概念、运营配图和视觉方向探索" },
  { label: "新闻检索", slug: "news-search", detail: "可用于事件时间线、来源差异、待核实信息和选题判断" },
  { label: "竞品分析", slug: "competitor-research", detail: "可用于卖点、定位、价格、渠道和差异化整理" },
  { label: "广告文案", slug: "ad-copy", detail: "可用于标题、短文案、落地页卖点和素材脚本" },
  { label: "短视频脚本", slug: "video-script", detail: "可用于选题、分镜、口播、标题和封面提示词" },
  { label: "会议纪要", slug: "meeting-notes", detail: "可用于摘要、待办、风险、决策和下一步安排" },
  { label: "邮件回复", slug: "email-reply", detail: "可用于商务邮件、客服回复、跟进话术和语气润色" },
  { label: "商品标题", slug: "product-title", detail: "可用于卖点提炼、关键词组合和平台风格调整" },
  { label: "客服话术", slug: "support-script", detail: "可用于常见问题回复、售后解释和沟通模板" },
  { label: "论文提纲", slug: "paper-outline", detail: "可用于主题拆解、结构规划、资料清单和问题意识" },
  { label: "行业报告", slug: "industry-report", detail: "可用于资料框架、指标解释、风险点和汇报提纲" },
  { label: "社媒内容", slug: "social-content", detail: "可用于标题、短帖、评论回复和连续选题" },
  { label: "Prompt 模板", slug: "prompt-template", detail: "可用于固定任务背景、输出格式、语气和检查清单" },
  { label: "Excel 公式思路", slug: "excel-formula", detail: "可用于公式解释、数据清洗思路和报表文字说明" },
  { label: "SQL 学习", slug: "sql-learning", detail: "可用于查询思路、报错解释、字段理解和练习题" },
  { label: "PPT 大纲", slug: "ppt-outline", detail: "可用于汇报结构、页面标题、讲稿和视觉 brief" },
  { label: "产品需求", slug: "product-requirement", detail: "可用于需求拆解、用户故事、验收标准和优先级" },
  { label: "用户访谈", slug: "user-interview", detail: "可用于提纲、问题设计、记录归类和洞察摘要" },
  { label: "简历优化", slug: "resume-optimization", detail: "可用于项目描述、关键词优化和面试准备" },
  { label: "面试准备", slug: "interview-prep", detail: "可用于题库、回答框架、复盘和模拟问答" },
  { label: "翻译润色", slug: "translation-polish", detail: "可用于中英互译、语气调整和术语统一" },
  { label: "知识库整理", slug: "knowledge-base", detail: "可用于 FAQ、流程文档、标签分类和版本说明" },
  { label: "合同阅读", slug: "contract-reading", detail: "可用于条款摘要和问题清单，正式判断仍需专业复核" },
  { label: "医学资料学习", slug: "medical-study", detail: "可用于公开资料解释和术语学习，不能替代医生建议" },
  { label: "金融资料摘要", slug: "finance-summary", detail: "可用于公开资料摘要和问题清单，不能替代投资判断" },
  { label: "客户评价分析", slug: "review-analysis", detail: "可用于好评差评归类、需求洞察和改进建议" },
  { label: "品牌命名", slug: "brand-naming", detail: "可用于命名方向、备选词、语义解释和风险提醒" },
  { label: "直播脚本", slug: "live-script", detail: "可用于流程、卖点、互动问题和转场话术" },
  { label: "小红书笔记", slug: "xiaohongshu-note", detail: "可用于标题、正文结构、标签和种草表达" },
  { label: "公众号文章", slug: "wechat-article", detail: "可用于长文提纲、开头、段落和结尾 CTA" },
  { label: "落地页文案", slug: "landing-copy", detail: "可用于首屏标题、利益点、FAQ 和下单前说明" },
];

const issues: Axis[] = [
  { label: "登录不了", slug: "login-failed", detail: "重点检查邮箱、密码、验证码、浏览器缓存和账号状态" },
  { label: "验证码收不到", slug: "verification-missing", detail: "重点检查邮箱拼写、垃圾箱、收信规则和重发频率" },
  { label: "付款失败", slug: "payment-failed", detail: "重点确认是否扣款、付款通道、账单信息和错误截图" },
  { label: "订阅不同步", slug: "subscription-not-syncing", detail: "重点核对账号邮箱、入口差异、付款凭证和同步等待" },
  { label: "会员没显示", slug: "membership-not-showing", detail: "重点检查当前账号、会员页面、缓存和交付说明" },
  { label: "账号风控", slug: "account-risk", detail: "重点减少异常登录、多人共用和短时间频繁修改资料" },
  { label: "邮箱填错", slug: "wrong-email", detail: "重点整理订单、付款记录、填写邮箱和售后沟通材料" },
  { label: "密码忘记", slug: "password-lost", detail: "重点确认邮箱可用、找回方式和安全信息变更记录" },
  { label: "页面白屏", slug: "blank-page", detail: "重点检查浏览器缓存、插件、网络和登录状态" },
  { label: "App 打不开", slug: "app-not-opening", detail: "重点检查设备、版本、入口、权限和账号状态" },
  { label: "图片生成失败", slug: "image-failed", detail: "重点检查提示词、额度、敏感内容和生成状态" },
  { label: "回答太空", slug: "thin-answer", detail: "重点补充背景、目标、格式、限制和参考材料" },
  { label: "额度不够", slug: "limit-not-enough", detail: "重点规划任务优先级、合并问题和减少无效重试" },
  { label: "续费不确定", slug: "renewal-unclear", detail: "重点查看到期时间、订单记录、账号邮箱和服务说明" },
  { label: "订单没收到", slug: "order-not-delivered", detail: "重点检查邮箱、订单号、交付时间和客服联系方式" },
  { label: "账号怎么保存", slug: "account-save", detail: "重点保存邮箱、订单、交付说明、会员截图和变更记录" },
  { label: "能不能退款", slug: "refund-question", detail: "重点下单前阅读服务规则、交付状态和售后范围" },
  { label: "共享号风险", slug: "shared-risk", detail: "重点关注隐私、额度、登录冲突和责任边界" },
  { label: "独享号选择", slug: "dedicated-choice", detail: "重点比较长期稳定、资料隐私、售后沟通和价格" },
  { label: "开通后不会用", slug: "after-activation-start", detail: "重点完成首次登录、基础测试、资料保存和任务模板" },
];

const competitors: Axis[] = [
  { label: "ChatGPT", slug: "chatgpt", detail: "适合对比写作、通用问答、代码和生态成熟度" },
  { label: "Claude", slug: "claude", detail: "适合对比长文、写作风格、资料处理和改写稳定性" },
  { label: "Gemini", slug: "gemini", detail: "适合对比搜索、学习、资料整理和多模态体验" },
  { label: "DeepSeek", slug: "deepseek", detail: "适合对比中文体验、代码、成本和本地化门槛" },
  { label: "Kimi", slug: "kimi", detail: "适合对比中文长文、资料阅读和内容整理" },
  { label: "豆包", slug: "doubao", detail: "适合对比中文易用性、App 体验和本地化功能" },
  { label: "文心一言", slug: "wenxin", detail: "适合对比中文问答、写作和国内产品生态" },
  { label: "Perplexity", slug: "perplexity", detail: "适合对比搜索、来源展示和资料检索流程" },
  { label: "Copilot", slug: "copilot", detail: "适合对比程序员工作流、编辑器补全和代码解释" },
  { label: "Midjourney", slug: "midjourney", detail: "适合对比图片生成、视觉表现和创意流程" },
  { label: "Notion AI", slug: "notion-ai", detail: "适合对比笔记、文档、知识库和团队协作" },
  { label: "Canva AI", slug: "canva-ai", detail: "适合对比海报、设计模板和视觉内容生成" },
  { label: "Cursor", slug: "cursor", detail: "适合对比代码编辑、项目理解和开发效率" },
  { label: "通义千问", slug: "qwen", detail: "适合对比中文、多模态、国内访问和场景覆盖" },
  { label: "秘塔 AI 搜索", slug: "metaso", detail: "适合对比中文搜索、资料聚合和来源阅读" },
  { label: "Poe", slug: "poe", detail: "适合对比多模型入口、订阅方式和工具组合" },
];

const newsAngles: Axis[] = [
  { label: "Grok 最新动态", slug: "latest-grok-news", detail: "重点看功能变化、订阅影响、入口变化和用户实际价值" },
  { label: "SuperGrok 订阅变化", slug: "supergrok-subscription-news", detail: "重点看额度、价格、适合人群和下单前确认点" },
  { label: "Grok App 新功能", slug: "grok-app-news", detail: "重点看手机端入口、功能展示、订阅同步和设备适配" },
  { label: "Grok 图片能力更新", slug: "grok-image-news", detail: "重点看图片提示词、次数规划、发布用途和版权边界" },
  { label: "Grok 搜索体验变化", slug: "grok-search-news", detail: "重点看来源核对、实时信息、时间线和事实检查" },
  { label: "Grok 账号政策变化", slug: "grok-account-news", detail: "重点看登录验证、账号安全、共享风险和售后资料" },
  { label: "Grok API 动态", slug: "grok-api-news", detail: "重点看开发者入口、调用成本、密钥安全和聊天入口区别" },
  { label: "Grok 多模态能力", slug: "grok-multimodal-news", detail: "重点看图片、文件、搜索和文字工作流如何组合" },
  { label: "Grok 国内使用趋势", slug: "grok-china-trend", detail: "重点看访问、付款、账号服务和中文教程需求" },
  { label: "AI 工具对比趋势", slug: "ai-tool-trend", detail: "重点看 Grok 与其他工具在不同任务上的组合方式" },
];

const promptFormats: Axis[] = [
  { label: "三段式模板", slug: "three-part", detail: "背景、任务、输出格式分开写，适合新手稳定复用" },
  { label: "表格输出模板", slug: "table-output", detail: "适合对比、清单、计划和售后材料整理" },
  { label: "角色设定模板", slug: "role-setting", detail: "适合写作、运营、教学和代码解释" },
  { label: "追问修改模板", slug: "follow-up", detail: "适合把初稿改得更具体、更自然、更贴近目标读者" },
  { label: "事实核对模板", slug: "fact-check", detail: "适合新闻、研究、金融、法律和医学学习边界" },
  { label: "分步骤教程模板", slug: "step-guide", detail: "适合开通、登录、付款、学习和工具教学" },
  { label: "中文润色模板", slug: "chinese-polish", detail: "适合把模板感文字改得更像人工写作" },
  { label: "购买前检查模板", slug: "before-order-check", detail: "适合账号服务、会员开通和售后沟通" },
];

const section = (
  heading: string,
  paragraphs: string[],
  subheading: string,
  subparagraph: string,
): ArticleSection => ({
  heading,
  paragraphs,
  subheading,
  subparagraph,
});

function cleanTitle(title: string) {
  return title.replace(/\s+/g, " ").trim();
}

function pushSpec(specs: MegaSpec[], seen: Set<string>, spec: MegaSpec) {
  if (seen.has(spec.slug) || specs.length >= targetArticleCount) return;
  seen.add(spec.slug);
  specs.push({
    ...spec,
    title: cleanTitle(spec.title),
  });
}

function addActivation(specs: MegaSpec[], seen: Set<string>, count: number) {
  for (let i = 0; specs.length < count; i += 1) {
    const product = products[i % products.length];
    const audience = audiences[Math.floor(i / products.length) % audiences.length];
    const channel = channels[Math.floor(i / (products.length * audiences.length)) % channels.length];
    pushSpec(specs, seen, {
      title: `${product.label}${channel.label}怎么开通？${audience.label}完整流程`,
      slug: `${product.slug}-${channel.slug}-${audience.slug}-activation-guide-2026`,
      category: "开通教程",
      keyword: `${product.label}${channel.label}开通`,
      intent: `搜索这个词的人通常已经准备行动，但还没弄清账号、入口、付款、交付和首次使用之间的顺序。${channel.detail}`,
      audience: `${audience.label}最需要把开通动作拆成小步骤，因为${audience.detail}。`,
      situation: `典型场景是你已经决定试用或购买 ${product.label}，但不知道先看账号、先看付款，还是先看国内使用限制。`,
      value: `${product.detail}。开通后真正有价值的不是“拥有会员”本身，而是能不能把它放进每天的写作、学习、代码或资料整理流程。`,
      obstacle: "开通类问题最容易因为急着下单而忽略邮箱、账号类型、售后范围和使用限制。",
      steps: ["确认自己要解决的主要任务", "核对账号邮箱和常用设备", "阅读服务说明中的交付与售后规则", "完成首次登录后先做基础功能测试"],
      cautions: ["不要只看价格就下单", "不要填临时邮箱或陌生邮箱", "不要在未确认扣款状态时重复付款"],
      kind: "activation",
    });
  }
}

function addBenefits(specs: MegaSpec[], seen: Set<string>, end: number) {
  for (let i = 0; specs.length < end; i += 1) {
    const product = products[i % products.length];
    const task = tasks[Math.floor(i / products.length) % tasks.length];
    const audience = audiences[Math.floor(i / (products.length * tasks.length)) % audiences.length];
    pushSpec(specs, seen, {
      title: `${product.label}开通后有什么用？${task.label}场景说明`,
      slug: `${product.slug}-${task.slug}-benefits-for-${audience.slug}`,
      category: "功能用途",
      keyword: `${product.label}开通后有什么用`,
      intent: `用户想判断开通之后能不能解决真实任务，而不是只看功能名。${task.detail}`,
      audience: `${audience.label}会更关心投入之后是否能节省时间、减少重复沟通，或提升内容和资料处理效率。`,
      situation: `典型场景是你已经知道 ${product.label}，但还在犹豫它对“${task.label}”是否真的有帮助。`,
      value: `${task.detail}。如果这个任务每周都会出现，开通价值就更容易被感知；如果只是偶尔体验，先看教程更稳。`,
      obstacle: "很多人把开通理解成一次消费，却没有提前设计自己的使用流程，结果很快觉得用不上。",
      steps: ["列出每周最常见的三个任务", "用 Grok 测试一次真实材料", "记录输出能否减少你的工作量", "再决定是否需要更高阶账号服务"],
      cautions: ["不要把 AI 输出直接当最终结论", "不要上传敏感资料", "不要为了短期好奇购买超出频率的方案"],
      kind: "benefit",
    });
  }
}

function addTutorials(specs: MegaSpec[], seen: Set<string>, end: number) {
  for (let i = 0; specs.length < end; i += 1) {
    const task = tasks[i % tasks.length];
    const audience = audiences[Math.floor(i / tasks.length) % audiences.length];
    const channel = channels[Math.floor(i / (tasks.length * audiences.length)) % channels.length];
    pushSpec(specs, seen, {
      title: `Grok 怎么做${task.label}？${audience.label}实用教程`,
      slug: `grok-${task.slug}-${audience.slug}-${channel.slug}-tutorial`,
      category: "教学教程",
      keyword: `Grok ${task.label}教程`,
      intent: `用户已经有一个明确任务，想知道如何把 Grok 用到具体步骤里。${task.detail}`,
      audience: `${audience.label}适合先从一个真实小任务开始，而不是一次性要求 Grok 完成所有工作。`,
      situation: `典型场景是你手里有材料、问题或目标，希望 Grok 帮你拆解、整理、改写或生成下一步。`,
      value: `${task.detail}。教程的关键不是多问几句，而是把背景、限制、输出格式和检查标准说清楚。`,
      obstacle: "新手常见问题是提示词太短、目标太宽，导致回答看起来完整但缺少可执行细节。",
      steps: ["准备真实材料和目标", "写清楚受众、格式和限制", "先让 Grok 输出提纲或清单", "人工核对后再要求扩写或修改"],
      cautions: ["不要一次塞入过多目标", "不要忽略事实核对", "不要把初稿直接发布或交付"],
      kind: "tutorial",
    });
  }
}

function addAccountIssues(specs: MegaSpec[], seen: Set<string>, end: number) {
  for (let i = 0; specs.length < end; i += 1) {
    const issue = issues[i % issues.length];
    const product = products[Math.floor(i / issues.length) % products.length];
    const audience = audiences[Math.floor(i / (issues.length * products.length)) % audiences.length];
    pushSpec(specs, seen, {
      title: `${product.label}${issue.label}怎么办？${audience.label}排查指南`,
      slug: `${product.slug}-${issue.slug}-${audience.slug}-fix-guide`,
      category: "账号付款",
      keyword: `${product.label}${issue.label}`,
      intent: `用户遇到的是具体故障，希望先知道问题属于账号、付款、登录、缓存还是售后沟通。${issue.detail}`,
      audience: `${audience.label}遇到这类问题时，最重要的是先保存证据，再按顺序排查。`,
      situation: `典型场景是你已经尝试登录、付款或使用 ${product.label}，但页面提示、订单状态或会员显示与预期不一致。`,
      value: `${issue.detail}。排查的目标不是马上重复操作，而是用最少步骤确认问题来源。`,
      obstacle: "很多账号付款问题会被反复尝试放大，尤其是连续输入密码、重复付款、频繁换设备或删除凭证。",
      steps: ["截图完整错误提示", "核对账号邮箱、订单和付款记录", "检查浏览器、设备和入口是否一致", "整理时间线后联系售后"],
      cautions: ["不要重复付款", "不要泄露密码和验证码", "不要只发一句用不了"],
      kind: "account",
    });
  }
}

function addPrompts(specs: MegaSpec[], seen: Set<string>, end: number) {
  for (let i = 0; specs.length < end; i += 1) {
    const task = tasks[i % tasks.length];
    const format = promptFormats[Math.floor(i / tasks.length) % promptFormats.length];
    const audience = audiences[Math.floor(i / (tasks.length * promptFormats.length)) % audiences.length];
    pushSpec(specs, seen, {
      title: `Grok ${task.label}提示词怎么写？${format.label}示例`,
      slug: `grok-${task.slug}-${format.slug}-prompt-for-${audience.slug}`,
      category: "提示词",
      keyword: `Grok ${task.label}提示词`,
      intent: `用户想要可直接套用的提示词结构，解决回答太空、格式不对或修改困难的问题。${format.detail}`,
      audience: `${audience.label}可以先把常见任务整理成固定模板，再根据材料替换变量。`,
      situation: `典型场景是你想让 Grok 输出“${task.label}”，但第一次回答太泛，想提高可控性和完成度。`,
      value: `${task.detail}。提示词写得好，能减少无效追问，也能让回答更像你的真实工作流。`,
      obstacle: "提示词常见问题是缺少背景、受众、输出格式、长度限制和检查标准。",
      steps: ["写明角色和任务背景", "给出材料和限制", "指定输出结构和语气", "要求 Grok 自检并列出可修改点"],
      cautions: ["不要只写一句帮我做", "不要要求一次生成最终稿", "不要跳过人工复核"],
      kind: "prompt",
    });
  }
}

function addNews(specs: MegaSpec[], seen: Set<string>, end: number) {
  for (let i = 0; specs.length < end; i += 1) {
    const angle = newsAngles[i % newsAngles.length];
    const audience = audiences[Math.floor(i / newsAngles.length) % audiences.length];
    const task = tasks[Math.floor(i / (newsAngles.length * audiences.length)) % tasks.length];
    pushSpec(specs, seen, {
      title: `${angle.label}怎么看？${audience.label}新闻解读`,
      slug: `${angle.slug}-${audience.slug}-${task.slug}-news-analysis`,
      category: "新闻解读",
      keyword: `${angle.label}`,
      intent: `用户想跟进 Grok 相关消息，但更关心这些变化是否影响账号、订阅、功能和日常任务。${angle.detail}`,
      audience: `${audience.label}看新闻时不应只看标题，要把动态和自己的任务频率联系起来。`,
      situation: `典型场景是你看到 Grok 或 SuperGrok 的功能、订阅、App 或模型相关消息，想判断是否需要开通、续费或改变使用方式。`,
      value: `${angle.detail}。对“${task.label}”用户来说，动态的价值取决于它是否改变工作流，而不是名称听起来是否新。`,
      obstacle: "新闻类内容容易过度解读，尤其是未核对来源、未看日期、未区分传闻和已确认信息时。",
      steps: ["先确认消息来源和发布日期", "判断影响的是功能、入口还是订阅", "用一个真实任务测试变化", "再决定是否开通或调整账号服务"],
      cautions: ["不要只看转述标题", "不要把传闻当成确定规则", "不要因为新闻热度冲动下单"],
      kind: "news",
    });
  }
}

function addComparisons(specs: MegaSpec[], seen: Set<string>, end: number) {
  for (let i = 0; specs.length < end; i += 1) {
    const competitor = competitors[i % competitors.length];
    const task = tasks[Math.floor(i / competitors.length) % tasks.length];
    const audience = audiences[Math.floor(i / (competitors.length * tasks.length)) % audiences.length];
    pushSpec(specs, seen, {
      title: `Grok 和 ${competitor.label} 哪个更适合${task.label}？`,
      slug: `grok-vs-${competitor.slug}-${task.slug}-${audience.slug}`,
      category: "对比评测",
      keyword: `Grok 和 ${competitor.label} 对比`,
      intent: `用户想做工具选择，但真正需要比较的是任务类型、使用成本、输出风格和访问门槛。${competitor.detail}`,
      audience: `${audience.label}更适合用同一组真实任务做测试，而不是只看别人一句评价。`,
      situation: `典型场景是你已经会用一个 AI 工具，但想知道 Grok 在“${task.label}”上是否值得补充。`,
      value: `${task.detail}。如果 Grok 在你的主要任务里能减少资料整理和反复修改，它就有补充价值。`,
      obstacle: "对比文章最容易变成排名，但工具没有绝对第一，只有是否适合你的使用流程。",
      steps: ["准备三组真实任务", "分别测试输出质量和修改效率", "比较账号成本和使用门槛", "确定主工具和辅助工具"],
      cautions: ["不要只看单次回答", "不要忽略中文体验和来源核对", "不要把工具对比当成购买承诺"],
      kind: "compare",
    });
  }
}

function addFaqs(specs: MegaSpec[], seen: Set<string>, end: number) {
  for (let i = 0; specs.length < end; i += 1) {
    const issue = issues[i % issues.length];
    const task = tasks[Math.floor(i / issues.length) % tasks.length];
    const audience = audiences[Math.floor(i / (issues.length * tasks.length)) % audiences.length];
    pushSpec(specs, seen, {
      title: `Grok ${issue.label}常见问题：${task.label}用户 FAQ`,
      slug: `grok-${issue.slug}-${task.slug}-${audience.slug}-faq`,
      category: "长尾 FAQ",
      keyword: `Grok ${issue.label} FAQ`,
      intent: `用户希望快速知道原因、处理顺序、是否需要联系客服，以及哪些材料要提前准备。${issue.detail}`,
      audience: `${audience.label}看 FAQ 时要先定位问题类别，再进入具体教程。`,
      situation: `典型场景是你在使用 Grok 处理“${task.label}”时突然遇到账号、付款、额度或页面异常。`,
      value: `${issue.detail}。FAQ 的价值是帮你快速分流问题，不是替代详细排查。`,
      obstacle: "FAQ 读得太快容易忽略前提条件，不同账号类型、入口和付款状态可能对应不同处理方式。",
      steps: ["先确认问题发生在哪一步", "保存错误提示和账号信息", "按账号、付款、页面、额度分类处理", "必要时带材料联系售后"],
      cautions: ["不要把 FAQ 当成个案保证", "不要重复提交同一操作", "不要忽略订单和截图"],
      kind: "faq",
    });
  }
}

function addSafety(specs: MegaSpec[], seen: Set<string>, end: number) {
  for (let i = 0; specs.length < end; i += 1) {
    const audience = audiences[i % audiences.length];
    const task = tasks[Math.floor(i / audiences.length) % tasks.length];
    const issue = issues[Math.floor(i / (audiences.length * tasks.length)) % issues.length];
    pushSpec(specs, seen, {
      title: `Grok ${task.label}安全吗？${audience.label}使用边界`,
      slug: `grok-${task.slug}-safety-for-${audience.slug}-${issue.slug}`,
      category: "安全边界",
      keyword: `Grok ${task.label}安全`,
      intent: `用户想确认哪些内容可以交给 Grok，哪些资料应该脱敏，哪些结论不能直接使用。${task.detail}`,
      audience: `${audience.label}尤其需要把效率和责任边界分开，避免把 AI 辅助误解成最终判断。`,
      situation: `典型场景是你想用 Grok 处理“${task.label}”，但资料里可能包含隐私、账号、订单、客户或内部信息。`,
      value: `${task.detail}。安全使用并不影响效率，反而能让账号和内容流程更稳定。`,
      obstacle: "最大的风险不是提问本身，而是无意识复制敏感内容、泄露账号凭证或直接发布未核实结论。",
      steps: ["上传前删除敏感信息", "限定任务只做摘要或草稿", "对关键事实进行人工核对", "保存账号和订单材料但不要泄露密码验证码"],
      cautions: ["不要上传密码、验证码和密钥", "不要处理未经授权的隐私资料", "不要把 AI 输出当作专业结论"],
      kind: "safety",
    });
  }
}

function buildSpecs() {
  const specs: MegaSpec[] = [];
  const seen = new Set<string>();
  addActivation(specs, seen, 170);
  addBenefits(specs, seen, 320);
  addTutorials(specs, seen, 470);
  addAccountIssues(specs, seen, 590);
  addPrompts(specs, seen, 700);
  addNews(specs, seen, 790);
  addComparisons(specs, seen, 840);
  addFaqs(specs, seen, 870);
  addSafety(specs, seen, 900);
  return specs;
}

function kindHeading(kind: ArticleKind, keyword: string) {
  const headings: Record<ArticleKind, string> = {
    activation: `${keyword}先看清开通边界`,
    benefit: `${keyword}先看真实用途`,
    tutorial: `${keyword}从一个小任务开始`,
    account: `${keyword}先定位问题来源`,
    prompt: `${keyword}不要只套一句模板`,
    news: `${keyword}先区分消息和行动`,
    compare: `${keyword}先回到自己的任务`,
    faq: `${keyword}先用 FAQ 分流问题`,
    safety: `${keyword}先确认安全边界`,
  };
  return headings[kind];
}

function makeContent(spec: MegaSpec): ArticleSection[] {
  const stepText = spec.steps.map((step, index) => `${index + 1}. ${step}`).join("；");
  const cautionText = spec.cautions.join("；");

  return [
    section(
      kindHeading(spec.kind, spec.keyword),
      [
        `搜索“${spec.keyword}”的人，通常不是想看一句泛泛结论，而是希望知道自己下一步该做什么。${spec.intent} 这篇内容会把问题拆成需求判断、准备材料、操作流程、风险边界和购买前确认五个部分，方便你按顺序处理。`,
        `${spec.audience}${spec.obstacle} 所以第一步不是马上开通、刷新或重复付款，而是先确认自己的使用目标、当前账号状态和能否提供必要截图。信息越清楚，后面的排查和下单越稳。`,
      ],
      "不要先被功能名带着走",
      `${spec.situation} 在这个场景里，最有用的做法是先用一个真实任务测试，而不是只看宣传词或别人的单次体验。`,
    ),
    section(
      "开通或使用前要准备什么",
      [
        `建议先准备常用邮箱、固定设备、浏览器、订单联系方式和截图工具。如果已经有账号，还要确认会员状态、登录入口和近期是否修改过安全信息；如果还没有账号，则先看账号类型、交付方式和售后范围。`,
        `${spec.value} 但是否值得开通，取决于它是不是高频任务。每天都要写作、学习、代码、资料整理或搜索的人，通常更容易感受到 Grok / SuperGrok 的价值；只是偶尔尝鲜的人，可以先看教程和 FAQ。`,
      ],
      "先写一个使用目标",
      "例如“我每周要写三篇文章”“我要用它排查代码”“我要总结课程资料”。目标写清楚后，才知道该看普通 Grok、SuperGrok，还是账号服务。",
    ),
    section(
      "推荐操作流程",
      [
        `可以按这个顺序来：${stepText}。每一步完成后都停一下，看结果是否符合预期。页面没响应、邮箱没收到、付款状态不明或会员没显示时，不要连续重复操作。`,
        `如果是开通类问题，重点核对邮箱、付款、交付和首次登录；如果是使用类问题，重点核对提示词、素材、输出格式和事实检查；如果是新闻或对比类问题，重点核对来源、日期和真实任务测试。`,
      ],
      "遇到异常先记录",
      "记录时间、账号邮箱、入口、页面提示、订单号和截图。后续无论自己排查还是联系售后，这些信息都比一句“用不了”更有用。",
    ),
    section(
      "开通后有什么用",
      [
        `开通后的价值不是多一个按钮，而是能把 Grok 放进自己的流程：先让它整理资料，再让它生成结构，再用追问修改细节，最后由你进行事实核对和发布判断。这样用起来，才不容易变成模板文字。`,
        `围绕“${spec.keyword}”，可以先做三类任务：一是把复杂问题拆成清单，二是把资料整理成提纲或表格，三是把初稿改成更适合中文用户阅读的表达。高频用户再考虑额度、续费和账号稳定性。`,
      ],
      "不要忽视人工判断",
      "涉及账号安全、付款、隐私、法律、医学、金融或正式发布内容时，都需要人工复核。AI 可以提高速度，但不应该替你承担责任。",
    ),
    section(
      "购买前和售后提醒",
      [
        `常见注意事项包括：${cautionText}。下单前要确认账号类型、交付时间、使用限制、售后范围和联系方式。购买后先完成基础登录和功能测试，再进入高频使用。`,
        `如果你已经确认需要账号服务或开通协助，可以通过页面 CTA 前往 ${siteConfig.serviceName} 查看说明。进入服务站后，先核对商品描述、交付时间和售后规则，再根据自己的使用频率决定是否下单。`,
      ],
      "本站定位",
      "本站是第三方教程与服务说明站，内容用于帮助你理解 Grok / SuperGrok 的使用流程、购买前准备和常见问题，不把任何具体账号结果说成固定承诺。",
    ),
  ];
}

function makeFaqs(spec: MegaSpec): ArticleFAQ[] {
  return [
    {
      question: `${spec.keyword}适合新手吗？`,
      answer: `适合，但建议按步骤处理。先确认目标和账号状态，再按“${spec.steps[0]}、${spec.steps[1]}”的顺序操作，不要在状态不明时重复付款或频繁换设备。`,
    },
    {
      question: `${spec.keyword}开通后主要有什么用？`,
      answer: `${spec.value} 具体价值取决于你的使用频率和任务类型，高频写作、学习、代码、资料整理和搜索用户更容易感受到差异。`,
    },
    {
      question: "需要账号服务时怎么准备材料？",
      answer: "建议提前保存订单号、账号邮箱、付款记录、会员页面截图和错误提示截图。资料完整时，售后沟通会更快定位问题来源。",
    },
  ];
}

function canonicalRelated(spec: MegaSpec) {
  const base = {
    activation: ["how-to-buy-supergrok-china", "grok-order-before-checklist", "after-buying-grok-how-to-start"],
    benefit: ["grok-membership-worth-it", "supergrok-vs-grok", "grok-prompt-guide"],
    tutorial: ["grok-prompt-guide", "does-grok-support-chinese", "grok-common-questions"],
    account: ["grok-login-not-working", "grok-payment-failed", "grok-after-sale-guide"],
    prompt: ["grok-prompt-guide", "grok-prompt-mistakes", "grok-output-not-good"],
    news: ["grok-web-search", "grok-hallucination-check", "grok-china-guide-2026"],
    compare: ["grok-vs-chatgpt", "grok-vs-claude-writing", "grok-vs-gemini-search-learning"],
    faq: ["grok-common-questions", "grok-china-buying-full-faq", "grok-after-sale-guide"],
    safety: ["grok-privacy-guide", "grok-account-security-checklist", "grok-hallucination-check"],
  } satisfies Record<ArticleKind, string[]>;
  return base[spec.kind];
}

const megaSpecs = buildSpecs();

export const megaArticles: Article[] = megaSpecs.map((spec, index) => {
  const nearby = [megaSpecs[index + 1]?.slug, megaSpecs[index + 7]?.slug].filter((slug): slug is string => Boolean(slug));
  return {
    title: spec.title,
    slug: spec.slug,
    category: spec.category,
    excerpt: `围绕“${spec.keyword}”整理的中文教程，覆盖搜索意图、操作步骤、开通用途、常见风险和购买前确认。`,
    seoTitle: spec.title,
    seoDescription: `${spec.keyword}中文说明，适合${spec.audience.replace(/[。？?！!]+$/g, "")}，包含开通流程、使用场景、注意事项、FAQ 和账号服务提醒。`,
    date: today,
    content: makeContent(spec),
    faqs: makeFaqs(spec),
    relatedArticles: [...nearby, ...canonicalRelated(spec)].slice(0, 3),
  };
});

if (megaArticles.length !== targetArticleCount) {
  throw new Error(`Expected ${targetArticleCount} mega articles, got ${megaArticles.length}`);
}
