<script setup lang="ts">
// The mockup's own switch (no sign-in in the mockup), out of the nav bar and into a dialog behind
// a gear: the role the offer follow-up screens are shown as.
import { onBeforeUnmount, onMounted, ref } from 'vue'
import AppIcon from './AppIcon.vue'
import { role, roleLabels, type Role } from '@/stores/role'

const open = ref(false)
const roles = Object.keys(roleLabels) as Role[]

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') open.value = false
}
onMounted(() => document.addEventListener('keydown', onKey))
onBeforeUnmount(() => document.removeEventListener('keydown', onKey))
</script>

<template>
  <button type="button" class="gear" :class="{ on: open }" aria-label="הגדרות מוקאפ" @click="open = true">
    <span class="sum">תפקיד {{ roleLabels[role] }}</span>
    <span class="ico"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.48.48 0 0 0-.59.22L2.74 8.87a.47.47 0 0 0 .12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.48.48 0 0 0-.12-.61l-2.01-1.58ZM12 15.6a3.6 3.6 0 1 1 0-7.2 3.6 3.6 0 0 1 0 7.2Z"
      />
    </svg></span>
  </button>

  <Teleport to="body">
    <div v-if="open" class="ms-overlay" @click.self="open = false">
      <div class="ms-box" role="dialog" aria-modal="true" aria-labelledby="ms-title">
        <header class="ms-head">
          <h2 id="ms-title">הגדרות מוקאפ</h2>
          <button type="button" class="ms-close" aria-label="סגירה" @click="open = false">
            <AppIcon name="close" :size="20" />
          </button>
        </header>
        <p class="ms-note">המוקאפ פועל ללא התחברות. כאן בוחרים מה להציג.</p>

        <section class="ms-row">
          <div class="ms-label">
            <b>תפקיד</b>
            <small>התצוגה במסכי מעקב הצעות הקבלה</small>
          </div>
          <div class="seg" role="group" aria-label="תפקיד">
            <button
              v-for="r in roles"
              :key="r"
              type="button"
              :class="{ on: role === r }"
              :aria-pressed="role === r"
              @click="role = r"
            >
              {{ roleLabels[r] }}
            </button>
          </div>
        </section>
      </div>
    </div>
  </Teleport>
</template>

<style scoped>
.gear {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 34px;
  padding-inline: 10px 2px;
  border-radius: 17px;
  color: var(--c-muted-2);
  transition: background 0.15s, color 0.15s;
}
.gear:hover,
.gear.on {
  background: var(--c-primary-soft);
  color: var(--c-primary);
}
.sum {
  font-size: 12px;
  color: var(--c-muted);
  white-space: nowrap;
}
.gear:hover .sum {
  color: var(--c-primary);
}
.ico {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
}
.ms-overlay {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(7, 25, 56, 0.35);
  backdrop-filter: blur(3px);
}
.ms-box {
  width: 520px;
  max-width: calc(100vw - 40px);
  padding: 18px 22px 22px;
  border-radius: 12px;
  background: #fff;
  box-shadow: var(--shadow-popup);
}
.ms-head {
  display: flex;
  align-items: center;
}
.ms-head h2 {
  font-size: 18px;
  font-weight: 700;
  color: var(--c-brand);
}
.ms-close {
  margin-inline-start: auto;
  color: var(--c-muted);
}
.ms-note {
  margin: 4px 0 10px;
  font-size: 13px;
  color: var(--c-muted);
}
.ms-row {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 0;
  border-top: 1px solid var(--c-divider);
}
.ms-label {
  flex: 1;
  display: flex;
  flex-direction: column;
}
.ms-label b {
  font-size: 14px;
  font-weight: 600;
  color: var(--c-text);
}
.ms-label small {
  font-size: 12px;
  color: var(--c-muted);
}
.seg {
  display: flex;
  padding: 2px;
  border-radius: 16px;
  background: #f0f3f9;
}
.seg button {
  height: 28px;
  padding: 0 14px;
  border-radius: 14px;
  font-size: 13px;
  color: var(--c-muted-2);
}
.seg button.on {
  background: var(--c-primary);
  color: #fff;
  font-weight: 600;
}
</style>
