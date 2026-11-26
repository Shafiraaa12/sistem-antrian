
const STORAGE_KEY = "sistem-antrian-demo";

// Mendapatkan tanggal hari ini dengan format YYYY-MM-DD
const getTanggalHariIni = () => {
  const sekarang = new Date();
  const tahun = sekarang.getFullYear();
  const bulan = String(sekarang.getMonth() + 1).padStart(2, "0");
  const tanggal = String(sekarang.getDate()).padStart(2, "0");

  return `${tahun}-${bulan}-${tanggal}`;
};

// Data awal untuk Demo Mode
const dataAwal = {
  poliList: [
    { id: 1, nama: "Poli Umum" },
    { id: 2, nama: "Poli Gigi" },
    { id: 3, nama: "Poli Psikologi" },
    { id: 4, nama: "Poli Kesehatan Ibu dan Anak" },
    { id: 5, nama: "Poli Mata" },
    { id: 6, nama: "Poli THT" },
  ],

  dokterList: [
    { id: 1, nama: "Dr. Andi", poli: { id: 1, nama: "Poli Umum" } },
    { id: 2, nama: "Dr. Budi", poli: { id: 2, nama: "Poli Gigi" } },
    { id: 3, nama: "Dr. Citra", poli: { id: 3, nama: "Poli Psikologi" } },
    { id: 4, nama: "Dr. Dini", poli: { id: 4, nama: "Poli Kesehatan Ibu dan Anak" } },
    { id: 5, nama: "Dr. Eka", poli: { id: 5, nama: "Poli Mata" } },
    { id: 6, nama: "Dr. Fajar", poli: { id: 6, nama: "Poli THT" } },
    { id: 7, nama: "Dr. Gita", poli: { id: 1, nama: "Poli Umum" } },
    { id: 8, nama: "Dr. Hana", poli: { id: 4, nama: "Poli Kesehatan Ibu dan Anak" } },
  ],

  antrian: [
    {
      id: 1,
      nomor: "A-001",
      status: "MENUNGGU",
      tanggal: getTanggalHariIni(),
      ruang: "Ruang 1",
      poli: { id: 1, nama: "Poli Umum" },
      dokter: { id: 1, nama: "Dr. Andi" },
      waktuDipanggil: null,
      waktuSelesai: null,
      waktuDilewati: null,
      waktuPanggilUlang: null,
      pernahDipanggilLagi: false,
    },
    {
      id: 2,
      nomor: "A-002",
      status: "MENUNGGU",
      tanggal: getTanggalHariIni(),
      ruang: "Ruang 1",
      poli: { id: 1, nama: "Poli Umum" },
      dokter: { id: 1, nama: "Dr. Andi" },
      waktuDipanggil: null,
      waktuSelesai: null,
      waktuDilewati: null,
      waktuPanggilUlang: null,
      pernahDipanggilLagi: false,
    },
    {
      id: 3,
      nomor: "C-001",
      status: "MENUNGGU",
      tanggal: getTanggalHariIni(),
      ruang: "Ruang 3",
      poli: { id: 2, nama: "Poli Gigi" },
      dokter: { id: 2, nama: "Dr. Budi" },
      waktuDipanggil: null,
      waktuSelesai: null,
      waktuDilewati: null,
      waktuPanggilUlang: null,
      pernahDipanggilLagi: false,
    },
  ],
};

// Mengambil data dari localStorage
export const getDemoData = () => {
  const dataTersimpan = localStorage.getItem(STORAGE_KEY);

  if (!dataTersimpan) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataAwal));
    return dataAwal;
  }

  try {
    return JSON.parse(dataTersimpan);
  } catch (error) {
    console.error("Gagal membaca data demo:", error);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(dataAwal));
    return dataAwal;
  }
};

// Menyimpan perubahan data ke localStorage
export const saveDemoData = (data) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  window.dispatchEvent(new Event("demo-data-changed"));
};

// Mendengarkan perubahan data dari tab lain
export const subscribeDemoData = (callback) => {
  const handleStorageChange = (event) => {
    if (event.key === STORAGE_KEY) {
      callback(getDemoData());
    }
  };

  const handleLocalChange = () => {
    callback(getDemoData());
  };

  window.addEventListener("storage", handleStorageChange);
  window.addEventListener("demo-data-changed", handleLocalChange);

  return () => {
    window.removeEventListener("storage", handleStorageChange);
    window.removeEventListener("demo-data-changed", handleLocalChange);
  };
};

// Mengembalikan data demo ke kondisi awal
export const resetDemoData = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(dataAwal));
  window.dispatchEvent(new Event("demo-data-changed"));
};
