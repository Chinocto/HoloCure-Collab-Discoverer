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
