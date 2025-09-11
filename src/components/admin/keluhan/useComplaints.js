import { ref } from 'vue'

// Dummy data for client-side table
const dummyComplaints = [
  {
    id: 1,
    date: '25/10/2025',
    category: 'AC rusak',
    residentName: 'Jokowi',
    status: 'Baru',
    description: 'AC di kamar tidur tidak berfungsi sejak kemarin.',
    damageLevel: 'Rendah',
    solution: 'Coba bersihkan filter AC terlebih dahulu.',
    notes: 'Penghuni telah dihubungi.',
  },
  {
    id: 2,
    date: '25/10/2025',
    category: 'Lampu mati',
    residentName: 'Suzuki',
    status: 'Selesai',
    description: 'Lampu dapur mati total sejak kemarin malam.',
    damageLevel: 'Rendah',
    solution: 'Coba ganti lampu, jika masih mati hubungi admin kembali.',
    notes: 'Sudah selesai diperbaiki.',
  },
  {
    id: 3,
    date: '22/05/2025',
    category: 'Kusen Pintu Berisik',
    residentName: 'Prabowo',
    status: 'Selesai',
    description: 'Pintu kamar tidur berisik saat dibuka dan ditutup.',
    damageLevel: 'Tinggi',
    solution: 'Pintu sudah diatur ulang dan dilumasi.',
    notes: 'Pintu sudah tidak berisik lagi.',
  },
  {
    id: 4,
    date: '14/07/2025',
    category: 'Keran macet',
    residentName: 'Mahmut',
    status: 'Diproses',
    description: 'Keran di wastafel kamar mandi macet dan tidak mengeluarkan air.',
    damageLevel: 'Tinggi',
    solution: 'Sedang menunggu teknisi untuk memperbaikinya.',
    notes: 'Teknisi sedang dalam perjalanan.',
  },
  {
    id: 5,
    date: '12/04/2025',
    category: 'AC tidak dingin',
    residentName: 'Budi',
    status: 'Diproses',
    description: 'AC di ruang tamu tidak dingin sama sekali.',
    damageLevel: 'Tinggi',
    solution: 'Sedang menunggu teknisi untuk membersihkan AC dan memeriksa freon.',
    notes: 'Teknisi akan datang besok pagi.',
  },
  {
    id: 6,
    date: '02/02/2025',
    category: 'Air mati',
    residentName: 'Lia',
    status: 'Selesai',
    description: 'Air di kamar mandi dan dapur mati total.',
    damageLevel: 'Tinggi',
    solution: 'Telah diperbaiki oleh teknisi.',
    notes: 'Air sudah mengalir normal.',
  },
]

// State untuk data keluhan
const complaints = ref(dummyComplaints)
const selectedComplaint = ref(null)
const showDetailModal = ref(false)

export function useComplaints () {
  return {
    complaints,
    selectedComplaint,
    showDetailModal,
  }
}
