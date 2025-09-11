import { computed, ref } from 'vue'

function uid () {
  return (globalThis.crypto && crypto.randomUUID)
    ? crypto.randomUUID()
    : 'id-' + Math.random().toString(36).slice(2) + Date.now()
}

/**
 * Invoice shape:
 * { id, number, residentName, dueDate:'YYYY-MM-DD', amount:number,
 *   status:'Menunggu'|'Dibayar'|'Terlambat' }
 */
export function Payment () {
  const invoices = ref([
    { id: uid(), number: 'INV-0012', residentName: 'George R.R Martin', dueDate: '2025-09-16', amount: 750_000, status: 'Menunggu' },
    { id: uid(), number: 'INV-0011', residentName: 'Markus Suzak', dueDate: '2025-09-16', amount: 750_000, status: 'Dibayar' },
    { id: uid(), number: 'INV-0010', residentName: 'Ankur Warikoo', dueDate: '2025-09-16', amount: 850_000, status: 'Terlambat' },
  ])

  const paidAmount = computed(() => invoices.value.filter(i => i.status === 'Dibayar')
    .reduce((s, i) => s + (Number(i.amount) || 0), 0))
  const totalAmount = computed(() => invoices.value
    .reduce((s, i) => s + (Number(i.amount) || 0), 0))

  const totalRevenue = paidAmount
  const unpaidCount = computed(() => invoices.value.filter(i => i.status !== 'Dibayar').length)
  const paidPercent = computed(() => {
    const t = totalAmount.value || 1
    return Math.round((paidAmount.value / t) * 100)
  })

  // helper date
  const today = () => new Date()
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n)
  const diffDays = (a, b) => Math.ceil((a - b) / 86_400_000)

  // “dalam 7 hari” (mendatang)
  const dueSoonCount = computed(() => {
    const now = today()
    const until = addDays(now, 7)
    return invoices.value.filter(i => {
      const d = new Date(i.dueDate)
      return i.status !== 'Dibayar' && d >= now && d <= until
    }).length
  })

  // “terlambat dalam 7 hari” (overdue <= 7 hari)
  const lateCount = computed(() => {
    const now = today()
    return invoices.value.filter(i => {
      const d = new Date(i.dueDate)
      return i.status !== 'Dibayar' && d < now && diffDays(now, d) <= 7
    }).length
  })

  function addInvoice (payload) {
    invoices.value.unshift({ id: uid(), ...payload })
  }
  function updateInvoice (payload) {
    const i = invoices.value.findIndex(x => x.id === payload.id)
    if (i !== -1) {
      invoices.value[i] = payload
    }
  }
  function removeInvoice (id) {
    invoices.value = invoices.value.filter(x => x.id !== id)
  }
  function markPaid (id) {
    const i = invoices.value.find(x => x.id === id)
    if (i) {
      i.status = 'Dibayar'
    }
  }

  return {
    invoices, totalRevenue, totalAmount, unpaidCount, paidPercent,
    dueSoonCount, lateCount,
    addInvoice, updateInvoice, removeInvoice, markPaid,
  }
}
