## KawruhJawa Frontend (React + Vite)

Struktur baru ini memindahkan landing page HTML statis ke aplikasi React berbasis Vite agar lebih modular dan mudah dikembangkan ke fitur kuis/materi.

### Menjalankan secara lokal

```bash
cd frontend
npm install
npm run dev
```

Vite akan berjalan di `http://localhost:5173`.

> Simpan aset gambar lama ke folder `frontend/public/assets`. Contoh: `frontend/public/assets/a.png` untuk background dan `frontend/public/assets/kawruh-logo.png` untuk logo puppet.

### Struktur Folder

```
frontend/
├─ public/
│  └─ assets/ (tempatkan a.png, logo dsb)
├─ src/
│  ├─ components/
│  │  ├─ main/
│  │  │  ├─ HeroSection.jsx
│  │  │  ├─ MainContent.jsx
│  │  │  ├─ MainHeader.jsx
│  │  │  └─ ServicesCard.jsx
│  │  ├─ sidebar/
│  │  │  ├─ Sidebar.jsx
│  │  │  ├─ SidebarFooter.jsx
│  │  │  ├─ SidebarHeader.jsx
│  │  │  └─ SidebarNav.jsx
│  │  └─ ui/
│  │     └─ FloatingToggleButton.jsx
│  ├─ data/
│  │  ├─ navLinks.js
│  │  └─ services.js
│  ├─ styles/
│  │  └─ index.css
│  ├─ App.jsx
│  └─ main.jsx
├─ package.json
└─ vite.config.js
```

Setiap komponen mencerminkan blok UI di landing page asli sehingga mudah dikembangkan menjadi halaman terpisah (mis. rute React untuk Materi, Quiz, dsb).


