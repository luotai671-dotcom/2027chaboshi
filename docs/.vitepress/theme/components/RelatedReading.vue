<script setup>
defineProps({
  title: { type: String, default: '相关推荐与同主题延伸阅读' },
  items: {
    type: Array,
    required: true
    // [{ title, desc, href, tag }]
  }
})
</script>

<template>
  <section class="related-reading" aria-label="相关推荐">
    <h2 class="related-reading__heading">{{ title }}</h2>
    <div class="related-reading__grid">
      <a
        v-for="item in items"
        :key="item.href"
        :href="item.href"
        class="related-card lab-card"
      >
        <span v-if="item.tag" class="lab-badge lab-badge--primary">{{ item.tag }}</span>
        <strong class="related-card__title">{{ item.title }}</strong>
        <p class="related-card__desc">{{ item.desc }}</p>
        <span class="related-card__more">阅读详情 →</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.related-reading {
  margin-top: 36px;
  padding-top: 24px;
  border-top: 1px solid var(--vp-c-border);
}

.related-reading__heading {
  font-size: 18px;
  font-weight: 700;
  margin: 0 0 16px;
  border-top: none;
  padding-top: 0;
}

.related-reading__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.related-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  text-decoration: none !important;
  color: inherit;
  padding: 16px;
}

.related-card__title {
  font-size: 15px;
  font-weight: 700;
  color: var(--vp-c-text-1);
  line-height: 1.4;
}

.related-card:hover .related-card__title {
  color: var(--vp-c-brand-1);
}

.related-card__desc {
  margin: 0;
  font-size: 13px;
  line-height: 1.55;
  color: var(--vp-c-text-2);
  flex: 1;
}

.related-card__more {
  font-size: 12.5px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

@media (max-width: 640px) {
  .related-reading__grid {
    grid-template-columns: 1fr;
  }
}
</style>
