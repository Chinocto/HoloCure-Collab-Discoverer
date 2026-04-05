<script setup lang="ts">
import { useStore } from '../../store'


const store = useStore();

function exportData() {
    const data = JSON.stringify({ weapons: store.weapons, collabs: store.collabs })
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'hccd-data.json'
    a.click()
    URL.revokeObjectURL(url)
}

function openImport() {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.json'
    input.onchange = importData
    input.click()
}

function importData(e: Event) {
    const file = (e.target as HTMLInputElement).files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
        const data = JSON.parse(reader.result as string)
        store.$patch((state) => {
            state.weapons = data.weapons
            state.collabs = data.collabs
        })
        store.triggerReload();
    }
    reader.readAsText(file)
}

function destroyData() {
    if (confirm("Do you really want to erase all of the data?")) {
        if (confirm("If you didn't make a save file before, it's gone forever and you'll have to redo the whole thing by hand again, you sure?")) {
            alert("Okay, erasing the data!");
            store.$patch((state) => {
                state.weapons = []
                state.collabs = []
            })
        }
    }

    store.triggerReload();
}
</script>

<template>
    <div class="btn-col">
        <button class="hc-btn" @click="openImport">Import Data</button>
        <input type="file" accept=".json" @change="importData" style="display:none" ref="fileInput">
        <button class="hc-btn" @click="exportData">Export Data</button>
        <button class="hc-btn deny" @click="destroyData">Erase All Data</button>
    </div>
</template>

<style scoped>
.btn-col {
  display: inline-flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.5rem;
  margin: 5px;
}
</style>
