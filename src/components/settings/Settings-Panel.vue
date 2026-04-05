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

<style scoped>
.settings-toggle {
  position: fixed;
  left: 1rem;
  top: 1rem;
  z-index: 101;
}

.settings-panel {
  position: fixed;
  left: -280px;
  top: 0;
  width: 250px;
  height: 100vh;
  background: var(--hc-bg);
  border-right: 2px solid var(--hc-primary);
  padding: 1rem;
  transition: left 0.25s ease;
  z-index: 100;
}

.settings-panel.open {
  left: 0;
}
</style>
