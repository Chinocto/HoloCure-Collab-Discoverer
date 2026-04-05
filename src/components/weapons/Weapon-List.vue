<script setup lang="ts">
import WeaponChip from './Weapon-Chip.vue';
import { useStore } from '../../store';
import { ref, watch } from 'vue';

const store = useStore();

const inputSearchField = ref('');
const inputAddField = ref('');
const showed = ref<string[]>([...store.weapons]);

watch(() => store.version, onSearch, { deep: true });

function addNewWeapon() {
    const name = inputAddField.value.trim();

    if (store.weapons.includes(name)) {
        alert("This weapon already exists!");
        return;
    }

    if (name && confirm(`Do you want to add ${name} to your weapons ?`)) {
        store.weapons.push(name);
        inputAddField.value = '';
        onSearch();
    }
}

function removeWeapon(name: string) {
    if (name && confirm(`Do you want to remove ${name} from your weapons ?`))
        store.weapons = store.weapons.filter(weapon => name !== weapon);

    onSearch();
}


function onSearch() {
    const input = inputSearchField.value.trim();
    if (input === "")
        showed.value = [...store.weapons];
    else
        showed.value = store.weapons.filter(weapon => store.fuzzyMatch(input, weapon));
}
</script>

<template>
    <div class="section-title"><button class="hc-btn" @click="store.display.weapons = !store.display.weapons">Weapons {{
        store.display.weapons ? '▲' : '▼'
            }}</button></div>
    <Transition name="slide">
        <div class="weapon-list-section" v-show="store.display.weapons">
            <div class="add-row">
                <input v-model="inputAddField" class="hc-input" type="text" placeholder="ex: Elite Lava Bucket">
                <button class="hc-btn" @click="addNewWeapon">Add</button>
            </div>
            <input class="hc-input search-input" v-model="inputSearchField" @input="onSearch" type="text"
                placeholder="search...">
            <ul class="weapon-list">
                <WeaponChip v-for="name in showed" :name="name" :removal-text="'Remove'" @remove="removeWeapon" />
            </ul>
        </div>
    </Transition>
</template>

<style scoped>
.weapon-list-section {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}

.add-row {
  display: flex;
  gap: 8px;
  margin-bottom: 1rem;
  align-items: center;
}

.weapon-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 1.5rem;
  padding: 0;
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
}
</style>
