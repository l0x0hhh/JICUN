// 暨存官网的双语文案。示例记录与 Android 实际运行截图对应，苹果入口按发布状态显示。
export type Lang = 'zh' | 'en'

const zh = {
  meta: { htmlLang: 'zh-CN', title: '暨存｜把每一份努力存下来' },
  skip: '跳到正文', home: '暨存首页', menu: '菜单', close: '关闭', language: '切换语言',
  preview: '功能演示', privacy: '数据与隐私', download: '获取应用', explore: '向下探索',
  title: ['把每一份', '努力存下来'],
  intro: '拍下证书，自动识别，按学年整理综测材料',
  android: '下载 Android 版', gate: '蓝天下的暨南大学白色校门',
  guide: '从拍摄到导出',
  steps: [
    { name: '拍摄', title: '拿到证书，随手一拍', text: '打开暨存就能拍照，也可以从相册选图。证书有好几页？放进同一条记录就好', alt: '拍摄首页的相机按钮和相册入口' },
    { name: '识别', title: '自动填写，核对后保存', text: '手机离线识别中文证书，尝试填入名称、日期和五育分类。识别时也能手填，改过的内容会保留', alt: '新增记录页已识别数学建模竞赛，提示核对五项信息' },
    { name: '归档', title: '按学年回看成果', text: '切换学年，查看德、智、体、美、劳五类成果。点开任意一条，就能回看当时的证明材料', alt: '成果页按学年汇总三条记录，涵盖智育、体育和美育' },
    { name: '导出', title: '填报时，打包带走', text: '先检查缺漏，再按学年导出 ZIP。照片按五育分好文件夹，还附上一份填报核对清单', alt: '导出页显示三条记录和三张照片已打包，可以分享材料包' },
  ],
  zoom: '查看大图', capture: 'Android 实际运行截图，内容为演示数据',
  campus: {
    alt: '从空中俯瞰暨南大学霍英东体育馆和门前广场', location: '暨南大学 · 霍英东体育馆',
    title: ['四月的运动会，', '九月也找得到'],
    text: '记得比赛，却想不起照片存在哪？打开「记录」，搜“运动会”或按体育筛选，就能找到奖状和当时写下的备注',
    button: '查看记录页', records: '三条记录中包含春季田径运动会，顶部提供关键词搜索和五育筛选',
  },
  safety: {
    title: ['材料留在手机里，', '换机也能带走'], more: '查看数据处理说明',
    local: '无需注册，记录和照片保存在手机上。换手机前，记得把所有学年的资料备份到安全的位置',
    topics: [
      { title: '证书照片会上传吗？', text: '暨存不会上传证书。照片副本保存在应用私有空间，中文识别在本机完成。应用联网检查和下载更新，识别组件 ML Kit 会向 Google 发送性能和使用统计' },
      { title: '换手机时怎么恢复记录？', text: '在「导出」里打开「备份与恢复」，创建 .jicun 文件并妥善保存在应用外。新手机上选择该文件，预览后恢复。备份含原图和备注，文件未加密，请勿随意分享' },
      { title: '填报用的 ZIP 能当备份吗？', text: '不能。ZIP 里只有整理后的照片和核对清单，无法恢复记录。卸载应用或清除数据前，请先单独备份，并保留证书原件' },
    ],
    button: '查看备份入口', backup: '导出页的备份与恢复窗口，提示备份文件未加密',
  },
  install: '下载暨存', androidNote: 'Android 8.0 及以上 · 免费使用', androidText: '直接下载安装包。更新时覆盖安装，保留已有记录',
  ios: {
    action: '加入 iPhone 内测', pendingAction: '查看 iPhone 版', privacy: 'iPhone 版隐私说明',
    status: { preparing: '内测准备中', available: 'TestFlight 内测已开放', expired: '本轮内测已结束', unavailable: '内测暂未开放' },
    description: {
      preparing: '正在准备 iPhone 版，开放后可在这里通过 TestFlight 安装',
      available: '先在 iPhone 上安装 TestFlight，再通过下方邀请加入暨存内测',
      expired: '请妥善保留设备上的材料，下一轮开放时这里会恢复邀请入口',
      unavailable: '当前没有可用的公开邀请，请稍后再来查看',
    },
  },
  license: '开源许可', independent: '暨存是个人独立项目，与任何学校或教育机构均无隶属关系',
}

