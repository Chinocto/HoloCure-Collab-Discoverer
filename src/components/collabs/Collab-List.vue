<script setup lang="ts">
import CollabChip from './Collab-Chip.vue';
import { useStore, type Collab } from '../../store';
import { ref, watch } from 'vue';

const store = useStore();

const DEFAULT_ADD_WEAPON = '---';

const weapon1Ref = ref(DEFAULT_ADD_WEAPON);
const weapon2Ref = ref(DEFAULT_ADD_WEAPON);
const addQuery1 = ref('');
const addQuery2 = ref('');

const searchInput = ref('');
const showedCollabs = ref<Collab[]>([...store.collabs]);

watch(() => store.version, onSearch, { deep: true });

function addCollab(addState: boolean) {
    if (weapon1Ref.value === DEFAULT_ADD_WEAPON)
        return;
    if (weapon2Ref.value === DEFAULT_ADD_WEAPON)
        return;

    if (store.collabs.filter(o => store.collabEquals(o, weapon1Ref.value, weapon2Ref.value)).length > 0) {
        alert("This collab already exists!");
        return;
    }

    if (confirm(`Do you want to add the collab ${weapon1Ref.value} + ${weapon2Ref.value} as ${addState ? 'Collab' : 'Non-collab'} ?`)) {
        store.collabs.push({ weapon1: weapon1Ref.value, weapon2: weapon2Ref.value, state: addState });
        onSearch();
        weapon1Ref.value = DEFAULT_ADD_WEAPON;
        weapon2Ref.value = DEFAULT_ADD_WEAPON;
        addQuery1.value = '';
        addQuery2.value = '';
    }
}

function removeCollab(weapon1: string, weapon2: string) {
    if (confirm(`Do you want to remove the collab ${weapon1} + ${weapon2} ?`))
        store.collabs = store.collabs.filter(o => !store.collabEquals(o, weapon1, weapon2));
    onSearch();
}

function changeCollab(weapon1: string, weapon2: string, newState: boolean) {
    store.collabs = store.collabs.map(o => {
        if (store.collabEquals(o, weapon1, weapon2))
            o.state = newState;
        return o;
    });
}

function onAddInput(index: 1 | 2) {
    let query = index === 1 ? addQuery1.value : addQuery2.value;
    let weapon = index === 1 ? weapon1Ref : weapon2Ref;

    if (query === "")
        weapon.value = DEFAULT_ADD_WEAPON;
    else {
        let i: number;
        for (i = 0; i < store.weapons.length && !store.fuzzyMatch(query, store.weapons[i]); i++);
        weapon.value = store.weapons[i];
        if (!weapon.value || weapon1Ref.value === weapon2Ref.value)
            weapon.value = DEFAULT_ADD_WEAPON;
    }
}

function onSearch() {
    const input = searchInput.value.trim();

    if (input === "")
        showedCollabs.value = [...store.collabs];
    else
        showedCollabs.value = store.collabs.filter(p => store.fuzzyMatch(input, p.weapon1) || store.fuzzyMatch(input, p.weapon2));
}

</script>

<template>
    <div class="section-title"><button class="hc-btn" @click="store.display.collabs = !store.display.collabs">Collabs {{
        store.display.collabs ? '▲' : '▼'
            }}</button></div>

    <Transition name="slide">
        <div class="collab-list-section" v-show="store.display.collabs">
            <div class="collab-add-row">
                <div class="picker-row">
                    <div class="collab-picker">
                        <label>Weapon 1</label>
                        <input v-model="addQuery1" @input="onAddInput(1)" type="text"
                            placeholder="search for weapon 1...">
                        <div class="selected">{{ weapon1Ref }}</div>
                    </div>
                    <span class="plus">+</span>
                    <div class="collab-picker">
                        <label>Weapon 2</label>
                        <input v-model="addQuery2" @input="onAddInput(2)" type="text"
                            placeholder="search for weapon 2...">
                        <div class="selected">{{ weapon2Ref }}</div>
                    </div>
                </div>

                <div class="status-row">
                    <button class="hc-btn confirm" @click="addCollab(true)">Collab</button>
                    <button class="hc-btn deny" @click="addCollab(false)">Non-Collab</button>
                </div>
            </div>

            <input v-model="searchInput" @input="onSearch" class="hc-input" type="text" placeholder="search...">

            <ul class="collab-list">
                <CollabChip v-for="collab in showedCollabs" :weapon1="collab.weapon1" :weapon2="collab.weapon2"
                    :state-prop="collab.state" @remove="removeCollab" @change="changeCollab" />
            </ul>
        </div>
    </Transition>
</template>
