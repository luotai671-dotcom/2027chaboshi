<script setup>
import { computed, ref } from 'vue'
import servicesData from '../../../../src/data/services.json'
import AffiliateLink from './AffiliateLink.vue'

const props = defineProps({
  brandId: { type: String, required: true }
})

const brand = computed(() =>
  servicesData.services.find((s) => s.id === props.brandId)
)

const copied = ref(false)
async function copyCoupon(code) {
  if (!code) return
  try {
    await navigator.clipboard.writeText(code)
    copied.value = true
    setTimeout(() => (copied.value = false), 1800)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div v-if="brand" class="profile-card lab-card">
    <div class="profile-top">
      <div>
        <div class="profile-badges">
          <span class="lab-badge lab-badge--primary tabular-nums">Rank #{{ brand.rank }}</span>
          <span v-if="brand.isPrimary" class="lab-badge lab-badge--verified">实验室主推品牌</span>
          <span class="lab-badge lab-badge--neutral">{{ brand.lineType }}</span>
          <span class="lab-badge lab-badge--neutral">{{ brand.protocol }}</span>
        </div>
        <h2 class="profile-name">{{ brand.name }}（{{ brand.slug }}）基础档案卡</h2>
        <p class="profile-summary">{{ brand.summary }}</p>
      </div>
      <div class="profile-price-box">
        <span class="price-label">已知起步价</span>
        <strong class="price-value tabular-nums">{{ brand.startingPriceLabel }}</strong>
      </div>
    </div>

    <div class="profile-meta-grid">
      <div class="meta-item">
        <span class="meta-k">专属优惠码</span>
        <span class="meta-v">
          <button
            v-if="brand.couponCode"
            type="button"
            class="coupon-pill"
            @click="copyCoupon(brand.couponCode)"
          >
            <span>{{ brand.couponCode }}</span>
            <span class="copy-hint">{{ copied ? '已复制' : '复制' }}</span>
          </button>
          <span v-else class="muted">暂无公开优惠码</span>
        </span>
      </div>
      <div class="meta-item">
        <span class="meta-k">基础参数核验</span>
        <span class="meta-v">
          <span class="lab-badge lab-badge--verified">{{ brand.verification.baseInfo }}</span>
        </span>
      </div>
      <div class="meta-item">
        <span class="meta-k">晚高峰实测状态</span>
        <span class="meta-v">
          <span class="lab-badge lab-badge--pending">{{ brand.verification.speedTest }}</span>
        </span>
      </div>
      <div class="meta-item">
        <span class="meta-k">数据更新日期</span>
        <span class="meta-v tabular-nums">{{ servicesData.meta.lastUpdated }}</span>
      </div>
    </div>

    <div class="profile-actions">
      <AffiliateLink
        :href="brand.affiliateUrl"
        :label="`前往 ${brand.name} 官方注册入口`"
      />
    </div>
  </div>
</template>

<style scoped>
.profile-card {
  margin: 16px 0 28px;
  background: linear-gradient(180deg, #f8fafc 0%, #ffffff 100%);
}
.profile-top {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  align-items: flex-start;
  flex-wrap: wrap;
}
.profile-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 10px;
}
.profile-name {
  margin: 0 0 6px !important;
  border: none !important;
  padding: 0 !important;
  font-size: 22px !important;
}
.profile-summary {
  margin: 0;
  color: #475569;
  font-size: 14px;
  line-height: 1.65;
  max-width: 640px;
}
.profile-price-box {
  background: #eff6ff;
  border: 1px solid #bfdbfe;
  border-radius: 10px;
  padding: 12px 18px;
  text-align: right;
  min-width: 130px;
}
.price-label {
  display: block;
  font-size: 12px;
  color: #475569;
}
.price-value {
  font-size: 22px;
  color: #1d4ed8;
}
.profile-meta-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
  gap: 12px;
  margin: 18px 0;
  padding: 14px 0;
  border-top: 1px solid #e2e8f0;
  border-bottom: 1px solid #e2e8f0;
}
.meta-item {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.meta-k {
  font-size: 12px;
  color: #64748b;
}
.meta-v {
  font-size: 13px;
  font-weight: 500;
}
.copy-hint {
  font-size: 11px;
  color: #2563eb;
}
.muted {
  color: #94a3b8;
}
.profile-actions {
  margin-top: 8px;
}
</style>
