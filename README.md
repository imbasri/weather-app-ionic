# 🌤️ Cuaca App — Prakiraan Suhu Jakarta

Aplikasi **mobile hybrid** untuk menampilkan data prakiraan cuaca (suhu per jam) di Jakarta menggunakan **Ionic Vue** dan **Capacitor**. Data cuaca diperoleh secara *real-time* dari [Open-Meteo API](https://open-meteo.com/).



## ✨ Fitur

- **Data Real-time** — Mengambil prakiraan suhu per jam dari Open-Meteo API
- **Ringkasan Statistik** — Menampilkan suhu tertinggi, terendah, dan rata-rata
- **Daftar Suhu Interaktif** — List 24 jam ke depan dengan format waktu lokal Indonesia
- **Badge Warna** — Suhu diberi kode warna: 🔵 dingin, 🟢 normal, 🟠 panas, 🔴 sangat panas
- **Pull-to-Refresh** — Tarik layar untuk memperbarui data
- **Penanganan Error** — Tampilan error dengan tombol coba lagi jika koneksi bermasalah
- **Loading State** — Animasi spinner saat memuat data

## 🛠️ Teknologi

| Teknologi | Keterangan |
|---|---|
| **[Ionic 8](https://ionicframework.com/)** | Framework UI mobile hybrid |
| **[Vue 3](https://vuejs.org/)** | Reactive UI (Composition API + `<script setup>`) |
| **[TypeScript](https://www.typescriptlang.org/)** | Type safety |
| **[Capacitor 8](https://capacitorjs.com/)** | Native runtime untuk Android/iOS |
| **[Vite 5](https://vitejs.dev/)** | Build tool & dev server |
| **[Axios](https://axios-http.com/)** | HTTP client untuk fetching API |
| **[Open-Meteo API](https://open-meteo.com/)** | Sumber data cuaca gratis (tanpa API key) |

## 📱 Cara Menjalankan

### Prasyarat

- **Node.js** 18+
- **npm** 9+
- (Opsional) **Android Studio** — jika ingin build ke APK
- (Opsional) **Xcode** — jika ingin build ke iOS

### 1. Clone & Install

```bash
cd cuaca-app
npm install
```

### 2. Jalankan di Browser (Development)

```bash
npm run dev
```

Buka `http://localhost:5173` di browser — aplikasi sudah bisa digunakan dengan tampilan mobile.

### 3. Build untuk Produksi

```bash
npm run build
```

### 4. Build APK Android (Opsional)

```bash
npx cap add android
npx cap copy
npx cap open android
```

## 📡 API Referensi

Aplikasi ini menggunakan endpoint **Open-Meteo** gratis tanpa API key:

```
https://api.open-meteo.com/v1/forecast?latitude=-6.2&longitude=106.8&hourly=temperature_2m
```

- **latitude** / **longitude** — Koordinat Jakarta (-6.2, 106.8)
- **hourly** — Parameter yang diminta (`temperature_2m` = suhu permukaan dalam °C)

## 📁 Struktur Proyek

```
Tugas 2 Perangkat Bergerak/
├── Soal.md                        # Soal tugas dari dosen
├── README.md                      # File ini
└── cuaca-app/
    ├── src/
    │   ├── App.vue                # Root komponen Ionic
    │   ├── main.ts                # Entry point Vue
    │   ├── router/
    │   │   └── index.ts           # Konfigurasi routing
    │   ├── services/
    │   │   └── weather.ts         # Service untuk fetch data dari Open-Meteo API
    │   ├── views/
    │   │   └── HomePage.vue       # Halaman utama — daftar cuaca
    │   ├── theme/                 # Tema & styling Ionic
    │   └── vite-env.d.ts
    ├── capacitor.config.ts        # Konfigurasi Capacitor
    ├── ionic.config.json          # Konfigurasi Ionic
    ├── vite.config.ts             # Konfigurasi Vite
    ├── package.json
    └── tsconfig.json
```

## 🧑‍🏫 Tugas Mata Kuliah Perangkat Bergerak

Proyek ini dibuat sebagai **Tugas 2** mata kuliah **Perangkat Bergerak** dengan ketentuan:

- Menampilkan data cuaca dari API online (Open-Meteo)
- Menampilkan kolom **time** (waktu pengukuran) dan **temperature_2m** (suhu dalam °C)
- Desain tampilan berbentuk list/tabel yang mudah dibaca
- Minimal menampilkan 10 data pertama

## 📄 Lisensi

Proyek ini dibuat untuk keperluan akademis.
