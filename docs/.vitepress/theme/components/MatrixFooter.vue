<script setup>
import { ref, computed } from 'vue'
import servicesData from '../../../../src/data/services.json'

const openCols = ref({
  col1: true,
  col2: false,
  col3: false,
  col4: false,
  col5: false
})

function toggleCol(key) {
  openCols.value[key] = !openCols.value[key]
}

const topBrands = computed(() =>
  servicesData.services.slice(0, 10).map((b) => ({
    label: `#${b.rank} ${b.name}（${b.startingPriceLabel}）`,
    href: `/brands/${b.slug}.html`,
    isPrimary: b.isPrimary
  }))
)

const tagLinks = [
  { label: '便宜机场推荐', href: '/tags/cheap-jichang.html' },
  { label: '性价比机场推荐', href: '/tags/cost-effective-jichang.html' },
  { label: '专线机场推荐', href: '/tags/iplc-iepl-jichang.html' },
  { label: '高端稳定机场推荐', href: '/tags/high-end-jichang.html' },
  { label: '大流量机场推荐', href: '/tags/high-traffic-jichang.html' },
  { label: '月付机场推荐', href: '/tags/monthly-jichang.html' },
  { label: '年付机场推荐', href: '/tags/yearly-jichang.html' },
  { label: '按量付费机场推荐', href: '/tags/pay-as-you-go-jichang.html' },
  { label: '新手入门机场推荐', href: '/tags/beginner-jichang.html' },
  { label: '备用机场推荐', href: '/tags/backup-jichang.html' },
  { label: 'Clash 专用机场推荐', href: '/tags/clash-jichang.html' },
  { label: 'iPhone 小火箭机场推荐', href: '/tags/shadowrocket-jichang.html' },
  { label: '不限设备数机场推荐', href: '/tags/unlimited-devices-jichang.html' },
  { label: 'AI 工具专用机场推荐', href: '/tags/ai-jichang.html' },
  { label: '流媒体解锁机场推荐', href: '/tags/streaming-jichang.html' },
  { label: 'TikTok 跨境运营机场推荐', href: '/tags/tiktok-jichang.html' },
  { label: '三网优化机场推荐', href: '/tags/cn-optimized-jichang.html' }
]

const guideLinks = [
  { label: '机场是什么与工作原理', href: '/guides/what-is-jichang.html' },
  { label: '机场怎么选不踩坑', href: '/guides/how-to-choose.html' },
  { label: '零基础新手上手教程', href: '/guides/quick-start.html' },
  { label: '专线、中转与直连的区别', href: '/guides/line-types-explained.html' },
  { label: '每月流量买多少合适', href: '/guides/how-much-data.html' },
  { label: '机场防跑路与避坑指南', href: '/guides/anti-scam-guide.html' }
]

const wikiLinks = [
  { label: '订阅链接是什么及如何转换', href: '/wiki/subscription-guide.html' },
  { label: '节点延迟、丢包与流量倍率解析', href: '/wiki/latency-and-multiplier.html' },
  { label: '主流代理协议对比', href: '/wiki/protocols-comparison.html' },
  { label: 'IEPL 与 IPLC 内网专线科普', href: '/wiki/iepl-iplc-wiki.html' },
  { label: '原生 IP 与家宽 IP 区别', href: '/wiki/native-residential-ip.html' },
  { label: '规则分流与 TUN 模式配置原理', href: '/wiki/rules-and-tun-mode.html' },
  { label: 'Clash Verge Rev 安装与配置', href: '/wiki/clash-verge-tutorial.html' },
  { label: 'iOS 小火箭配置教程', href: '/wiki/shadowrocket-tutorial.html' },
  { label: 'Windows v2rayN 配置教程', href: '/wiki/v2rayn-tutorial.html' },
  { label: 'Android v2rayNG / Clash 教程', href: '/wiki/android-client-tutorial.html' },
  { label: 'sing-box 与 Stash 进阶教程', href: '/wiki/singbox-stash-tutorial.html' },
  { label: 'ChatGPT/Claude/Gemini 防风控', href: '/wiki/ai-network-setup.html' }
]