export type Copy = typeof zh

const en: Copy = {
  meta: { htmlLang: 'en', title: 'JICUN | Keep track of your achievements' },
  skip: 'Skip to content', home: 'JICUN home', menu: 'Menu', close: 'Close', language: 'Language',
  preview: 'How it works', privacy: 'Privacy', download: 'Get the app', explore: 'Explore',
  title: ['Keep every ', 'achievement'],
  intro: 'Scan certificates and organize your records by academic year',
  android: 'Download for Android', gate: 'The white arch of Jinan University against a blue sky',
  guide: 'From photo to ZIP',
  steps: [
    { name: 'Capture', title: 'Start with a photo', text: 'Take a picture or choose one from your gallery. Keep every page of a certificate in the same record', alt: 'Camera button and gallery shortcut on the home screen' },
    { name: 'Scan', title: 'Review the details', text: 'Scan Chinese certificates offline to suggest a name, date and category. Keep typing while it scans. Your edits stay in place', alt: 'Five suggested fields for a mathematical modeling contest await review' },
    { name: 'Organize', title: 'See your year at a glance', text: 'Switch academic years to explore five categories of achievement. Open a record to see its supporting documents', alt: 'Yearly overview of three achievements in three categories' },
    { name: 'Export', title: 'Pack your documents', text: 'Check for missing details, then export a ZIP for the year with photos grouped by category and a checklist for submission', alt: 'Export screen with three records and three photos ready to share' },
  ],
  zoom: 'Enlarge', capture: 'Android screenshots with sample data · App interface in Chinese',
  campus: {
    alt: 'An aerial view of the Henry Fok Gymnasium at Jinan University', location: 'Jinan University · Henry Fok Gymnasium',
    title: ['April’s race,', 'found in September'],
    text: 'Remember the event but forgot where you saved the photo? Search by name or filter by sports to find the certificate and your notes together',
    button: 'See the records screen', records: 'Search field and category filters above three records including the spring sports meet',
  },
  safety: {
    title: ['Your records,', 'on your phone'], more: 'Read about data handling',
    local: 'Records and photos stay on your phone. No account needed. Before switching devices, save a backup of all academic years somewhere safe',
    topics: [
      { title: 'Are my certificates uploaded?', text: 'JICUN keeps copies in private app storage and recognizes Chinese text on your device. It goes online to check for updates and download them. ML Kit sends usage and performance statistics to Google' },
      { title: 'How do I move to a new phone?', text: 'Open Backup and Restore under Export. Save a .jicun file outside the app, then preview and restore it on your new phone. Backups include original photos and notes and are unencrypted. Keep them private' },
      { title: 'Can I restore records from a ZIP?', text: 'No. A ZIP contains organized photos and a checklist only. Create a separate backup before uninstalling or clearing app data, and keep your original certificates' },
    ],
    button: 'See backup options', backup: 'Backup and restore dialog with a warning about unencrypted backups',
  },
  install: 'Get JICUN', androidNote: 'Android 8.0+ · Free', androidText: 'Install the APK directly. To keep your records, update over your existing installation',
  ios: {
    action: 'Join the iPhone beta', pendingAction: 'iPhone version', privacy: 'iPhone privacy policy',
    status: { preparing: 'Beta in preparation', available: 'TestFlight beta open', expired: 'Beta ended', unavailable: 'Beta unavailable' },
    description: {
      preparing: 'The iPhone version is in development. A TestFlight invitation will appear here when the beta opens',
      available: 'Install TestFlight on your iPhone, then use the invitation below to join the JICUN beta',
      expired: 'Keep your records safe on your device until the next beta invitation is available',
      unavailable: 'There is no public invitation available right now. Please check back later',
    },
  },
  license: 'License', independent: 'JICUN is an independent project with no affiliation to any school or educational institution',
}

export const dict: Record<Lang, Copy> = { zh, en }
