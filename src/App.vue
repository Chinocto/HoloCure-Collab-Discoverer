<script setup lang="ts">
import WeaponList from './components/weapons/Weapon-List.vue';
import CollabList from './components/collabs/Collab-List.vue';
import CurrentGame from './components/game/Run.vue';
import SettingsPanel from './components/settings/Settings-Panel.vue';
</script>

<template>
  <SettingsPanel />
  <div class="app-layout">
    <div class="col-left">
      <WeaponList />
      <CollabList />
    </div>
    <div class="col-right">
      <CurrentGame />
    </div>
  </div>
</template>

<style scoped>
.app-layout {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  gap: 2rem;
  align-items: flex-start;
}

.col-left {
  flex: 1;
  display: flex;
  flex-direction: column;
  height: 100vh;
  padding-bottom: 3rem;
}

.col-right {
  flex-shrink: 0;
  max-width: 700px;
}
</style>
