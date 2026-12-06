<script setup>
import DefaultTheme from 'vitepress/theme'
import BreadcrumbBar from './components/BreadcrumbBar.vue'
import MatrixFooter from './components/MatrixFooter.vue'

const { Layout } = DefaultTheme
</script>

<template>
  <Layout>
    <template #doc-before>
      <BreadcrumbBar />
    </template>
    <template #layout-bottom>
      <MatrixFooter />
    </template>
  </Layout>
</template>
