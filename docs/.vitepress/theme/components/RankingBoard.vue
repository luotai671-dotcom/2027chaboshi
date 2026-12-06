<script setup>
import { computed, ref } from 'vue'
import servicesData from '../../../../src/data/services.json'

const props = defineProps({
  defaultLineFilter: { type: String, default: 'all' },
  defaultPriceFilter: { type: String, default: 'all' },
  priorityOrder: { type: Array, default: () => [] },
  limit: { type: Number, default: 18 }
})

const lineFilter = ref(props.defaultLineFilter)
const priceFilter = ref(props.defaultPriceFilter)
const onlyCoupon = ref(false)
const sortBy = ref('rank')
const copiedId = ref('')

const filteredList = computed(() => {
  let list = [...servicesData.services]

  if (lineFilter.value !== 'all') {
    list = list.filter((item) => item.lineCategory.includes(lineFilter.value))
  }
  if (priceFilter.value === 'budget') {
    list = list.filter((item) => item.startingPrice <= 10)
  } else if (priceFilter.value === 'mid') {
    list = list.filter((item) => item.startingPrice > 10 && item.startingPrice <= 20)
  } else if (priceFilter.value === 'premium') {
    list = list.filter((item) => item.startingPrice > 20)
  }
  if (onlyCoupon.value) {
    list = list.filter((item) => Boolean(item.couponCode))
  }

  if (sortBy.value === 'price-asc') {
    list.sort((a, b) => a.startingPrice - b.startingPrice || a.rank - b.rank)
  } else if (sortBy.value === 'price-desc') {
    list.sort((a, b) => b.startingPrice - a.startingPrice || a.rank - b.rank)
  } else if (props.priorityOrder.length > 0) {
    list.sort((a, b) => {
      const ia = props.priorityOrder.indexOf(a.id)
      const ib = props.priorityOrder.indexOf(b.id)
      if (ia !== -1 && ib !== -1) return ia - ib
      if (ia !== -1) return -1
      if (ib !== -1) return 1
      return a.rank - b.rank
    })
  } else {
    list.sort((a, b) => a.rank - b.rank)
  }

  return list.slice(0, props.limit)
})

async function copyCode(id, code) {
  if (!code) return
  try {
    await navigator.clipboard.writeText(code)
    copiedId.value = id
    setTimeout(() => {
      if (copiedId.value === id) copiedId.value = ''
    }, 1800)
  } catch {
    copiedId.value = ''
  }
}
</script>

