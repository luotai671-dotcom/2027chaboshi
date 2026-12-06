<script setup>
import { onMounted, ref, watch } from 'vue'
import servicesData from '../../../../src/data/services.json'

const query = ref('')
const results = ref([])
const loading = ref(false)
const pagefindReady = ref(false)
let pagefindApi = null

onMounted(async () => {
  const params = new URLSearchParams(window.location.search)
  const q = params.get('q')
  if (q) query.value = q

  try {
    // Load generated Pagefind index in production build
    const pfPath = '/pagefind/pagefind.js'
    pagefindApi = await import(/* @vite-ignore */ pfPath)
    await pagefindApi.init()
    pagefindReady.value = true
    if (query.value) await runSearch()
  } catch {
    pagefindReady.value = false
  }
})

async function runSearch() {
  const q = query.value.trim()
  if (!q) {
    results.value = []
    return
  }

  if (pagefindApi) {
    loading.value = true
    try {
      const search = await pagefindApi.search(q)
      const top = search.results.slice(0, 15)
      const data = await Promise.all(top.map((r) => r.data()))
      results.value = data.map((d) => ({
        url: d.url,
        title: d.meta?.title || d.url,
        excerpt: d.excerpt
      }))
    } finally {
      loading.value = false
    }
  } else {
    // Graceful local data fallback during dev server
    const lower = q.toLowerCase()
    results.value = servicesData.services
      .filter(
        (s) =>
          s.name.toLowerCase().includes(lower) ||
          s.lineType.toLowerCase().includes(lower) ||
          s.couponCode.toLowerCase().includes(lower) ||
          s.summary.toLowerCase().includes(lower)
      )
      .map((s) => ({
        url: `/brands/${s.slug}`,
        title: `#${s.rank} ${s.name}（${s.startingPriceLabel} / ${s.lineType}）`,
        excerpt: s.summary
      }))
  }
}

watch(query, () => {
  runSearch()
})
</script>

<template>
  <div class="search-box">
    <div class="search-input-row">
      <input
        v-model="query"
        type="search"
        placeholder="输入品牌名（如 闪电鼠）、优惠码（如 sd88）、协议（VLESS）或关键词..."
        class="search-input"
      />
    </div>

    <p v-if="!pagefindReady" class="search-hint">
      提示：当前处于开发模式或尚未加载 Pagefind 静态索引，已启用本地品牌数据库即时检索；正式构建后（<code>npm run docs:build</code>）将自动启用全站 Pagefind 索引。
    </p>

    <div v-if="loading" class="search-status">检索中...</div>

    <div v-else-if="query && results.length === 0" class="search-status">
      未找到与 “{{ query }}” 相关的页面，建议尝试搜索品牌名、IEPL、IPLC、VLESS 或 Clash。
    </div>

    <div v-else class="search-results">
      <a v-for="r in results" :key="r.url" :href="r.url" class="search-item lab-card">
        <div class="search-item-title">{{ r.title }}</div>
        <div class="search-item-excerpt" v-html="r.excerpt"></div>
      </a>
    </div>
  </div>
</template>

<style scoped>
.search-box {
  margin: 20px 0;
}
.search-input {
  width: 100%;
  padding: 12px 16px;
  border-radius: 10px;
  border: 1px solid #cbd5e1;
  font-size: 15px;
  background: #ffffff;
}
.search-input:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
}
.search-hint,
.search-status {
  margin: 12px 0;
  font-size: 13px;
  color: #64748b;
}
.search-results {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 16px;
}
.search-item {
  display: block;
  text-decoration: none !important;
}
.search-item-title {
  font-size: 16px;
  font-weight: 700;
  color: #1d4ed8;
  margin-bottom: 6px;
}
.search-item-excerpt {
  font-size: 13px;
  color: #475569;
  line-height: 1.6;
}
</style>
