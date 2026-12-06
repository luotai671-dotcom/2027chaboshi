<script setup>
defineProps({
  href: { type: String, required: true },
  label: { type: String, default: '前往官方注册入口' },
  variant: { type: String, default: 'primary' },
  showDisclosure: { type: Boolean, default: true }
})
</script>

<template>
  <div class="affiliate-cta-wrap">
    <a
      :href="href"
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      :class="['lab-btn', variant === 'outline' ? 'lab-btn--outline' : 'lab-btn--primary']"
    >
      <span>{{ label }}</span>
      <span aria-hidden="true">↗</span>
    </a>
    <p v-if="showDisclosure" class="affiliate-disclosure">
      含推广链接，通过链接注册可能为本站带来佣金。本站仅提供客观评测与信息整理，不代表品牌官方，亦不擅自承诺退款或服务质量。
    </p>
  </div>
</template>

<style scoped>
.affiliate-cta-wrap {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
}
</style>
