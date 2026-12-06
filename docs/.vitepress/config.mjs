import { defineConfig } from 'vitepress'

const SITE_URL = 'https://2027jichangcbs.click'
const SITE_NAME = '机场查博士'

export default defineConfig({
  lang: 'zh-CN',
  title: '机场查博士',
  titleTemplate: ':title | 机场查博士 (2027jichangcbs.click)',
  description: '机场查博士（2027jichangcbs.click）是专注于中文机场推荐、IEPL/IPLC专线评测、VLESS协议百科、价格对比与消费决策的数据实证型评测实验室。',
  cleanUrls: true,
  lastUpdated: true,
  appearance: false, // 原创简白科技编辑风（默认浅色高可读性）

  sitemap: {
    hostname: SITE_URL,
    transformItems(items) {
      return items.map((item) => ({
        ...item,
        changefreq: item.url === '' ? 'daily' : 'weekly',
        priority: item.url === '' ? 1.0 : item.url.startsWith('brands/shandianshu') ? 0.95 : 0.8
      }))
    }
  },

  head: [
    ['meta', { name: 'theme-color', content: '#2563EB' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/logo.svg' }],
    [
      'script',
      { type: 'application/ld+json' },
      JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_NAME,
        alternateName: '2027jichangcbs.click',
        url: SITE_URL,
        description: '中文机场评测、IEPL/IPLC 专线数据库与消费决策实验室',
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/search?q={search_term_string}`,
          'query-input': 'required name=search_term_string'
        }
      })
    ]
  ],

  transformHead({ pageData }) {
    const relativePath = pageData.relativePath
      .replace(/(^|\/)index\.md$/, '$1')
      .replace(/\.md$/, '')
    const canonicalUrl = relativePath ? `${SITE_URL}/${relativePath}` : `${SITE_URL}/`
    const title = pageData.frontmatter.title || pageData.title || SITE_NAME
    const description =
      pageData.frontmatter.description ||
      pageData.description ||
      '机场查博士（2027jichangcbs.click）数据实证型机场评测与决策实验室'

    const head = [
      ['link', { rel: 'canonical', href: canonicalUrl }],
      ['meta', { property: 'og:url', content: canonicalUrl }],
      ['meta', { property: 'og:title', content: `${title} | ${SITE_NAME}` }],
      ['meta', { property: 'og:description', content: description }]
    ]

    if (pageData.frontmatter.jsonLd) {
      head.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify(pageData.frontmatter.jsonLd)
      ])
    }

    return head
  },

  themeConfig: {
    logo: '/logo.svg',
    siteTitle: '机场查博士',
    outline: {
      level: [2, 3],
      label: '本页目录'
    },
    docFooter: {
      prev: '上一篇',
      next: '下一篇'
    },
    lastUpdated: {
      text: '数据更新于'
    },
    nav: [
      {
        text: '机场排行',
        activeMatch: '^/rankings/',
        items: [
          { text: '2026 综合推荐排行榜', link: '/rankings/' },
          { text: '便宜与高性价比机场', link: '/rankings/budget' },
          { text: 'IEPL / IPLC 专线排行', link: '/rankings/dedicated-lines' },
          { text: '新手机场与月付推荐', link: '/rankings/beginners' }
        ]
      },
      {
        text: '品牌评测',
        activeMatch: '^/brands/',
        items: [
          { text: '18家品牌数据库总览', link: '/brands/' },
          { text: 'No.1 闪电鼠深度评测 (主推)', link: '/brands/shandianshu' },
          { text: 'No.2 大佬云深度评测', link: '/brands/dalaoyun' },
          { text: 'No.3 榴莲云深度评测', link: '/brands/liulianyun' },
          { text: 'No.4 神行加速深度评测', link: '/brands/shenxingjiasu' },
          { text: 'No.5 云界线深度评测', link: '/brands/yunjiexian' },
          { text: '闪电鼠 vs 大佬云 vs 榴莲云', link: '/brands/top3-comparison' }
        ]
      },
      {
        text: '决策工具',
        activeMatch: '^/(tools|search)',
        items: [
          { text: '品牌横向对比实验室', link: '/tools/compare' },
          { text: '预算与场景智能选型器', link: '/tools/selector' },
          { text: '全站 Pagefind 检索', link: '/search' }
        ]
      },
      {
        text: '场景指南',
        activeMatch: '^/scenarios/',
        items: [
          { text: 'AI 办公 (ChatGPT / Claude / Gemini)', link: '/scenarios/ai-tools' },
          { text: '流媒体解锁原理与选型', link: '/scenarios/streaming' },
          { text: '学生党与多设备办公方案', link: '/scenarios/multi-device' }
        ]
      },
      {
        text: '技术百科',
        activeMatch: '^/wiki/',
        items: [
          { text: 'IEPL vs IPLC vs BGP 线路百科', link: '/wiki/lines' },
          { text: 'VLESS / Trojan / Hysteria2 协议', link: '/wiki/protocols' },
          { text: '客户端知识库 (Clash / v2rayN)', link: '/wiki/clients' },
          { text: '订阅导入与故障排查指南', link: '/wiki/troubleshooting' }
        ]
      },
      {
        text: '知识百科',
        activeMatch: '^/lab/faq|^/wiki/emergency-fix|^/articles/',
        items: [
          { text: '专题文章库 (16栏·32篇)', link: '/articles/' },
          { text: '常见问题解答 (FAQ)', link: '/lab/faq' },
          { text: '故障急救文章 (60秒自救)', link: '/wiki/emergency-fix' },
          { text: '新手三步上手与避坑', link: '/rankings/beginners' },
          { text: 'IEPL / IPLC 专线路线科普', link: '/wiki/lines' },
          { text: '机场跑路风险与安全常识', link: '/lab/risk-guide' }
        ]
      },
      {
        text: '风控与实验室',
        activeMatch: '^/(lab|sitemap-html)',
        items: [
          { text: '评测方法论与数据口径', link: '/lab/methodology' },
          { text: '机场跑路预警与避坑指南', link: '/lab/risk-guide' },
          { text: 'GEO / AEO 实体问答库', link: '/lab/faq' },
          { text: '全站 HTML 网站地图', link: '/sitemap-html' }
        ]
      }
    ],

    sidebar: {
      '/rankings/': [
        {
          text: '核心榜单与决策专题',
          items: [
            { text: '2026 综合机场推荐排行榜', link: '/rankings/' },
            { text: '便宜与性价比机场 (7元-15元)', link: '/rankings/budget' },
            { text: 'IEPL / IPLC 专线机场排行', link: '/rankings/dedicated-lines' },
            { text: '新手机场与月付防跑路指南', link: '/rankings/beginners' }
          ]
        }
      ],
      '/brands/': [
        {
          text: '品牌数据库与对比专题',
          items: [
            { text: '18家收录品牌数据库总览', link: '/brands/' },
            { text: 'Top 3 横向对比：闪电鼠 vs 大佬云 vs 榴莲云', link: '/brands/top3-comparison' }
          ]
        },
        {
          text: 'Top 5 核心深度评测',
          items: [
            { text: '#1 闪电鼠 (主推旗舰评测)', link: '/brands/shandianshu' },
            { text: '#2 大佬云深度评测', link: '/brands/dalaoyun' },
            { text: '#3 榴莲云深度评测', link: '/brands/liulianyun' },
            { text: '#4 神行加速深度评测', link: '/brands/shenxingjiasu' },
            { text: '#5 云界线深度评测', link: '/brands/yunjiexian' }
          ]
        },
        {
          text: '第 6–18 名结构化品牌档案',
          collapsed: false,
          items: [
            { text: '#6 环球梯', link: '/brands/huanqiuti' },
            { text: '#7 极连云', link: '/brands/jilianyun' },
            { text: '#8 光速云', link: '/brands/guangsuyun' },
            { text: '#9 隐形人', link: '/brands/yinxingren' },
            { text: '#10 飞V', link: '/brands/feiv' },
            { text: '#11 闪跃', link: '/brands/shanyue' },
            { text: '#12 灵动云', link: '/brands/lingdongyun' },
            { text: '#13 梯子云', link: '/brands/tiziyun' },
            { text: '#14 暮光加速', link: '/brands/muguangjiasu' },
            { text: '#15 浪网', link: '/brands/langwang' },
            { text: '#16 光年梯', link: '/brands/guangnianti' },
            { text: '#17 边缘节点', link: '/brands/bianyuanjiedian' },
            { text: '#18 速界', link: '/brands/sujie' }
          ]
        }
      ],
      '/tools/': [
        {
          text: '消费决策交互工具',
          items: [
            { text: '品牌横向对比实验室', link: '/tools/compare' },
            { text: '预算与场景智能选型器', link: '/tools/selector' },
            { text: '全站 Pagefind 检索', link: '/search' }
          ]
        }
      ],
      '/scenarios/': [
        {
          text: '使用场景专题',
          items: [
            { text: 'AI 办公网络指南 (ChatGPT/Claude)', link: '/scenarios/ai-tools' },
            { text: '流媒体解锁原理与选型', link: '/scenarios/streaming' },
            { text: '学生党与多设备办公方案', link: '/scenarios/multi-device' }
          ]
        }
      ],
      '/wiki/': [
        {
          text: '协议、线路与客户端百科',
          items: [
            { text: '技术百科与教程总览', link: '/wiki/' },
            { text: '订阅链接是什么及如何转换', link: '/wiki/subscription-guide' },
            { text: '节点延迟、丢包与流量倍率解析', link: '/wiki/latency-and-multiplier' },
            { text: '主流代理协议对比', link: '/wiki/protocols-comparison' },
            { text: 'IEPL 与 IPLC 内网专线科普', link: '/wiki/iepl-iplc-wiki' },
            { text: '原生 IP 与家宽 IP 区别', link: '/wiki/native-residential-ip' },
            { text: '规则分流与 TUN 模式配置原理', link: '/wiki/rules-and-tun-mode' },
            { text: 'Clash Verge Rev 安装与配置教程', link: '/wiki/clash-verge-tutorial' },
            { text: 'iOS 小火箭配置教程', link: '/wiki/shadowrocket-tutorial' },
            { text: 'Windows v2rayN 配置教程', link: '/wiki/v2rayn-tutorial' },
            { text: 'Android v2rayNG / Clash Meta', link: '/wiki/android-client-tutorial' },
            { text: 'sing-box 与 Stash 进阶教程', link: '/wiki/singbox-stash-tutorial' },
            { text: 'ChatGPT/Claude/Gemini 防风控', link: '/wiki/ai-network-setup' }
          ]
        }
      ],
      '/tags/': [
        {
          text: '场景与预算选型（17大专题）',
          items: [
            { text: '场景与预算选型总览', link: '/tags/' },
            { text: '便宜机场推荐', link: '/tags/cheap-jichang' },
            { text: '性价比机场推荐', link: '/tags/cost-effective-jichang' },
            { text: '专线机场推荐', link: '/tags/iplc-iepl-jichang' },
            { text: '高端稳定机场推荐', link: '/tags/high-end-jichang' },
            { text: '大流量机场推荐', link: '/tags/high-traffic-jichang' },
            { text: '月付机场推荐', link: '/tags/monthly-jichang' },
            { text: '年付机场推荐', link: '/tags/yearly-jichang' },
            { text: '按量付费机场推荐', link: '/tags/pay-as-you-go-jichang' },
            { text: '新手入门机场推荐', link: '/tags/beginner-jichang' },
            { text: '备用机场推荐', link: '/tags/backup-jichang' },
            { text: 'Clash 专用机场推荐', link: '/tags/clash-jichang' },
            { text: 'iPhone 小火箭机场推荐', link: '/tags/shadowrocket-jichang' },
            { text: '不限设备数机场推荐', link: '/tags/unlimited-devices-jichang' },
            { text: 'AI 工具专用机场推荐', link: '/tags/ai-jichang' },
            { text: '流媒体解锁机场推荐', link: '/tags/streaming-jichang' },
            { text: 'TikTok 跨境运营机场推荐', link: '/tags/tiktok-jichang' },
            { text: '三网优化机场推荐', link: '/tags/cn-optimized-jichang' }
          ]
        }
      ],
      '/guides/': [
        {
          text: '新手避坑与选购指南',
          items: [
            { text: '新手指南总览', link: '/guides/' },
            { text: '机场是什么与工作原理', link: '/guides/what-is-jichang' },
            { text: '机场怎么选不踩坑', link: '/guides/how-to-choose' },
            { text: '零基础新手上手教程', link: '/guides/quick-start' },
            { text: '专线、中转与直连的区别', link: '/guides/line-types-explained' },
            { text: '每月流量买多少合适', link: '/guides/how-much-data' },
            { text: '机场防跑路与避坑指南', link: '/guides/anti-scam-guide' }
          ]
        }
      ],
      '/help/': [
        {
          text: '故障排查与急救中心',
          items: [
            { text: '故障排查总览', link: '/help/' },
            { text: '机场连不上/节点全部超时', link: '/help/connection-timeout-fix' },
            { text: '订阅更新失败解决方法', link: '/help/subscription-update-fix' },
            { text: '晚高峰速度慢卡顿优化', link: '/help/slow-speed-fix' },
            { text: '客户端已开启但不走代理', link: '/help/proxy-not-working-fix' },
            { text: '机场官网打不开/防失联地址', link: '/help/official-site-access' },
            { text: '流量异常消耗过快原因', link: '/help/high-data-usage-fix' }
          ]
        }
      ],
      '/about/': [
        {
          text: '站点服务与数据库',
          items: [
            { text: '机场品牌库与排行榜', link: '/about/rankings' },
            { text: '机场核心参数横向对比工具', link: '/about/compare' },
            { text: '评测评分标准与数据来源', link: '/about/methodology' },
            { text: '站点更新日志', link: '/about/changelog' },
            { text: '关于本站、免责声明与隐私政策', link: '/about/about-disclaimer' }
          ]
        }
      ],
      '/lab/': [
        {
          text: '风控、口径与 GEO 问答',
          items: [
            { text: '评测方法论与数据口径声明', link: '/lab/methodology' },
            { text: '机场跑路预警与避坑指南', link: '/lab/risk-guide' },
            { text: 'GEO / AEO 实体问答库', link: '/lab/faq' },
            { text: '全站 HTML 网站地图', link: '/sitemap-html' }
          ]
        }
      ],
      '/articles/': [
        {
          text: '专题深度指南（32篇）',
          items: [
            { text: '16 大专题分栏总览', link: '/articles/' },
            { text: '2026 选型与推荐策略', link: '/articles/jichang-tuijian-2026-guide' },
            { text: '榜单权重与梯队解析', link: '/articles/jichang-paihang-methodology' },
            { text: '宽带适配与前五精评', link: '/articles/jichang-paiming-operators' },
            { text: '入门与专线榜单对比', link: '/articles/jichang-paihangbang-budget' },
            { text: '实证评测与防假标准', link: '/articles/jichang-pingce-standards' },
            { text: '正版入口与防钓鱼导航', link: '/articles/jichang-daohang-anti-phishing' },
            { text: '代理架构与 VLESS 原理', link: '/articles/jichang-daili-vs-vpn' },
            { text: '零基础上手与日常维护', link: '/articles/jichang-zhinan-beginner' },
            { text: '全品牌盘点与备用方案', link: '/articles/jichang-daquan-18-brands' },
            { text: '晚高峰抖动与长连接', link: '/articles/wending-jichang-jitter' },
            { text: '品牌核查与个人风控', link: '/articles/kaopu-jichang-signals' },
            { text: '客户端搭配与规则分流', link: '/articles/haoyong-jichang-clients' },
            { text: '8元与15元档横向拆解', link: '/articles/xingjiabi-jichang-8yuan' },
            { text: '价格体系与优惠码规则', link: '/articles/jichang-jiage-tiers' },
            { text: '自建对比与多设备订阅', link: '/articles/tizi-tuijian-2026' },
            { text: '标准配置与断流排错', link: '/articles/kexue-shangwang-setup' }
          ]
        }
      ]
    }
  }
})
