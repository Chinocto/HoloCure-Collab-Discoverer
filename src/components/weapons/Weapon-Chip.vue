<script setup lang="ts">
    defineProps<{
        name: string
        removalText: string
    }>();

    const emit = defineEmits<{
        remove: [string]
    }>();
</script>

<template>
    <li :key="name" class="weapon-entry">
        <span>{{ name }}</span>
        <button class="hc-btn remove" @click="emit('remove', name)">{{ removalText }}</button>
    </li>
</template>

<style scoped>
.weapon-entry {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--hc-bg);
  border: 1px solid var(--hc-border);
  border-radius: 4px;
  padding: 8px 12px;
}

.weapon-entry span {
  font-size: 8px;
  color: var(--hc-text);
}
</style>
