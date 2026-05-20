<script setup>
import { ref } from 'vue'
import ChildDemo from './ChildDemo.vue'
import GoBack from '@/components/GoBack.vue'
const message = ref('Hello')
</script>

<template>
<ChildDemo>
  <template #header>
    <h1>Here might be a page title</h1>
  </template>

  <template #default>
    <p>A paragraph for the main content.</p>
    <p>And another one.</p>
  </template>

  <template #footer>
    <p>Here's some contact info</p>
  </template>
</ChildDemo>
</template>