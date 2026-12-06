<script setup>
import { computed, ref } from 'vue'
import servicesData from '../../../../src/data/services.json'
import AffiliateLink from './AffiliateLink.vue'

const props = defineProps({
  brandIds: {
    type: Array,
    default: () => ['shandianshu', 'dalaoyun', 'liulianyun']
  },
  notes: {
    type: Object,
    default: () => ({})
  }
})

const brands = computed(() => {
  return props.brandIds
    .map((id) => servicesData.services.find((s) => s.id === id))
    .filter(Boolean)
})

const copiedId = ref('')
async function copyCoupon(id, code) {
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
  <div class="brand-rec-grid">
    <article v-for="b in brands" :key="b.id" class="brand-rec-card lab-card">
      <div class="brand-rec-top">
        <div>
          <div class="brand-rec-badges">
            <span class="lab-badge lab-badge--primary tabular-nums">Rank #{{ b.rank }}</span>
            <span v-if="b.isPrimary" class="lab-badge lab-badge--verified">实验室主推</span>
            <span class="lab-badge lab-badge--neutral">{{ b.lineType }}</span>
            <span class="lab-badge lab-badge--neutral">{{ b.protocol }}</span>
          </div>
          <h3 class="brand-rec-name">
            <a :href="`/brands/${b.slug}.html`">{{ b.name }}</a>
          </h3>
        </div>
        <div class="brand-rec-price">
          <span class="price-lbl">起步价</span>
          <strong class="price-val tabular-nums">{{ b.startingPriceLabel }}</strong>
        </div>
      </div>

      <p class="brand-rec-summary">{{ notes[b.id] || b.summary }}</p>

      <div class="brand-rec-actions">
        <AffiliateLink :href="b.affiliateUrl" :label="`前往${b.name}官网`" :show-disclosure="false" />
        <a :href="`/brands/${b.slug}.html`" class="lab-btn lab-btn--outline">查看完整档案</a>
        <button
          v-if="b.couponCode"
          type="button"
          class="coupon-pill"
          @click="copyCoupon(b.id, b.couponCode)"
        >
          <span>优惠码: {{ b.couponCode }}</span>
          <span style="color:#2563eb; font-size:11px;">{{ copiedId === b.id ? '已复制' : '复制' }}</span>
        </button>
      </div>
    </article>
  </div>
</template>

<style scoped>
.brand-rec-grid {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin: 16px 0 24px;
}

.brand-rec-card {
  padding: 18px 20px;
}

.brand-rec-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  flex-wrap: wrap;
}

.brand-rec-badges {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 8px;
}

.brand-rec-name {
  margin: 0;
  font-size: 18px;
  font-weight: 700;
}

.brand-rec-name a {
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.brand-rec-name a:hover {
  color: var(--vp-c-brand-1);
}

.brand-rec-price {
  text-align: right;
  background: var(--vp-c-bg-alt);
  border: 1px solid var(--vp-c-border);
  border-radius: 8px;
  padding: 6px 12px;
}

.price-lbl {
  display: block;
  font-size: 11px;
  color: var(--vp-c-text-3);
}

.price-val {
  font-size: 16px;
  color: var(--vp-c-brand-1);
}

.brand-rec-summary {
  margin: 10px 0 14px;
  font-size: 14px;
  line-height: 1.65;
  color: var(--vp-c-text-2);
}

.brand-rec-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px;
}
</style>