const helpAndAboutLinks = [
  { label: '机场连不上/节点全部超时排查', href: '/help/connection-timeout-fix.html' },
  { label: '订阅更新失败解决方法', href: '/help/subscription-update-fix.html' },
  { label: '晚高峰速度慢卡顿优化', href: '/help/slow-speed-fix.html' },
  { label: '客户端已开启但软件不走代理', href: '/help/proxy-not-working-fix.html' },
  { label: '机场官网打不开/防失联地址', href: '/help/official-site-access.html' },
  { label: '流量异常消耗过快原因', href: '/help/high-data-usage-fix.html' },
  { label: '机场品牌库与排行榜', href: '/about/rankings.html' },
  { label: '机场核心参数横向对比工具', href: '/about/compare.html' },
  { label: '评测评分标准与数据来源', href: '/about/methodology.html' },
  { label: '站点更新日志', href: '/about/changelog.html' },
  { label: '关于本站、免责声明与隐私政策', href: '/about/about-disclaimer.html' }
]
</script>

<template>
  <footer class="matrix-footer" aria-label="全站 SEO 矩阵导航页脚">
    <div class="matrix-footer__inner">
      <div class="matrix-footer__grid">
        <!-- 栏目 1：场景与预算选型 -->
        <section class="mf-col" :class="{ 'is-open': openCols.col1 }">
          <button
            type="button"
            class="mf-col__header"
            :aria-expanded="openCols.col1"
            @click="toggleCol('col1')"
          >
            <span class="mf-col__title-wrap">
              <svg class="mf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <line x1="4" y1="21" x2="4" y2="14" />
                <line x1="4" y1="10" x2="4" y2="3" />
                <line x1="12" y1="21" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12" y2="3" />
                <line x1="20" y1="21" x2="20" y2="16" />
                <line x1="20" y1="12" x2="20" y2="3" />
                <line x1="1" y1="14" x2="7" y2="14" />
                <line x1="9" y1="8" x2="15" y2="8" />
                <line x1="17" y1="16" x2="23" y2="16" />
              </svg>
              <span class="mf-col__title">场景与预算选型</span>
            </span>
            <svg class="mf-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <div class="mf-col__body">
            <ul class="mf-list">
              <li v-for="item in tagLinks" :key="item.href">
                <a :href="item.href">{{ item.label }}</a>
              </li>
            </ul>
            <a class="mf-badge-link" href="/tags/">
              <span>17 个选型专题</span>
              <span class="mf-arrow">查看全部 →</span>
            </a>
          </div>
        </section>

        <!-- 栏目 2：热门品牌实测 -->
        <section class="mf-col" :class="{ 'is-open': openCols.col2 }">
          <button
            type="button"
            class="mf-col__header"
            :aria-expanded="openCols.col2"
            @click="toggleCol('col2')"
          >
            <span class="mf-col__title-wrap">
              <svg class="mf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
              <span class="mf-col__title">热门品牌实测</span>
            </span>
            <svg class="mf-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <div class="mf-col__body">
            <ul class="mf-list">
              <li v-for="item in topBrands" :key="item.href">
                <a :href="item.href" :class="{ 'is-highlight': item.isPrimary }">
                  {{ item.label }}
                </a>
              </li>
              <li><a href="/brands/top3-comparison.html">Top 3 横向深度对比</a></li>
              <li><a href="/rankings/">2026 综合推荐排行榜</a></li>
              <li><a href="/tools/compare.html">品牌参数横向对比实验室</a></li>
            </ul>
            <a class="mf-badge-link" href="/brands/">
              <span>18 家收录品牌</span>
              <span class="mf-arrow">查看全部 →</span>
            </a>
          </div>
        </section>

        <!-- 栏目 3：新手避坑与选购指南 -->
        <section class="mf-col" :class="{ 'is-open': openCols.col3 }">
          <button
            type="button"
            class="mf-col__header"
            :aria-expanded="openCols.col3"
            @click="toggleCol('col3')"
          >
            <span class="mf-col__title-wrap">
              <svg class="mf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              <span class="mf-col__title">新手避坑与选购指南</span>
            </span>
            <svg class="mf-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <div class="mf-col__body">
            <ul class="mf-list">
              <li v-for="item in guideLinks" :key="item.href">
                <a :href="item.href">{{ item.label }}</a>
              </li>
              <li><a href="/rankings/beginners.html">新手机场与月付榜单</a></li>
              <li><a href="/lab/risk-guide.html">跑路预警信号核查表</a></li>
              <li><a href="/tools/selector.html">预算与场景智能选型器</a></li>
            </ul>
            <a class="mf-badge-link" href="/guides/">
              <span>6 篇新手指南</span>
              <span class="mf-arrow">查看全部 →</span>
            </a>
          </div>
        </section>

        <!-- 栏目 4：协议、线路与客户端教程 -->
        <section class="mf-col" :class="{ 'is-open': openCols.col4 }">
          <button
            type="button"
            class="mf-col__header"
            :aria-expanded="openCols.col4"
            @click="toggleCol('col4')"
          >
            <span class="mf-col__title-wrap">
              <svg class="mf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <rect x="4" y="4" width="16" height="16" rx="2" ry="2" />
                <rect x="9" y="9" width="6" height="6" />
                <line x1="9" y1="1" x2="9" y2="4" />
                <line x1="15" y1="1" x2="15" y2="4" />
                <line x1="9" y1="20" x2="9" y2="23" />
                <line x1="15" y1="20" x2="15" y2="23" />
                <line x1="20" y1="9" x2="23" y2="9" />
                <line x1="20" y1="14" x2="23" y2="14" />
                <line x1="1" y1="9" x2="4" y2="9" />
                <line x1="1" y1="14" x2="4" y2="14" />
              </svg>
              <span class="mf-col__title">协议、线路与客户端教程</span>
            </span>
            <svg class="mf-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <div class="mf-col__body">
            <ul class="mf-list">
              <li v-for="item in wikiLinks" :key="item.href">
                <a :href="item.href">{{ item.label }}</a>
              </li>
            </ul>
            <a class="mf-badge-link" href="/wiki/">
              <span>12 篇百科教程</span>
              <span class="mf-arrow">查看全部 →</span>
            </a>
          </div>
        </section>

        <!-- 栏目 5：故障排查与站点服务 -->
        <section class="mf-col" :class="{ 'is-open': openCols.col5 }">
          <button
            type="button"
            class="mf-col__header"
            :aria-expanded="openCols.col5"
            @click="toggleCol('col5')"
          >
            <span class="mf-col__title-wrap">
              <svg class="mf-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
              </svg>
              <span class="mf-col__title">故障排查与站点服务</span>
            </span>
            <svg class="mf-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
          <div class="mf-col__body">
            <ul class="mf-list">
              <li v-for="item in helpAndAboutLinks" :key="item.href">
                <a :href="item.href">{{ item.label }}</a>
              </li>
            </ul>
            <a class="mf-badge-link" href="/help/">
              <span>11 项排错与服务</span>
              <span class="mf-arrow">查看全部 →</span>
            </a>
          </div>
        </section>
      </div>

      <div class="matrix-footer__bottom">
        <div class="mf-brand-note">
          <div class="mf-brand-logo">
            <img src="/logo.svg" alt="机场查博士" width="20" height="20" />
            <strong>机场查博士 (2027jichangcbs.click)</strong>
            <span class="lab-badge lab-badge--neutral">数据实证型评测实验室</span>
          </div>
          <p class="mf-disclaimer">
            声明：本站部分链接含推广链接，通过链接注册可能为本站带来佣金。编辑评价与数据核验独立于商业推广，未实测指标均标注「待实测核验」。联系 Telegram：
            <a href="https://t.me/ace668811" target="_blank" rel="noopener">@ace668811</a>
          </p>
        </div>
        <div class="mf-bottom-links">
          <span>Copyright © 2026 机场查博士</span>
          <span aria-hidden="true">·</span>
          <a href="/sitemap-html.html">HTML 网站地图</a>
          <span aria-hidden="true">·</span>
          <a href="/about/methodology.html">数据口径</a>
          <span aria-hidden="true">·</span>
          <a href="/about/about-disclaimer.html">免责声明</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.matrix-footer {
  background: var(--vp-c-bg-alt);
  border-top: 1px solid var(--vp-c-border);
  margin-top: 48px;
  padding: 40px 24px 28px;
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-base);
}

