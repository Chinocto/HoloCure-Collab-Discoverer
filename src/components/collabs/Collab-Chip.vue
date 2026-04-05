<script setup lang="ts">

const props = defineProps<{
    weapon1: string
    weapon2: string
    stateProp: boolean
}>();

const emit = defineEmits<{
    remove: [weapon1: string, weapon2: string],
    change: [weapon1: string, weapon2: string, newState: boolean]
}>();
</script>

<template>
    <li class="collab-entry">
        <span class="names">
            {{ weapon1 }} <span class="sep">+</span> {{ weapon2 }}
        </span>
        <div class="btn-row">
            <button class="hc-btn confirm" @click="emit('change', weapon1, weapon2, true)" :class="{ active: stateProp }">Collab</button>
            <button class="hc-btn deny" @click="emit('change', weapon1, weapon2, false)" :class="{ active: !stateProp }">Non-Collab</button>
            <button class="hc-btn remove" @click="emit('remove', weapon1, weapon2,)">Remove</button>
        </div>
    </li>
</template>

<style scoped>
.collab-entry {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--hc-bg);
  border: 1px solid var(--hc-border);
  border-radius: 4px;
  padding: 8px 12px;
  gap: 8px;
}

.names {
  font-size: 7px;
  color: var(--hc-text);
  flex: 1;
}

.sep {
  color: var(--hc-primary);
  margin: 0 6px;
}

.btn-row {
  display: flex;
  gap: 4px;
}

.collab-entry .hc-btn.confirm:not(.active) {
  background: transparent;
  border-color: #14532d;
  color: #14532d;
}

.collab-entry .hc-btn.deny:not(.active) {
  background: transparent;
  border-color: #450a0a;
  color: #7f1d1d;
}
</style>