<template>
  <div class="ranking-board">
    <div class="filter-bar lab-card">
      <div class="filter-group">
        <label>线路架构</label>
        <div class="pill-row">
          <button
            v-for="opt in [
              { v: 'all', l: '全部' },
              { v: 'IEPL', l: 'IEPL 专线' },
              { v: 'IPLC', l: 'IPLC 专线' },
              { v: '内网专线', l: '内网专线' }
            ]"
            :key="opt.v"
            type="button"
            :class="['filter-pill', { active: lineFilter === opt.v }]"
            @click="lineFilter = opt.v"
          >
            {{ opt.l }}
          </button>
        </div>
      </div>

      <div class="filter-group">
        <label>起步预算</label>
        <div class="pill-row">
          <button
            v-for="opt in [
              { v: 'all', l: '不限' },
              { v: 'budget', l: '≤10元/月' },
              { v: 'mid', l: '15–20元/月' },
              { v: 'premium', l: '22元+/月' }
            ]"
            :key="opt.v"
            type="button"
            :class="['filter-pill', { active: priceFilter === opt.v }]"
            @click="priceFilter = opt.v"
          >
            {{ opt.l }}
          </button>
        </div>
      </div>

      <div class="filter-controls">
        <label class="checkbox-label">
          <input v-model="onlyCoupon" type="checkbox" />
          <span>仅看有优惠码</span>
        </label>
        <select v-model="sortBy" class="sort-select" aria-label="排序方式">
          <option value="rank">按实验室综合排名</option>
          <option value="price-asc">按起步价从低到高</option>
          <option value="price-desc">按起步价从高到低</option>
        </select>
      </div>
    </div>

    <div class="result-meta">
      <span>共匹配 <strong class="tabular-nums">{{ filteredList.length }}</strong> 家品牌</span>
      <span class="disclosure-inline">含推广链接，通过链接注册可能为本站带来佣金</span>
    </div>

    <div class="board-list">
      <article
        v-for="(item, idx) in filteredList"
        :key="item.id"
        :class="['brand-row lab-card', { 'is-primary': item.isPrimary }]"
      >
        <div class="brand-rank-col">
          <span :class="['rank-num tabular-nums', { top3: (priorityOrder.length ? idx + 1 : item.rank) <= 3 }]">
            #{{ priorityOrder.length ? idx + 1 : item.rank }}
          </span>
          <span v-if="item.isPrimary" class="lab-badge lab-badge--primary">主推</span>
        </div>

        <div class="brand-main-col">
          <div class="brand-title-line">
            <a :href="`/brands/${item.slug}`" class="brand-title-link">{{ item.name }}</a>
            <span class="lab-badge lab-badge--neutral">{{ item.lineType }}</span>
            <span class="lab-badge lab-badge--neutral">{{ item.protocol }}</span>
          </div>
          <p class="brand-desc">{{ item.summary }}</p>
          <div class="brand-tags">
            <span v-for="sc in item.scenarios.slice(0, 4)" :key="sc" class="tag-chip">
              {{ sc }}
            </span>
          </div>
        </div>

        <div class="brand-price-col">
          <div class="price-tag tabular-nums">{{ item.startingPriceLabel }}</div>
          <button
            v-if="item.couponCode"
            type="button"
            class="coupon-pill"
            @click="copyCode(item.id, item.couponCode)"
          >
            <span>码: {{ item.couponCode }}</span>
            <span class="copy-state">{{ copiedId === item.id ? '已复制' : '复制' }}</span>
          </button>
          <span v-else class="no-coupon">无公开优惠码</span>
        </div>

        <div class="brand-action-col">
          <a
            :href="item.affiliateUrl"
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            class="lab-btn lab-btn--primary"
          >
            官网入口 ↗
          </a>
          <a :href="`/brands/${item.slug}`" class="lab-btn lab-btn--outline">
            查看评测
          </a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.ranking-board {
  margin: 20px 0;
}
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: center;
  justify-content: space-between;
  background: #f8fafc;
}
.filter-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.filter-group label {
  font-size: 12px;
  font-weight: 600;
  color: #64748b;
}
.pill-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.filter-pill {
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #334155;
  font-size: 13px;
  cursor: pointer;
}
.filter-pill.active {
  background: #2563eb;
  border-color: #2563eb;
  color: #ffffff;
  font-weight: 600;
}
.filter-controls {
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
}
.checkbox-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #334155;
  cursor: pointer;
}
.sort-select {
  padding: 6px 10px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  font-size: 13px;
  color: #0f172a;
}
.result-meta {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin: 14px 0 10px;
  font-size: 13px;
  color: #475569;
}
.disclosure-inline {
  font-size: 12px;
  color: #64748b;
}
.board-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.brand-row {
  display: grid;
  grid-template-columns: 72px 1fr 145px 150px;
  gap: 16px;
  align-items: center;
}
.brand-row.is-primary {
  border-color: #93c5fd;
  background: linear-gradient(90deg, #eff6ff 0%, #ffffff 35%);
}
.brand-rank-col {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.rank-num {
  font-size: 22px;
  font-weight: 800;
  color: #475569;
}
.rank-num.top3 {
  color: #2563eb;
}
.brand-title-line {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-bottom: 6px;
}
.brand-title-link {
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
  text-decoration: none;
}
.brand-title-link:hover {
  color: #2563eb;
}
.brand-desc {
  margin: 0 0 8px;
  font-size: 13px;
  color: #475569;
  line-height: 1.55;
}
.brand-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.tag-chip {
  font-size: 11px;
  padding: 2px 7px;
  border-radius: 4px;
  background: #f1f5f9;
  color: #475569;
}
.brand-price-col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
}
.price-tag {
  font-size: 18px;
  font-weight: 700;
  color: #0f172a;
}
.copy-state {
  font-size: 11px;
  color: #2563eb;
}
.no-coupon {
  font-size: 12px;
  color: #94a3b8;
}
.brand-action-col {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

@media (max-width: 820px) {
  .brand-row {
    grid-template-columns: 1fr;
    gap: 12px;
  }
  .brand-rank-col {
    flex-direction: row;
    justify-content: flex-start;
  }
  .brand-action-col {
    flex-direction: row;
  }
}
</style>
