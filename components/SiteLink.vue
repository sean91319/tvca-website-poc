<script setup lang="ts">
const props = defineProps<{ to: string }>()
const external = computed(() => !props.to.startsWith('/') || props.to.startsWith('//'))
</script>
<template>
  <a v-if="external" :href="to" :target="to.startsWith('http') ? '_blank' : undefined" :rel="to.startsWith('http') ? 'noopener noreferrer' : undefined"><slot /></a>
  <NuxtLink v-else :to="to"><slot /></NuxtLink>
</template>
