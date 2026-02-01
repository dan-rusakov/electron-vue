<script setup lang="ts">
import { RiSaveLine } from '@remixicon/vue';
import { Button } from '@renderer/shared/ui/button';
import { Input } from '@renderer/shared/ui/input';
import { RouterLink, RouterView } from 'vue-router';
</script>

<template>
  <nav class="flex gap-2">
    <RouterLink to="/">Go to Home</RouterLink>
    <RouterLink to="/about">Go to About</RouterLink>
  </nav>
  <main class="mt-4">
    <RouterView />
  </main>
  <Button>Click me</Button>
  <Button variant="destructive">Click me</Button>
  <Button variant="outline">Click me</Button>
  <Button variant="secondary">Click me</Button>
  <Button variant="ghost">Click me</Button>
  <Button variant="link">Click me</Button>
  <Input />
  <RiSaveLine />
</template>
