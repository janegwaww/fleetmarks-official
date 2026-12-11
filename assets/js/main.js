(() => {
  const STORAGE_KEY = "fleetmarks_lang";

  const TRANSLATIONS = {
    en: {
      // Meta titles
      "meta.homeTitle": "FleetMarks — Visual Bookmark Manager & Knowledge Graph for Chrome",
      "meta.helpTitle": "Help & User Guide — FleetMarks",
      "meta.notFoundTitle": "Page Not Found — FleetMarks",

      // Navigation
      "nav.advantages": "Advantages",
      "nav.howItWorks": "How It Works",
      "nav.privacy": "Privacy",
      "nav.faq": "FAQ",
      "nav.help": "Help Guide",
      "nav.webstore": "Chrome Web Store",
      "nav.menuLabel": "Toggle navigation menu",

      // Hero
      "hero.badge": "Chrome Extension · Local-First Bookmark Graph",
      "hero.titlePrefix": "Organize bookmarks as a",
      "hero.titleHighlight": "living visual graph",
      "hero.subtitle":
        "Save any page in one click, organize with effortless tags, search instantly, and explore how your bookmarks connect — all kept safely in your browser.",
      "hero.ctaWebstore": "Add to Chrome",
      "hero.ctaGuide": "Read the 4-Step Guide",
      "hero.ctaFeatures": "Explore Features",
      "hero.showcaseAlt": "FleetMarks Bookmark Graph workspace showing connected tag hubs and node inspector",
      "hero.showcaseCaption": "FleetMarks Bookmark Graph — switch between Graph & List views and inspect linked clusters",
      "hero.legendPath": "Selected path",
      "hero.legendHub": "Tag hub",
      "hero.legendLocal": "Stored locally in Chrome",

      // Advantages section
      "adv.eyebrow": "Why FleetMarks",
      "adv.title": "Designed for speed, privacy, and clarity",
      "adv.subtitle":
        "Replace messy nested folders with a lightweight toolbar workflow and an intuitive graph that grows with your research.",
      "adv.1.tag": "01 · EFFORTLESS WORKFLOW",
      "adv.1.title": "Easy to Use",
      "adv.1.desc":
        "Click the FleetMarks toolbar icon to save the current tab immediately. Add or remove tags, pick suggested tags, or open your graph directly from the popup.",
      "adv.1.alt": "FleetMarks popup saving a page with one click and quick tag pills",
      "adv.2.tag": "02 · LOCAL-FIRST PRIVACY",
      "adv.2.title": "Data Security First",
      "adv.2.desc":
        "Your bookmarks stay strictly in your own browser storage. No forced cloud account, no third-party tracking, and one-click export whenever you want a backup.",
      "adv.2.alt": "Shield and lock representing FleetMarks local-first bookmark security",
      "adv.3.tag": "03 · VISUAL DISCOVERY",
      "adv.3.title": "Intuitive Bookmark Graph",
      "adv.3.desc":
        "Visualize bookmarks across tag hubs, trace connected clusters, switch seamlessly between Graph and List views, and inspect full details in the side panel.",
      "adv.3.alt": "FleetMarks interactive bookmark graph showing clusters, tag sidebar, and node inspector",

      // Workflow section
      "flow.eyebrow": "How It Works",
      "flow.title": "Four simple capabilities, zero friction",
      "flow.subtitle":
        "From saving a link to navigating your entire knowledge map, every action takes just a second.",
      "flow.step1.title": "1. Click Icon to Save",
      "flow.step1.short": "Capture the active browser tab with a single toolbar click.",
      "flow.step1.caption": "Click the pinned FleetMarks icon in Chrome's toolbar to bookmark any page immediately.",
      "flow.step1.alt": "Clicking the FleetMarks icon in the Chrome toolbar",
      "flow.step2.title": "2. Add Tags in Popup",
      "flow.step2.short": "Type to filter or press Enter to create tags, or click suggested tags.",
      "flow.step2.caption": "Assign multiple tags in seconds — filter existing tags, press Enter to create new ones, or click suggested tags.",
      "flow.step2.alt": "Adding and selecting tags inside the FleetMarks extension popup",
      "flow.step3.title": "3. Search Saved Bookmarks",
      "flow.step3.short": "Find any saved page fast by title, domain, or tag.",
      "flow.step3.caption": "Open the search panel to filter saved bookmarks instantaneously by title, URL domain, or assigned tags.",
      "flow.step3.alt": "Searching saved bookmarks in the FleetMarks quick search panel",
      "flow.step4.title": "4. Open Bookmark Graph",
      "flow.step4.short": "Launch the interactive graph to explore linked nodes and tag clusters.",
      "flow.step4.caption": "Click Open Graph in the popup to jump straight into your interactive Bookmark Graph workspace.",
      "flow.step4.alt": "Clicking the Open Graph button inside the FleetMarks popup",
      "flow.prev": "Previous",
      "flow.next": "Next",
      "flow.fullGuide": "Open detailed Help Guide →",

      // Highlights / Privacy Strip
      "hl.eyebrow": "Built for Real Work",
      "hl.title": "Everything you need, nothing in your way",
      "hl.subtitle": "Clean Chrome Manifest V3 architecture tailored for developers, researchers, and everyday readers.",
      "hl.1.title": "Zero Account Lock-In",
      "hl.1.desc": "Start using FleetMarks immediately after installing — no sign-up walls or subscriptions.",
      "hl.2.title": "Multi-Tag Organization",
      "hl.2.desc": "Unlike rigid bookmark folders, one bookmark can belong to multiple overlapping tags at once.",
      "hl.3.title": "Graph & List Views",
      "hl.3.desc": "Switch effortlessly between spatial cluster exploration and a fast searchable list.",
      "hl.4.title": "One-Click Export",
      "hl.4.desc": "Export your bookmarks anytime from the graph workspace so your data is always portable.",

      // FAQ
      "faq.eyebrow": "FAQ",
      "faq.title": "Frequently Asked Questions",
      "faq.subtitle": "Quick answers about how FleetMarks stores data, organizes tags, and works in Chrome.",
      "faq.1.q": "Where are my bookmarks stored?",
      "faq.1.a":
        "FleetMarks stores your bookmarks and tags locally inside your browser. Your browsing data is never uploaded to external servers, and you can export your bookmarks at any time.",
      "faq.2.q": "How is tagging better than traditional bookmark folders?",
      "faq.2.a":
        "Folders force every link into a single rigid path. With FleetMarks tags, a resource like a React repository can carry both Front-end and OpenSource tags and appear in both graph clusters simultaneously.",
      "faq.3.q": "How do I open the Bookmark Graph?",
      "faq.3.a":
        "Click the FleetMarks icon in the Chrome toolbar and select the blue Open Graph button at the bottom of the popup. You can also inspect any node, filter by tag group, or toggle to List view inside the workspace.",
      "faq.4.q": "Can I remove a saved page or edit its tags later?",
      "faq.4.a":
        "Yes. Re-open the popup on any saved page to click Remove, remove a tag chip with its × button, add new tags, or edit tags directly inside the Bookmark Graph Node Inspector.",

      // CTA
      "cta.title": "Ready to map your bookmarks?",
      "cta.desc":
        "Install FleetMarks from the Chrome Web Store or explore the full illustrated Help Guide.",
      "cta.btnWebstore": "Install from Chrome Web Store",
      "cta.btnHelp": "View Help Guide",

      // Footer
      "footer.tagline": "Visual bookmark manager and knowledge graph for Chrome.",
      "footer.home": "Home",
      "footer.help": "Help Guide",
      "footer.webstore": "Chrome Web Store",
      "footer.github": "GitHub",
      "footer.license": "MIT License",
      "footer.copyright": "© 2023–2026 JaneGwaww · FleetMarks",

      // Help Page
      "help.breadcrumbHome": "Home",
      "help.breadcrumbHelp": "Help Guide",
      "help.title": "FleetMarks Help & User Guide",
      "help.subtitle":
        "Step-by-step illustrated walkthrough covering saving pages, tagging, fast bookmark search, and exploring your Bookmark Graph.",
      "help.toc1": "1. Save Pages",
      "help.toc2": "2. Manage Tags",
      "help.toc3": "3. Search Bookmarks",
      "help.toc4": "4. Bookmark Graph",
      "help.toc5": "Core Advantages",
      "help.toc6": "FAQ",
      "help.viewFull": "View full scene ↗",
      "help.clickZoom": "Click image to zoom",

      "help.s1.pill": "Step 01",
      "help.s1.title": "Click the FleetMarks Icon to Save",
      "help.s1.desc":
        "Pin FleetMarks to your Chrome toolbar so it is always one click away while you browse.",
      "help.s1.b1": "Open Chrome's Extensions puzzle menu and pin FleetMarks to the toolbar.",
      "help.s1.b2": "Click the FleetMarks icon on any webpage to save it automatically.",
      "help.s1.b3": "A green confirmation bar (“Saved to FleetMarks!”) appears with an instant Remove option if you clicked by mistake.",
      "help.s1.alt": "Close-up of clicking the FleetMarks toolbar icon in Chrome",

      "help.s2.pill": "Step 02",
      "help.s2.title": "Add & Organize Tags in the Popup",
      "help.s2.desc":
        "Categorize saved pages in seconds using flexible multi-tags instead of deeply nested folders.",
      "help.s2.b1": "Type in the tag box to filter existing tags or press Enter to create a new tag.",
      "help.s2.b2": "Click any pill under Suggested tags (such as Books, Document, OpenSource, Work) to attach it in one click.",
      "help.s2.b3": "Click the × on any active blue tag chip to detach it immediately.",
      "help.s2.alt": "Close-up of tag input and suggested tags in the FleetMarks popup",

      "help.s3.pill": "Step 03",
      "help.s3.title": "Search Saved Bookmarks Instantly",
      "help.s3.desc":
        "Locate any previously saved documentation, article, or tool without hunting through folder trees.",
      "help.s3.b1": "Open the FleetMarks search panel to browse recent and saved links.",
      "help.s3.b2": "Type keywords matching a page title, domain (e.g. developer.mozilla.org), or tag.",
      "help.s3.b3": "Click any result to jump straight to the bookmarked page.",
      "help.s3.alt": "Close-up of the FleetMarks quick search bookmarks panel",

      "help.s4.pill": "Step 04",
      "help.s4.title": "Open & Explore the Bookmark Graph",
      "help.s4.desc":
        "Turn your tag relationships into an interactive map of everything you have saved.",
      "help.s4.b1": "Click the blue Open Graph button at the bottom of the popup to open the full workspace.",
      "help.s4.b2": "Click any Tag hub in the sidebar or canvas to highlight its connected bookmark cluster.",
      "help.s4.b3": "Select any bookmark node to inspect its URL, edit tags, open the tab, or export your bookmarks.",
      "help.s4.alt": "Close-up of the Open Graph button in the FleetMarks popup",

      // 404 Page
      "nf.title": "Page not found",
      "nf.desc": "The page you are looking for does not exist or may have moved.",
      "nf.home": "Back to Home",
      "nf.help": "Open Help Guide"
    },

    zh: {
      // Meta titles
      "meta.homeTitle": "FleetMarks — 可视化 Chrome 书签管理与知识图谱扩展",
      "meta.helpTitle": "帮助与使用指南 — FleetMarks",
      "meta.notFoundTitle": "页面未找到 — FleetMarks",

      // Navigation
      "nav.advantages": "核心优势",
      "nav.howItWorks": "使用流程",
      "nav.privacy": "隐私与特性",
      "nav.faq": "常见问题",
      "nav.help": "帮助指南",
      "nav.webstore": "Chrome 商店",
      "nav.menuLabel": "切换导航菜单",

      // Hero
      "hero.badge": "Chrome 扩展 · 本地优先的书签知识图谱",
      "hero.titlePrefix": "用直观的",
      "hero.titleHighlight": "可视化图谱管理书签",
      "hero.subtitle":
        "一键收藏当前网页，用多标签轻松归类，毫秒级检索已保存内容，并通过交互式图谱发现书签之间的关联——所有数据安全保存在本地浏览器中。",
      "hero.ctaWebstore": "添加到 Chrome",
      "hero.ctaGuide": "查看 4 步使用指南",
      "hero.ctaFeatures": "探索核心功能",
      "hero.showcaseAlt": "FleetMarks 书签图谱工作台，展示标签节点群组与右侧节点详情面板",
      "hero.showcaseCaption": "FleetMarks 书签图谱 — 自由切换图谱与列表视图，点击节点即可查看关联群组",
      "hero.legendPath": "当前选中路径",
      "hero.legendHub": "标签中心节点",
      "hero.legendLocal": "数据本地存储在 Chrome",

      // Advantages section
      "adv.eyebrow": "为什么选择 FleetMarks",
      "adv.title": "兼顾效率、隐私与清晰度",
      "adv.subtitle":
        "告别层层嵌套的杂乱收藏夹，以轻量工具栏弹窗和随知识不断生长的图谱重新组织你的网页收藏。",
      "adv.1.tag": "01 · 轻量顺手",
      "adv.1.title": "简单易用",
      "adv.1.desc":
        "点击 Chrome 工具栏图标即可即时保存当前页面，在弹窗内快速增删标签、点选推荐标签或一键打开书签图谱。",
      "adv.1.alt": "FleetMarks 弹窗一键保存网页并快捷添加标签",
      "adv.2.tag": "02 · 本地优先",
      "adv.2.title": "数据安全可靠",
      "adv.2.desc":
        "书签与标签全部保存在你的本地浏览器中，无需强制注册账号、无第三方追踪，并支持随时一键导出备份。",
      "adv.2.alt": "盾牌与锁图标代表 FleetMarks 本地优先的数据安全保障",
      "adv.3.tag": "03 · 可视化探索",
      "adv.3.title": "直观书签图谱",
      "adv.3.desc":
        "通过标签枢纽直观呈现书签关联关系，支持图谱/列表视图无缝切换，并在右侧检视面板中查看详情与管理标签。",
      "adv.3.alt": "FleetMarks 交互式书签图谱界面，包含左侧标签栏、中心图谱与右侧节点检视器",

      // Workflow section
      "flow.eyebrow": "使用流程",
      "flow.title": "四项核心能力，零学习成本",
      "flow.subtitle": "从收藏链接到漫游你的个人知识网络，每一步操作都流畅自然。",
      "flow.step1.title": "1. 点击图标一键收藏",
      "flow.step1.short": "在浏览器工具栏轻轻一点，立即保存当前标签页。",
      "flow.step1.caption": "点击固定在 Chrome 工具栏中的 FleetMarks 图标，即可立即收藏当前网页。",
      "flow.step1.alt": "点击 Chrome 工具栏中的 FleetMarks 图标",
      "flow.step2.title": "2. 在弹窗中添加标签",
      "flow.step2.short": "输入筛选或回车创建新标签，也可直接点选推荐标签。",
      "flow.step2.caption": "数秒完成多标签归类：输入即可筛选已有标签、按回车新建标签，或直接点击下方推荐标签。",
      "flow.step2.alt": "在 FleetMarks 扩展弹窗中添加与选择标签",
      "flow.step3.title": "3. 快速检索已存书签",
      "flow.step3.short": "按标题、域名或标签即时搜索，直达目标网页。",
      "flow.step3.caption": "打开搜索面板，输入网页标题、域名或标签关键词即可瞬间定位已收藏的链接。",
      "flow.step3.alt": "在 FleetMarks 快速搜索面板中检索已保存书签",
      "flow.step4.title": "4. 打开交互式书签图谱",
      "flow.step4.short": "进入图谱工作台，探索关联节点、标签群组与详情。",
      "flow.step4.caption": "点击弹窗底部的 Open Graph 按钮，即刻进入交互式书签图谱工作台。",
      "flow.step4.alt": "点击 FleetMarks 弹窗中的 Open Graph 按钮",
      "flow.prev": "上一步",
      "flow.next": "下一步",
      "flow.fullGuide": "查看完整帮助文档 →",

      // Highlights / Privacy Strip
      "hl.eyebrow": "为真实工作流打造",
      "hl.title": "所需皆备，绝不打扰",
      "hl.subtitle": "基于清晰的 Chrome Manifest V3 架构，适合开发者、研究者与高频阅读者。",
      "hl.1.title": "无需账号绑定",
      "hl.1.desc": "安装即用，没有强制登录门槛，也没有云端锁定。",
      "hl.2.title": "灵活多标签体系",
      "hl.2.desc": "打破单一文件夹限制，一条书签可以同时归属于多个维度标签。",
      "hl.3.title": "图谱与列表双视图",
      "hl.3.desc": "既能以图谱发散浏览知识集群，也能切换至清爽列表快速查阅。",
      "hl.4.title": "随时一键导出",
      "hl.4.desc": "在图谱工作台随时导出全部书签数据，数据主权始终掌握在你手中。",

      // FAQ
      "faq.eyebrow": "常见问题",
      "faq.title": "常见问题解答",
      "faq.subtitle": "快速了解 FleetMarks 的数据存储方式、标签机制与日常使用技巧。",
      "faq.1.q": "我的书签数据保存在哪里？",
      "faq.1.a":
        "FleetMarks 将所有书签和标签保存在你的本地浏览器存储中，不会将你的浏览记录上传至外部服务器，同时支持随时一键导出备份。",
      "faq.2.q": "多标签分类相比传统书签文件夹有什么优势？",
      "faq.2.a":
        "传统文件夹只能把链接放进唯一路径，难以兼顾多个主题。使用 FleetMarks 多标签后，例如一个 React 开源项目可以同时拥有 Front-end 和 OpenSource 标签，并在对应图谱群组中同时呈现。",
      "faq.3.q": "如何打开书签图谱（Bookmark Graph）？",
      "faq.3.a":
        "点击 Chrome 工具栏中的 FleetMarks 图标，再点击弹窗底部的蓝色 Open Graph 按钮即可进入。在工作台中你可以按标签筛选群组、点击任意节点查看详情，或切换为列表视图。",
      "faq.4.q": "之后可以取消收藏或修改标签吗？",
      "faq.4.a":
        "可以。在已收藏页面重新打开弹窗即可点击 Remove 移除书签、点击标签上的 × 取消标签或继续添加新标签；也可以在书签图谱右侧的节点检视器中随时编辑。",

      // CTA
      "cta.title": "准备好构建你的书签图谱了吗？",
      "cta.desc": "前往 Chrome 网上应用店安装 FleetMarks，或查看完整图文使用指南。",
      "cta.btnWebstore": "前往 Chrome 商店安装",
      "cta.btnHelp": "查看帮助指南",

      // Footer
      "footer.tagline": "面向 Chrome 的可视化书签管理与知识图谱扩展。",
      "footer.home": "首页",
      "footer.help": "帮助指南",
      "footer.webstore": "Chrome 商店",
      "footer.github": "GitHub",
      "footer.license": "MIT 开源协议",
      "footer.copyright": "© 2023–2026 JaneGwaww · FleetMarks",

      // Help Page
      "help.breadcrumbHome": "首页",
      "help.breadcrumbHelp": "帮助指南",
      "help.title": "FleetMarks 帮助与使用指南",
      "help.subtitle":
        "完整图文分步说明，带你快速掌握一键收藏网页、多标签管理、快速搜索与书签图谱探索。",
      "help.toc1": "1. 保存网页",
      "help.toc2": "2. 管理标签",
      "help.toc3": "3. 搜索书签",
      "help.toc4": "4. 书签图谱",
      "help.toc5": "核心优势",
      "help.toc6": "常见问题",
      "help.viewFull": "查看完整场景图 ↗",
      "help.clickZoom": "点击图片查看大图",

      "help.s1.pill": "步骤 01",
      "help.s1.title": "点击 FleetMarks 图标一键保存",
      "help.s1.desc": "将 FleetMarks 固定到 Chrome 工具栏，浏览网页时随时一键收藏。",
      "help.s1.b1": "打开 Chrome 右上角扩展程序菜单，将 FleetMarks 固定（Pin）到工具栏。",
      "help.s1.b2": "在任意网页上点击 FleetMarks 图标，即可自动保存当前页面。",
      "help.s1.b3": "弹窗顶部会显示绿色提示（Saved to FleetMarks!），如误点可立即点击右侧 Remove 撤销。",
      "help.s1.alt": "特写：点击 Chrome 工具栏上的 FleetMarks 图标",

      "help.s2.pill": "步骤 02",
      "help.s2.title": "在弹窗中添加与整理标签",
      "help.s2.desc": "用灵活的多标签替代层层嵌套的文件夹，几秒钟完成分类。",
      "help.s2.b1": "在标签输入框中键入关键词可实时过滤已有标签，按 Enter 回车即可创建新标签。",
      "help.s2.b2": "直接点击下方 Suggested tags 推荐标签（如 Books、Document、OpenSource、Work）快速添加。",
      "help.s2.b3": "点击已选中蓝色标签上的 × 按钮即可随时移除该标签。",
      "help.s2.alt": "特写：在 FleetMarks 弹窗中输入并选择推荐标签",

      "help.s3.pill": "步骤 03",
      "help.s3.title": "即时搜索已保存书签",
      "help.s3.desc": "告别翻找目录树，通过关键词秒速定位任何已收藏的文档与工具。",
      "help.s3.b1": "打开 FleetMarks 搜索面板即可浏览已保存的书签列表。",
      "help.s3.b2": "输入页面标题、网站域名（例如 developer.mozilla.org）或标签名称实时过滤。",
      "help.s3.b3": "点击任意搜索结果即可直接跳转打开对应网页。",
      "help.s3.alt": "特写：FleetMarks 书签快速搜索面板",

      "help.s4.pill": "步骤 04",
      "help.s4.title": "打开并探索书签图谱",
      "help.s4.desc": "将标签与书签之间的关联转化为可交互的个人知识网络。",
      "help.s4.b1": "点击弹窗底部的蓝色 Open Graph 按钮，打开完整的书签图谱工作台。",
      "help.s4.b2": "在左侧栏或画布中点击任意标签枢纽，高亮查看该群组下的关联书签路径。",
      "help.s4.b3": "点击任意书签节点可在右侧检视面板查看详情、增删标签、打开页面，或在左下角导出书签。",
      "help.s4.alt": "特写：点击 FleetMarks 弹窗中的 Open Graph 按钮",

      // 404 Page
      "nf.title": "页面未找到",
      "nf.desc": "你访问的页面不存在，或链接已变更。",
      "nf.home": "返回首页",
      "nf.help": "查看帮助指南"
    }
  };

  const WORKFLOW_STEPS = [
    {
      index: 0,
      image: "assets/help/capability_1_click_icon_to_save.jpeg",
      titleKey: "flow.step1.title",
      captionKey: "flow.step1.caption",
      altKey: "flow.step1.alt"
    },
    {
      index: 1,
      image: "assets/help/capability_2_add_tags_in_popup.jpeg",
      titleKey: "flow.step2.title",
      captionKey: "flow.step2.caption",
      altKey: "flow.step2.alt"
    },
    {
      index: 2,
      image: "assets/help/capability_3_search_saved_bookmarks.jpeg",
      titleKey: "flow.step3.title",
      captionKey: "flow.step3.caption",
      altKey: "flow.step3.alt"
    },
    {
      index: 3,
      image: "assets/help/capability_4_open_bookmark_graph.jpeg",
      titleKey: "flow.step4.title",
      captionKey: "flow.step4.caption",
      altKey: "flow.step4.alt"
    }
  ];

  let currentLang = detectInitialLanguage();
  let activeStepIndex = 0;

  function detectInitialLanguage() {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = params.get("lang");
      if (urlLang === "zh" || urlLang === "en") {
        localStorage.setItem(STORAGE_KEY, urlLang);
        return urlLang;
      }
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "zh" || saved === "en") {
        return saved;
      }
    } catch (_) {
      // Ignore storage access errors
    }
    const browserLang = (navigator.language || "en").toLowerCase();
    return browserLang.startsWith("zh") ? "zh" : "en";
  }

  function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
    return dict[key] ?? TRANSLATIONS.en[key] ?? key;
  }

  function applyLanguage(lang) {
    currentLang = lang === "zh" ? "zh" : "en";
    document.documentElement.lang = currentLang === "zh" ? "zh-CN" : "en";

    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_) {
      // Ignore storage access errors
    }

    const pageTitleKey = document.body.dataset.titleKey;
    if (pageTitleKey) {
      document.title = t(pageTitleKey);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      const key = el.dataset.i18nAlt;
      el.setAttribute("alt", t(key));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      const key = el.dataset.i18nAria;
      el.setAttribute("aria-label", t(key));
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const isActive = btn.dataset.lang === currentLang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    renderWorkflowStage(activeStepIndex);
  }

  function renderWorkflowStage(index) {
    const stageImg = document.getElementById("workflow-stage-img");
    const stageTitle = document.getElementById("workflow-stage-title");
    const stageCaption = document.getElementById("workflow-stage-caption");
    const tabs = document.querySelectorAll(".workflow-tab");

    if (!stageImg || !stageTitle || !stageCaption || tabs.length === 0) {
      return;
    }

    activeStepIndex = ((index % WORKFLOW_STEPS.length) + WORKFLOW_STEPS.length) % WORKFLOW_STEPS.length;
    const step = WORKFLOW_STEPS[activeStepIndex];

    stageImg.src = step.image;
    stageImg.alt = t(step.altKey);
    stageImg.dataset.zoomSrc = step.image;
    stageImg.dataset.zoomCaptionKey = step.captionKey;

    stageTitle.textContent = t(step.titleKey);
    stageCaption.textContent = t(step.captionKey);

    tabs.forEach((tab, idx) => {
      const active = idx === activeStepIndex;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
  }

  function initLanguageToggle() {
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        applyLanguage(btn.dataset.lang);
      });
    });
  }

  function initMobileMenu() {
    const toggleBtn = document.querySelector(".mobile-menu-btn");
    const navLinks = document.querySelector(".nav-links");
    if (!toggleBtn || !navLinks) return;

    toggleBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(open));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initWorkflow() {
    const tabs = document.querySelectorAll(".workflow-tab");
    const prevBtn = document.getElementById("workflow-prev");
    const nextBtn = document.getElementById("workflow-next");

    if (tabs.length === 0) return;

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const idx = Number(tab.dataset.step || 0);
        renderWorkflowStage(idx);
      });
    });

    if (prevBtn) {
      prevBtn.addEventListener("click", () => renderWorkflowStage(activeStepIndex - 1));
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", () => renderWorkflowStage(activeStepIndex + 1));
    }
  }

  function initLightbox() {
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const lightboxCaption = document.getElementById("lightbox-caption");
    const closeBtn = document.getElementById("lightbox-close");

    if (!lightbox || !lightboxImg || !lightboxCaption) return;

    function openLightbox(src, captionText, altText) {
      lightboxImg.src = src;
      lightboxImg.alt = altText || captionText || "";
      lightboxCaption.textContent = captionText || "";
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      if (closeBtn) closeBtn.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    document.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-zoom-src]");
      if (!trigger) return;

      const src = trigger.dataset.zoomSrc;
      const captionKey = trigger.dataset.zoomCaptionKey;
      const captionText = captionKey ? t(captionKey) : trigger.getAttribute("alt") || "";
      const altText = trigger.getAttribute("alt") || captionText;
      openLightbox(src, captionText, altText);
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closeLightbox);
    }

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initLanguageToggle();
    initMobileMenu();
    initWorkflow();
    initLightbox();
    applyLanguage(currentLang);
  });
})();
