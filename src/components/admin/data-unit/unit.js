import { ref } from 'vue'

function uid () {
  return (globalThis.crypto && crypto.randomUUID)
    ? crypto.randomUUID()
    : 'id-' + Math.random().toString(36).slice(2) + Date.now()
}

export function Unit () {
  const units = ref([
    {
      id: uid(),
      code: 'A-101',
      variantName: 'Standard',
      variantNote: '3KT/2KM',
      area: 45,
      price: 750_000_000,
      transaction: 'KPR', // 'KPR' | 'Sewa' | 'Jual'
      status: 'Dihuni', // 'Dihuni' | 'Kosong'
    },
    {
      id: uid(),
      code: 'A-102',
      variantName: 'Corner',
      variantNote: '3KT/3KM',
      area: 30,
      price: 650_000_000,
      transaction: 'Sewa',
      status: 'Kosong',
    },
    {
      id: uid(),
      code: 'TH-01',
      variantName: 'Deluxe',
      variantNote: '4KT/3KM',
      area: 90,
      price: 1_050_000_000,
      transaction: 'Jual',
      status: 'Kosong',
    },
  ])

  const addUnit = payload => {
    units.value.unshift({ id: uid(), ...payload })
  }

  const updateUnit = payload => {
    const i = units.value.findIndex(u => u.id === payload.id)
    if (i !== -1) {
      units.value[i] = payload
    }
  }

  const removeUnit = id => {
    units.value = units.value.filter(u => u.id !== id)
  }

  return { units, addUnit, updateUnit, removeUnit }
}
