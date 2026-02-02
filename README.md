# Donation DApp (Decentralized Application)

Proyek ini adalah aplikasi donasi berbasis blockchain yang memungkinkan pengguna untuk mengirimkan donasi secara transparan menggunakan Smart Contracts.

## 📁 Struktur Proyek

- **backend/**: Menggunakan Node.js/Express untuk menangani logika server dan API (jika ada).
- **frontend/**: Aplikasi React.js untuk antarmuka pengguna dan interaksi Wallet.
- **smart-contracts/**: Berisi kontrak pintar Solidity (`DonationContract.sol`) yang dideploy ke jaringan blockchain.

## 🚀 Fitur Utama

- **Wallet Connection**: Integrasi dengan MetaMask.
- **Smart Contract Integration**: Interaksi langsung dengan blockchain untuk fungsi donasi.
- **Transaction History**: Menampilkan daftar transaksi yang dilakukan melalui platform.
- **Balance Display**: Monitoring saldo donasi secara real-time.

## 🛠️ Prasyarat (Prerequisites)

Sebelum menjalankan proyek ini, pastikan Anda sudah menginstal:
- [Node.js](https://nodejs.org/) (v16 ke atas)
- [MetaMask](https://metamask.io/) extension di browser
- Framework Blockchain (seperti Hardhat atau Ganache untuk lokal)

## 🔧 Cara Menjalankan

### 1. Smart Contracts
Masuk ke folder kontrak, instal dependensi, dan lakukan migrasi/deploy:
```bash
cd smart-contracts
npm install
# Perintah deploy tergantung framework yang Anda gunakan (contoh: npx hardhat run scripts/deploy.js)
