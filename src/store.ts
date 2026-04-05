import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

const STORAGE_KEY = 'hccd_data';

export type Collab = {weapon1: string, weapon2: string, state: boolean};

export const useStore = defineStore('collab', () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  const parsed = saved ? JSON.parse(saved) : null;

  const weapons = ref<string[]>(parsed?.weapons ?? []);
  const collabs = ref<Collab[]>(parsed?.collabs ?? []);

  const display = {
    weapons: ref(parsed?.display?.weapons ?? true),
    collabs: ref(parsed?.display?.collabs ?? true),
    game: ref(parsed?.display?.game ?? true)
  };
  
  watch([ weapons, collabs, display.weapons, display.collabs, display.game ], () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      weapons: weapons.value,
      collabs: collabs.value,
      display: {
        weapons: display.weapons.value,
        collabs: display.collabs.value,
        game: display.game.value
      }
    }))
  }, { deep: true });

  function fuzzyMatch(query: string, target: string): boolean {
    query = query.toLowerCase()
    target = target.toLowerCase()
    let qi = 0
    for (let ti = 0; ti < target.length && qi < query.length; ti++) {
      if (query[qi] === target[ti]) qi++
    }
    return qi === query.length
  }

  function collabEquals(collab: Collab, weapon1: string, weapon2: string) {
    return ((collab.weapon1 === weapon1 && collab.weapon2 === weapon2) || (collab.weapon1 === weapon2 && collab.weapon2 === weapon1))
  }

  const version = ref(0);
  
  function triggerReload() { version.value++; }

  return { weapons, collabs, fuzzyMatch, collabEquals, display, version, triggerReload };
})