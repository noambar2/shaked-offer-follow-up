import { ref, watch } from 'vue'

// The mockup has no login, so the viewer picks which role to see the screens as.
export type Role = 'lead' | 'coordinator' | 'manager'

export const roleLabels: Record<Role, string> = {
  lead: 'ראש צוות',
  coordinator: 'רכז',
  manager: 'מנהל',
}

function load(): Role {
  try {
    const saved = localStorage.getItem('role')
    if (saved && saved in roleLabels) return saved as Role
  } catch {}
  return 'lead'
}

export const role = ref<Role>(load())

watch(role, (r) => {
  try {
    localStorage.setItem('role', r)
  } catch {}
})