.matrix-footer__inner {
  max-width: 1360px;
  margin: 0 auto;
}

.matrix-footer__grid {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  gap: 24px;
}

.mf-col {
  background: var(--vp-c-bg);
  border: 1px solid var(--vp-c-border);
  border-radius: 12px;
  padding: 16px;
  display: flex;
  flex-direction: column;
}

.mf-col__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  background: transparent;
  border: none;
  padding: 0 0 12px;
  margin-bottom: 12px;
  border-bottom: 1px solid var(--vp-c-border);
  cursor: default;
  text-align: left;
  color: var(--vp-c-text-1);
}

.mf-col__title-wrap {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.mf-icon {
  width: 18px;
  height: 18px;
  color: var(--vp-c-brand-1);
  flex-shrink: 0;
}

.mf-col__title {
  font-size: 14px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  line-height: 1.3;
}

.mf-chevron {
  display: none;
  width: 16px;
  height: 16px;
  color: var(--vp-c-text-3);
  transition: transform 0.2s ease;
  flex-shrink: 0;
}

.mf-col__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  justify-content: space-between;
  gap: 14px;
}

.mf-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mf-list li a {
  display: inline-block;
  font-size: 12.5px;
  line-height: 1.45;
  color: var(--vp-c-text-2);
  text-decoration: none;
  transition: color 0.15s ease, transform 0.15s ease;
}

