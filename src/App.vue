<script setup lang="ts">
import WeaponList from './components/weapons/Weapon-List.vue';
import CollabList from './components/collabs/Collab-List.vue';
import CurrentGame from './components/game/Run.vue';
</script>

<template>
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
