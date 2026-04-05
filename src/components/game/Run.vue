<script setup lang="ts">
import { ref, watch } from 'vue';
import { useStore } from '../../store';
import WeaponChip from '../weapons/Weapon-Chip.vue';
import RunCollabList from './Run-Collab-List.vue';

type Collab = { weapon1: string, weapon2: string, state?: boolean };
interface Weapon {
    name: string,
    isCollab: boolean
}

const store = useStore();

const slots = ref<(Weapon | null)[]>([null, null, null, null, null]);

const pickerOpen = ref(false);
const pickerSearchInput = ref('');
const pickerList = ref<string[]>([...store.weapons]);

const everyCollab = ref<Collab[]>([]);

watch(slots, remakeCollabs, { deep: true });
watch(() => store.version, reset, { deep: true });

function onPickerInput() {
    const input = pickerSearchInput.value;

    if (input === "")
        pickerList.value = [...store.weapons];
    else
        pickerList.value = store.weapons.filter(w => store.fuzzyMatch(input, w));
}

function slotsIncludesName(name: string) {
    for (const slt of slots.value) {
        if (slt && !slt.isCollab && slt.name === name)
            return true;
    }
    return false;
}

function onAddSimpleWeapon(name: string) {
    if (slotsIncludesName(name)) {
        alert("This weapon is already equipped!");
        return;
    }

    slots.value[slots.value.indexOf(null)] = { name: name, isCollab: false };
}

function removeWeapon(name: string) {
    for (const sltI in slots.value) {
        const slt = slots.value[sltI];
        if (slt && slt.name === name) {
            slots.value[sltI] = null;
            return;
        }
    }
}

function remakeCollabs() {
    everyCollab.value = [];

    for (let w1i = 0; w1i < 5; w1i++) {
        const w1 = slots.value[w1i];
        if (w1 && !w1.isCollab) {
            for (let w2i = w1i + 1; w2i < 5; w2i++) {
                const w2 = slots.value[w2i];
                if (w2 && !w2.isCollab) {
                    everyCollab.value.push({
                        weapon1: w1.name,
                        weapon2: w2.name,
                        state: store.collabs.find(c => store.collabEquals(c, w1.name, w2.name))?.state
                    });
                }
            }
        }
    }
}

function confirmCollab(collab: Collab, state: boolean) {
    store.collabs.push({ weapon1: collab.weapon1, weapon2: collab.weapon2, state: state });
    if (state)
        makeCollab(collab);
    else
        remakeCollabs();
}

function makeCollab(collab: Collab) {
    removeWeapon(collab.weapon1);
    removeWeapon(collab.weapon2);

    slots.value[slots.value.indexOf(null)] = { name: `${collab.weapon1} + ${collab.weapon2}`, isCollab: true };
}

function reset() {
    slots.value.fill(null);
    pickerOpen.value = false;
}
</script>

<template>
    <div class="section-title">Run <button class="hc-btn" @click="reset">Reset</button></div>
    <ul class="run-slots">
        <WeaponChip class="run-slot" v-for="weapon in slots.filter(o => o)" :name="weapon?.name ?? 'Empty Slot'"
            :removal-text="'X'" @remove="removeWeapon" />
        <li class="run-slot run-slot-empty" v-for=" in slots.filter(o => !o)"><button
                @click="pickerOpen = true">Empty
                Slot</button></li>
    </ul>

    <Teleport to="body">
        <div class="run-picker" :class="{ open: pickerOpen && slots.includes(null) }">
            <div class="modal">
                <button class="hc-btn" @click="pickerOpen = false">X</button>
                <input class="hc-input search-input" v-model="pickerSearchInput" @input="onPickerInput" type="text">
                <ul>
                    <li v-for="weaponName in pickerList.filter(name => {
                        for (const slt of slots) {
                            if (slt && slt.name.includes(name))
                                return false;
                        }
                        return true;
                    })"><button @click="onAddSimpleWeapon(weaponName)">{{
                            weaponName }}</button></li>
                </ul>
            </div>
        </div>
    </Teleport>

    <div class="run-collabs">
        <RunCollabList :name="'To try'" :collab-list="everyCollab.filter(c => c.state === undefined)"
            #default="{ collab }">
            <button class="hc-btn" @click="confirmCollab(collab, true)">Confirm</button>
            <button class="hc-btn" @click="confirmCollab(collab, false)">Deny</button>
        </RunCollabList>
        <RunCollabList :name="'Collabs'" :collab-list="everyCollab.filter(c => c.state)" #default="{ collab }">
            <button class="hc-btn" @click="makeCollab(collab)">Make</button>
        </RunCollabList>
        <RunCollabList :name="'Non-Collabs'" :collab-list="everyCollab.filter(c => c.state === false)" />
    </div>
</template>

<style scoped>
.run-slots {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 1.5rem;
}

.run-slot {
  width: 180px;
  list-style: none;
}

.run-slot-empty button {
  width: 100%;
  background: var(--hc-surface);
  border: 2px dashed var(--hc-border);
  border-radius: 4px;
  color: #6b21a8;
  font-family: var(--font-pixel);
  font-size: 8px;
  padding: 12px;
  cursor: pointer;
}

.run-slot-empty button:hover {
  border-color: var(--hc-primary);
  color: var(--hc-primary-strong);
}

.run-picker {
  position: fixed;
  right: -320px;
  top: 0;
  width: 300px;
  height: 100vh;
  background: var(--hc-bg);
  border-left: 2px solid var(--hc-primary);
  padding: 1rem;
  transition: right 0.25s ease;
  overflow-y: auto;
  z-index: 100;
  overflow-x: hidden;
}

.run-picker.open {
  right: 0;
}

.run-picker ul {
  list-style: none;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 1rem;
}

.run-picker li {
  width: 100%;
}

.run-picker li button {
  width: 100%;
  text-align: left;
  background: transparent;
  border: 1px solid var(--hc-border);
  border-radius: 4px;
  color: var(--hc-text);
  font-family: var(--font-pixel);
  font-size: 8px;
  padding: 8px 10px;
  cursor: pointer;
}

.run-picker li button:hover {
  background: var(--hc-border);
}

.run-picker input {
  width: 100%;
}

.run-picker > button {
  float: right;
  margin-bottom: 1rem;
}

.modal {
  background: var(--hc-bg);
  border: 2px solid var(--hc-primary);
  border-radius: 6px;
  padding: 1.5rem;
  min-width: 300px;
  max-height: 60vh;
  overflow-y: auto;
}

.run-collabs {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
</style>
