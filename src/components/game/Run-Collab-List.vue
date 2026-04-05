<script setup lang="ts">
    defineProps<{
        name: string
        collabList: {weapon1: string, weapon2: string, state?: boolean}[]
    }>();
</script>

<template>
    <p>{{ name }}</p>
    <ul class="run-collab-list">
        <li v-for="collab in collabList" :key="collab.weapon1 + collab.weapon2">
            <span>{{ collab.weapon1 }} + {{ collab.weapon2 }}</span>
            <div class="btn-row">
                <slot :collab="collab" />
            </div>
        </li>
    </ul>
</template>

<style scoped>
.run-collab-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 1.5rem;
  padding: 0;
}

.run-collab-list li {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--hc-surface);
  border: 1px solid var(--hc-border);
  border-radius: 4px;
  padding: 8px 12px;
}

.run-collab-list li span {
  font-size: 8px;
  color: var(--hc-text-muted);
}

.btn-row {
  display: flex;
  gap: 4px;
}
</style>