.mf-list li a:hover {
  color: var(--vp-c-brand-1);
  transform: translateX(2px);
}

.mf-list li a.is-highlight {
  color: var(--vp-c-brand-1);
  font-weight: 600;
}

.mf-badge-link {
  display: inline-flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 6px 10px;
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-border);
  font-size: 12px;
  font-weight: 600;
  color: var(--vp-c-text-2);
  text-decoration: none;
  transition: all 0.15s ease;
}

.mf-badge-link:hover {
  background: var(--vp-c-brand-soft);
  border-color: #bfdbfe;
  color: var(--vp-c-brand-1);
}

.mf-arrow {
  color: var(--vp-c-brand-1);
  white-space: nowrap;
}

.matrix-footer__bottom {
  margin-top: 28px;
  padding-top: 20px;
  border-top: 1px solid var(--vp-c-border);
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
}

.mf-brand-note {
  max-width: 780px;
}

.mf-brand-logo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
  color: var(--vp-c-text-1);
  font-size: 14px;
}

.mf-disclaimer {
  margin: 0;
  font-size: 12px;
  line-height: 1.6;
  color: var(--vp-c-text-3);
}

.mf-disclaimer a {
  color: var(--vp-c-brand-1);
  text-decoration: none;
}

.mf-disclaimer a:hover {
  text-decoration: underline;
}

.mf-bottom-links {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--vp-c-text-3);
}

.mf-bottom-links a {
  color: var(--vp-c-text-2);
  text-decoration: none;
}

.mf-bottom-links a:hover {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
}

@media (max-width: 1180px) {
  .matrix-footer__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 820px) {
  .matrix-footer__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 639px) {
  .matrix-footer {
    padding: 24px 16px 20px;
  }

  .matrix-footer__grid {
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .mf-col {
    padding: 12px 14px;
  }

  .mf-col__header {
    cursor: pointer;
    padding-bottom: 0;
    margin-bottom: 0;
    border-bottom: none;
  }

  .mf-col.is-open .mf-col__header {
    padding-bottom: 10px;
    margin-bottom: 10px;
    border-bottom: 1px solid var(--vp-c-border);
  }

  .mf-chevron {
    display: inline-block;
  }

  .mf-col.is-open .mf-chevron {
    transform: rotate(180deg);
  }

  .mf-col:not(.is-open) .mf-col__body {
    display: none;
  }
}
</style>
