<template>
    Mouse position:{{ x }},{{ y }}
</template>

<script setup>
import { useMouse } from '@/hooks/useMouse'
const {x,y}=useMouse()
</script>

<style scoped>

</style>