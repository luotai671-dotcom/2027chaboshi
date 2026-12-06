<script setup>
import { computed } from 'vue'
import { useRoute } from 'vitepress'

const route = useRoute()

const sectionMap = {
  rankings: { label: '机场排行', link: '/rankings/' },
  brands: { label: '品牌评测', link: '/brands/' },
  tools: { label: '决策工具', link: '/tools/compare' },
  scenarios: { label: '场景指南', link: '/scenarios/ai-tools' },
  wiki: { label: '技术百科', link: '/wiki/' },
  lab: { label: '风控与实验室', link: '/lab/methodology' },
  tags: { label: '场景与预算选型', link: '/tags/' },
  guides: { label: '新手避坑与选购指南', link: '/guides/' },
  help: { label: '故障排查中心', link: '/help/' },
  about: { label: '站点服务与数据库', link: '/about/rankings.html' },
  articles: { label: '专题文章库', link: '/articles/' }
}

const crumbs = computed(() => {
  const path = route.path.replace(/^\/|\/$/g, '')
  if (!path) return []
  const parts = path.split('/')
  const result = [{ label: '首页', link: '/' }]
  if (parts[0] && sectionMap[parts[0]]) {
    result.push(sectionMap[parts[0]])
  }
  return result
})
</script>

<template>
  <nav v-if="crumbs.length > 0" class="lab-breadcrumb" aria-label="面包屑导航">
    <template v-for="(item, idx) in crumbs" :key="item.link">
      <a :href="item.link">{{ item.label }}</a>
      <span v-if="idx < crumbs.length - 1" aria-hidden="true">/</span>
    </template>
  </nav>
</template>
