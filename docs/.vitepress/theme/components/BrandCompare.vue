<script setup>
import { computed, ref } from 'vue'
import servicesData from '../../../../src/data/services.json'

const allServices = servicesData.services
const selectedIds = ref(['shandianshu', 'dalaoyun', 'liulianyun'])

const presets = [
  { label: '前三甲对比：闪电鼠 vs 大佬云 vs 榴莲云', ids: ['shandianshu', 'dalaoyun', 'liulianyun'] },
  { label: '15元中端档：神行加速 vs 云界线 vs 光速云 vs 速界', ids: ['shenxingjiasu', 'yunjiexian', 'guangsuyun', 'sujie'] },
  { label: '8元以下极低门槛：光年梯 vs 闪电鼠 vs 环球梯', ids: ['guangnianti', 'shandianshu', 'huanqiuti'] }
]

const selectedBrands = computed(() =>
  selectedIds.value
    .map((id) => allServices.find((s) => s.id === id))
    .filter(Boolean)
)

function toggleBrand(id) {
  const idx = selectedIds.value.indexOf(id)
  if (idx >= 0) {
    if (selectedIds.value.length > 2) {
      selectedIds.value.splice(idx, 1)
    }
  } else if (selectedIds.value.length < 4) {
    selectedIds.value.push(id)
  }
}

function applyPreset(ids) {
  selectedIds.value = [...ids]
}
</script>

<template>
  <div class="compare-tool">
    <div class="lab-card preset-box">
      <div class="preset-title">快速对比预设（选择 2–4 家品牌）：</div>
      <div class="preset-row">
        <button
          v-for="p in presets"
          :key="p.label"
          type="button"
          class="filter-pill"
          @click="applyPreset(p.ids)"
        >
          {{ p.label }}
        </button>
      </div>
      <div class="brand-picker">
        <button
          v-for="s in allServices"
          :key="s.id"
          type="button"
          :class="['pick-chip', { selected: selectedIds.includes(s.id) }]"
          @click="toggleBrand(s.id)"
        >
          #{{ s.rank }} {{ s.name }}
        </button>
      </div>
    </div>

    <div class="compare-table-wrap">
      <table class="compare-table">
        <thead>
          <tr>
            <th>对比维度</th>
            <th v-for="b in selectedBrands" :key="b.id">
              <div class="th-brand">
                <span>#{{ b.rank }} {{ b.name }}</span>
                <span v-if="b.isPrimary" class="lab-badge lab-badge--primary">主推</span>
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>已知起步价</td>
            <td v-for="b in selectedBrands" :key="b.id" class="tabular-nums font-bold">
              {{ b.startingPriceLabel }}
            </td>
          </tr>
          <tr>
            <td>线路传输架构</td>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.lineType }}</td>
          </tr>
          <tr>
            <td>核心代理协议</td>
            <td v-for="b in selectedBrands" :key="b.id">{{ b.protocol }}</td>
          </tr>
          <tr>
            <td>专属优惠码</td>
            <td v-for="b in selectedBrands" :key="b.id">
              <code>{{ b.couponCode || '暂无' }}</code>
            </td>
          </tr>
          <tr>
            <td>适用核心场景</td>
            <td v-for="b in selectedBrands" :key="b.id">
              {{ b.scenarios.join('、') }}
            </td>
          </tr>
          <tr>
            <td>测速/解锁核验</td>
            <td v-for="b in selectedBrands" :key="b.id">
              <span class="lab-badge lab-badge--pending">{{ b.verification.speedTest }}</span>
            </td>
          </tr>
          <tr>
            <td>深度档案与入口</td>
            <td v-for="b in selectedBrands" :key="b.id">
              <div class="cell-actions">
                <a
                  :href="b.affiliateUrl"
                  target="_blank"
                  rel="nofollow sponsored noopener noreferrer"
                  class="lab-btn lab-btn--primary btn-sm"
                >
                  官方注册 ↗
                </a>
                <a :href="`/brands/${b.slug}`" class="lab-btn lab-btn--outline btn-sm">
                  深度档案
                </a>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p class="affiliate-disclosure">
      注：含推广链接，通过链接注册可能为本站带来佣金。对比表仅展示已核验基础参数，未实测字段均如实标注。
    </p>
  </div>
</template>

<style scoped>
.preset-box {
  background: #f8fafc;
  margin-bottom: 16px;
}
.preset-title {
  font-size: 13px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 10px;
}
.preset-row {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}
.filter-pill {
  padding: 5px 12px;
  border-radius: 999px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  font-size: 12px;
  cursor: pointer;
}
.filter-pill:hover {
  border-color: #2563eb;
  color: #2563eb;
}
.brand-picker {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.pick-chip {
  padding: 4px 10px;
  border-radius: 6px;
  border: 1px solid #e2e8f0;
  background: #ffffff;
  font-size: 12px;
  color: #475569;
  cursor: pointer;
}
.pick-chip.selected {
  background: #eff6ff;
  border-color: #2563eb;
  color: #1d4ed8;
  font-weight: 600;
}
.compare-table-wrap {
  overflow-x: auto;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
}
.compare-table {
  width: 100%;
  border-collapse: collapse;
  margin: 0 !important;
  font-size: 13px;
}
.compare-table th,
.compare-table td {
  padding: 12px 14px;
  border-bottom: 1px solid #e2e8f0;
  text-align: left;
  vertical-align: top;
}
.compare-table th {
  background: #f8fafc;
  font-weight: 700;
}
.th-brand {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.cell-actions {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.btn-sm {
  padding: 5px 10px;
  font-size: 12px;
}
</style>
