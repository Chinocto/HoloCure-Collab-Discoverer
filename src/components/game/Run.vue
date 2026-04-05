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
        <div class="run-picker" :class="{ open: pickerOpen }">
            <div class="modal" v-if="pickerOpen && slots.includes(null)">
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
