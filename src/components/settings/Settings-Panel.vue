<script setup lang="ts">
import { ref } from 'vue';
import DataManip from './Data-Manip.vue';

const settingsOpen = ref(false);

</script>

<template>
    <button class="settings-toggle hc-btn" @click="settingsOpen = true" v-show="!settingsOpen">⚙</button>

    <Teleport to="body">
        <div class="settings-panel" :class="{ open: settingsOpen }">
            <button class="hc-btn" @click="settingsOpen = false">X</button><br>
            <DataManip />
        </div>
    </Teleport>
</template>