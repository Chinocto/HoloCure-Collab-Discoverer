<script setup lang="ts">
    defineProps<{
        name: string
        collabList: {weapon1: string, weapon2: string, state?: boolean}[]
    }>();
</script>

<template>
    <p>{{ name }}</p>
    <ul class="run-collab-list">
        <li v-for="collab in collabList" :key="collab.weapon1 + collab.weapon2">
            <span>{{ collab.weapon1 }} + {{ collab.weapon2 }}</span>
            <div class="btn-row">
                <slot :collab="collab" />
            </div>
        </li>
    </ul>
</template>