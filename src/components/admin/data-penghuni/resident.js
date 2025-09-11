import { ref } from 'vue'

export function Resident () {
  const residents = ref([
    {
      id: '1',
      joinedAt: '2022-11-11',
      unit: 'A-10',
      name: 'George R.R Martin',
      email: 'george@gmail.com',
      phone: '08134567890',
      status: 'Aktif',
    },
    {
      id: '2',
      joinedAt: '2022-10-22',
      unit: 'B-25',
      name: 'Markus Suzak',
      email: 'markussuzak@gmail.com',
      phone: '',
      status: 'Aktif',
    },
    {
      id: '3',
      joinedAt: '2023-01-02',
      unit: 'C-30',
      name: 'Ankur Warikoo',
      email: 'ankurwarikoo@gmail.com',
      phone: '08134567890',
      status: 'Tidak Aktif',
    },
  ])

  const addResident = payload => {
    residents.value.unshift({
      id: crypto.randomUUID(),
      ...payload,
    })
  }

  const updateResident = payload => {
    const idx = residents.value.findIndex(r => r.id === payload.id)
    if (idx !== -1) {
      residents.value[idx] = payload
    }
  }

  const removeResident = id => {
    residents.value = residents.value.filter(r => r.id !== id)
  }

  return { residents, addResident, updateResident, removeResident }
}
