# 📚 Tutorial Lengkap: Deploy Dead Man's Switch

## Step 1: Deploy Smart Contract (Remix)

### 1.1 Buka Remix
- Buka browser → https://remix.ethereum.org
- Tunggu sampai load selesai

### 1.2 Buat File Contract
1. Di sidebar kiri, klik icon **📁** (File Explorer)
2. Klik icon **📝 Create New File** 
3. Ketik nama: `DeadMansSwitch.sol`
4. Tekan Enter

### 1.3 Copy Paste Contract
1. Buka file ini di GitHub:  
   https://github.com/bossmanfm/dead-mans-switch/blob/main/contracts/DeadMansSwitch.sol
2. Copy semua isinya (Ctrl+A → Ctrl+C)
3. Balik ke Remix, paste ke file `DeadMansSwitch.sol` (Ctrl+V)

### 1.4 Compile Contract
1. Di sidebar kiri, klik icon **⚙️ Solidity Compiler**
2. Pilih **Compiler version**: `0.8.20`
3. Klik tombol biru **Compile DeadMansSwitch.sol**
4. Tunggu sampai ada centang hijau ✅ di sebelah tombol

### 1.5 Siapkan MetaMask
1. Buka extension MetaMask di browser
2. Pastikan network sudah **Base Mainnet** (Chain ID: 8453)
   - Kalau belum ada: klik "Add Network" → masukkan:
     - Network Name: `Base`
     - RPC URL: `https://mainnet.base.org`
     - Chain ID: `8453`
     - Symbol: `ETH`
     - Explorer: `https://basescan.org`
3. Pastikan ada ETH di Base (~$2-5 untuk gas deploy)
   - Kalau belum: bridge dari Ethereum mainnet via https://bridge.base.org

### 1.6 Deploy ke Base
1. Di sidebar kiri, klik icon **🚀 Deploy & Run Transactions**
2. **Environment**: pilih `Injected Provider - MetaMask`
   - MetaMask akan popup minta connect → klik **Connect**
3. **Contract**: pilih `DeadMansSwitch`
4. Pastikan network di MetaMask = **Base Mainnet**
5. Klik tombol oranye **Deploy**
6. MetaMask popup muncul → klik **Confirm**
7. Tunggu 10-30 detik sampai deploy selesai

### 1.7 Simpan Contract Address
1. Setelah deploy, scroll ke bawah di bagian **Deployed Contracts**
2. Lihat ada box `DeadMansSwitch at 0x...` 
3. **Copy address-nya** (klik icon copy di sebelah address)
   - Format: `0x1234...abcd`
   - Simpan di notepad/wa sendiri dulu

---

## Step 2: Update Contract Address di GitHub

### 2.1 Buka GitHub Repo
- Buka: https://github.com/bossmanfm/dead-mans-switch

### 2.2 Edit File contract.ts
1. Klik folder `src` → `lib` → `contract.ts`
2. Klik icon **✏️ Edit** (pensil) di kanan atas
3. Cari baris:
   ```typescript
   export const CONTRACT_ADDRESS: Address = '0x0000000000000000000000000000000000000000'
   ```
4. Ganti `0x0000...` dengan **contract address** yang tadi dicopy
   - Contoh: `'0x1e0344A3Da901596F8f36A509E005d4BE6f9d3BD'`
5. Scroll ke bawah, isi **Commit changes**:
   - Commit message: `Update contract address`
6. Klik tombol hijau **Commit changes**

---

## Step 3: Deploy Frontend ke Vercel

### 3.1 Daftar/Buka Vercel
- Buka: https://vercel.com
- Klik **Sign Up** atau **Log In**
- Pilih **Continue with GitHub**
- Authorize Vercel akses GitHub

### 3.2 Import Project
1. Dashboard Vercel → klik **Add New...** → **Project**
2. Cari repo `dead-mans-switch`
3. Klik **Import** di sebelah repo

### 3.3 Configure Project
1. **Framework Preset**: pilih `Next.js`
2. **Root Directory**: biarkan default (`.`)
3. **Build Command**: biarkan default
4. **Output Directory**: biarkan default

### 3.4 Environment Variables
1. Klik **Environment Variables** (buka section)
2. Klik **Add**:
   - **Name**: `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`
   - **Value**: Project ID dari Reown (dapat dari https://cloud.walletconnect.com)
3. Klik **Add** lagi

**Cara dapat WalletConnect Project ID:**
1. Buka https://cloud.walletconnect.com
2. Sign up/login dengan GitHub/email
3. Klik **Create Project**
4. Nama project: `dead-mans-switch`
5. Copy **Project ID** (32 karakter)
6. Paste ke Vercel

### 3.5 Deploy
1. Klik tombol besar **Deploy**
2. Tunggu 2-3 menit (bisa sambil minum kopi ☕)
3. Nanti muncul link: `dead-mans-switch.vercel.app` atau mirip
4. Klik **Continue to Dashboard** → lihat link di atas

---

## Step 4: Test App

### 4.1 Buka App
- Buka link Vercel yang tadi (contoh: https://dead-mans-switch.vercel.app)

### 4.2 Connect Wallet
1. Klik **Connect Wallet**
2. Pilih MetaMask
3. Approve connection di MetaMask

### 4.3 Deposit ETH
1. Di tab **Owner**
2. Masukkan amount (misal: `0.01`)
3. Klik **Deposit**
4. Confirm di MetaMask

### 4.4 Set Beneficiary
1. Masukkan address wallet teman/keluarga (jangan wallet sendiri)
2. Masukkan secret message
3. Klik **Set Beneficiary**
4. Confirm di MetaMask

### 4.5 Check In
1. Klik **Check In Now**
2. Confirm di MetaMask
3. Timer akan reset

### 4.6 Test Beneficiary View
1. Ganti wallet ke beneficiary address
2. Refresh page
3. Klik tab **Beneficiary**
4. Lihat countdown berjalan

---

## Troubleshooting

**Error: "Network not supported"**
→ Pastikan MetaMask di Base Mainnet

**Error: "Insufficient funds"**
→ Butuh ETH di Base untuk gas

**Error: "Contract not found"**
→ Contract address belum diupdate di GitHub

**Tidak bisa deploy ke Vercel**
→ Pastikan GitHub repo public, atau authorize Vercel di GitHub settings

---

Selamat mencoba! 🌙🔐
