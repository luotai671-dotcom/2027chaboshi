<script setup>
import { computed } from 'vue'
import servicesData from '../../../../src/data/services.json'

const services = servicesData.services

const priceStats = computed(() => {
  const budget = services.filter((s) => s.startingPrice <= 10).length
  const mid = services.filter((s) => s.startingPrice > 10 && s.startingPrice <= 20).length
  const premium = services.filter((s) => s.startingPrice > 20).length
  return [
    { label: '高性价比档 (7–10元/月)', count: budget, pct: Math.round((budget / services.length) * 100), color: '#2563EB' },
    { label: '中端均衡档 (15–20元/月)', count: mid, pct: Math.round((mid / services.length) * 100), color: '#059669' },
    { label: '中高端档 (22–30元/月)', count: premium, pct: Math.round((premium / services.length) * 100), color: '#475569' }
  ]
})

const lineStats = computed(() => {
  const iepl = services.filter((s) => s.lineCategory.includes('IEPL')).length
  const iplc = services.filter((s) => s.lineCategory.includes('IPLC')).length
  const intranet = services.filter((s) => s.lineCategory.includes('内网专线')).length
  const pending = services.filter((s) => s.lineCategory.includes('待核验')).length
  return [
    { label: '含 IEPL 专线架构', count: iepl },
    { label: 'IPLC 专线架构', count: iplc },
    { label: '含内网专线组合', count: intranet },
    { label: '专线类型待核验', count: pending }
  ]
})
</script>

<template>
  <div class="viz-grid">
    <div class="lab-card">
      <h3 class="viz-title">18 家收录品牌起步价分布</h3>
      <div class="bar-list">
        <div v-for="item in priceStats" :key="item.label" class="bar-row">
          <div class="bar-meta">
            <span>{{ item.label }}</span>
            <span class="tabular-nums"><strong>{{ item.count }} 家</strong> ({{ item.pct }}%)</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill" :style="{ width: `${item.pct}%`, background: item.color }"></div>
          </div>
        </div>
      </div>
    </div>

    <div class="lab-card">
      <h3 class="viz-title">传输架构与协议覆盖</h3>
      <div class="stat-cards">
        <div v-for="l in lineStats" :key="l.label" class="stat-mini">
          <span class="stat-num tabular-nums">{{ l.count }}</span>
          <span class="stat-lbl">{{ l.label }}</span>
        </div>
      </div>
      <p class="viz-note">
        协议口径：当前收录的 <strong>18 / 18</strong> 家品牌均已核验支持 <strong>VLESS</strong> 协议。
      </p>
    </div>
  </div>
</template>

<style scoped>
.viz-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
  gap: 16px;
  margin: 20px 0;
}
.viz-title {
  margin: 0 0 14px !important;
  font-size: 16px !important;
}
.bar-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.bar-meta {
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  margin-bottom: 5px;
}
.bar-track {
  height: 10px;
  border-radius: 999px;
  background: #f1f5f9;
  overflow: hidden;
}
.bar-fill {
  height: 100%;
  border-radius: 999px;
}
.stat-cards {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px;
}
.stat-mini {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 10px 12px;
  display: flex;
  flex-direction: column;
}
.stat-num {
  font-size: 20px;
  font-weight: 800;
  color: #0f172a;
}
.stat-lbl {
  font-size: 12px;
  color: #64748b;
}
.viz-note {
  margin: 12px 0 0;
  font-size: 12px;
  color: #475569;
}
</style>
