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
