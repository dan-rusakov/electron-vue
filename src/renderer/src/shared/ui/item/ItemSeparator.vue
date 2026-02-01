<script setup lang="ts">
import type { SeparatorProps } from 'reka-ui';
import type { HTMLAttributes } from 'vue';
import { cn } from '@renderer/shared/lib/utils';
import { Separator } from '@renderer/shared/ui/separator';

const props = defineProps<SeparatorProps & { class?: HTMLAttributes['class'] }>();
</script>

<template>
  <Separator data-slot="item-separator" orientation="horizontal" :class="cn('my-0', props.class)" />
</template>
