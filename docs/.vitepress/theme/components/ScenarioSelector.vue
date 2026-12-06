<script setup>
import { computed, ref } from 'vue'
import servicesData from '../../../../src/data/services.json'

const budget = ref(15)
const linePref = ref('any')
const scenario = ref('all')

const recommendations = computed(() => {
  return servicesData.services
    .filter((s) => s.startingPrice <= budget.value)
    .filter((s) => {
      if (linePref.value === 'any') return true
      return s.lineCategory.includes(linePref.value)
    })
    .map((s) => {
      let score = 100 - s.rank * 2
      if (s.isPrimary) score += 15
      if (scenario.value !== 'all' && s.scenarios.includes(scenario.value)) score += 12
      if (s.couponCode) score += 4
      return { ...s, matchScore: score }
    })
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 5)
})
</script>

<template>
  <div class="selector-wrap lab-card">
    <div class="selector-grid">
      <div class="control-item">
        <label>1. 每月可接受起步预算（当前上限：<strong class="tabular-nums">{{ budget }}元/月</strong>）</label>
        <input v-model.number="budget" type="range" min="7" max="30" step="1" class="range-input" />
        <div class="range-marks tabular-nums">
          <span>7元</span>
          <span>15元</span>
          <span>20元</span>
          <span>30元</span>
        </div>
      </div>

      <div class="control-item">
        <label>2. 线路技术偏好</label>
        <select v-model="linePref" class="select-input">
          <option value="any">不限（综合性价比优先）</option>
          <option value="IEPL">IEPL 专线（主流低延迟）</option>
          <option value="IPLC">IPLC 专线（点对点跨境）</option>
          <option value="内网专线">内网专线组合</option>
        </select>
      </div>

      <div class="control-item">
        <label>3. 主要使用场景</label>
        <select v-model="scenario" class="select-input">
          <option value="all">全场景均衡</option>
          <option value="新手入门">新手入门 / 月付试错</option>
          <option value="AI办公">AI 办公（ChatGPT / Claude / Gemini）</option>
          <option value="性价比首选">极致性价比 / 学生党</option>
          <option value="备用线路">多机场备用线路</option>
        </select>
      </div>
    </div>

    <div class="rec-header">
      <strong>匹配推荐结果（Top {{ recommendations.length }}）</strong>
      <span class="disclosure-inline">含推广链接，通过链接注册可能为本站带来佣金</span>
    </div>

    <div v-if="recommendations.length === 0" class="empty-state">
      当前筛选条件下暂无匹配品牌，请适当提高预算上限或切换线路偏好。
    </div>

    <div v-else class="rec-list">
      <div v-for="item in recommendations" :key="item.id" class="rec-card">
        <div class="rec-info">
          <div class="rec-title">
            <span class="lab-badge lab-badge--primary tabular-nums">#{{ item.rank }}</span>
            <a :href="`/brands/${item.slug}`">{{ item.name }}</a>
            <span class="lab-badge lab-badge--neutral">{{ item.startingPriceLabel }}</span>
            <span class="lab-badge lab-badge--neutral">{{ item.lineType }}</span>
          </div>
          <p class="rec-reason">{{ item.summary }}</p>
        </div>
        <div class="rec-cta">
          <a
            :href="item.affiliateUrl"
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            class="lab-btn lab-btn--primary"
          >
            官网注册 ↗
          </a>
          <a :href="`/brands/${item.slug}`" class="lab-btn lab-btn--outline">详情</a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.selector-wrap {
  background: #f8fafc;
  margin: 20px 0;
}
.selector-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 18px;
  margin-bottom: 20px;
}
.control-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.control-item label {
  font-size: 13px;
  font-weight: 600;
  color: #0f172a;
}
.range-input {
  width: 100%;
  accent-color: #2563eb;
}
.range-marks {
  display: flex;
  justify-content: space-between;
  font-size: 11px;
  color: #64748b;
}
.select-input {
  padding: 8px 10px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  font-size: 13px;
}
.rec-header {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 14px;
}
.disclosure-inline {
  font-size: 12px;
  color: #64748b;
}
.rec-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.rec-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 14px 16px;
  flex-wrap: wrap;
}
.rec-info {
  flex: 1;
  min-width: 240px;
}
.rec-title {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 6px;
}
.rec-title a {
  font-weight: 700;
  font-size: 16px;
  color: #0f172a;
  text-decoration: none;
}
.rec-reason {
  margin: 0;
  font-size: 13px;
  color: #475569;
}
.rec-cta {
  display: flex;
  gap: 8px;
}
.empty-state {
  padding: 20px;
  background: #ffffff;
  border-radius: 8px;
  text-align: center;
  color: #64748b;
}
</style>
