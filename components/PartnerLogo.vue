<script setup lang="ts">
import type { Partner } from '~/data/partners'

const props = defineProps<{ partner: Partner }>()

// Clickable only when we have a confirmed website; otherwise render a static tile.
const tag = computed(() => (props.partner.url ? 'a' : 'div'))
</script>

<template>
  <component
    :is="tag"
    :href="partner.url"
    :target="partner.url ? '_blank' : undefined"
    :rel="partner.url ? 'noopener noreferrer' : undefined"
    :title="partner.url ? `Visit ${partner.name}` : partner.name"
    class="group flex items-center justify-center bg-white border border-secondary-foreground/10 p-8 lg:p-10 transition-all duration-300"
    :class="partner.url ? 'hover:border-primary/40 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary' : 'cursor-default'"
  >
    <img
      :src="partner.logo"
      :alt="`${partner.name} logo`"
      loading="lazy"
      class="max-h-20 lg:max-h-24 w-auto max-w-full object-contain transition-transform duration-300"
      :class="partner.url ? 'group-hover:scale-[1.04]' : ''"
    >
  </component>
</template>
