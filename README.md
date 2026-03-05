# 🔐 Dead Man's Switch

A secure on-chain legacy tool built on Base network. Store ETH and secret messages that automatically release to your designated beneficiary if you don't check in for a specified period.

## How It Works

1. **Deposit Funds** — Store ETH in the smart contract
2. **Set Beneficiary** — Designate who receives the funds and include a secret message
3. **Set Interval** — Choose how often you need to check in (e.g., 30 days)
4. **Check In** — Reset the timer anytime by checking in
5. **Auto-Release** — If you don't check in, your beneficiary can claim the funds and read your message

## Use Cases

- **Crypto Inheritance** — Ensure your family can access your funds
- **Emergency Access** — Store recovery keys or important info
- **Dead Drop** — Secure messaging that releases on condition
- **Proof of Life** — Automatic release if something happens to you

## Tech Stack

- **Smart Contract**: Solidity ^0.8.20
- **Frontend**: Next.js 14 + React + TypeScript
- **Styling**: Tailwind CSS
- **Web3**: RainbowKit + wagmi + viem
- **Network**: Base Mainnet

## Security Features

✅ No external calls — pure timelock logic  
✅ Only owner can deposit, check in, and change settings  
✅ Beneficiary can only claim after timeout  
✅ All transactions transparent on-chain  

## Contract Functions

| Function | Description |
|----------|-------------|
| `deposit()` | Add ETH to the contract |
| `checkIn()` | Reset the timer (owner only) |
| `setBeneficiary(address, message)` | Set who receives funds (owner only) |
| `setInterval(days)` | Change check-in period (owner only) |
| `claim()` | Claim funds after timeout (beneficiary only) |
| `canClaim()` | Check if claim is available |
| `getRemainingTime()` | Get seconds until claimable |

## Deploy

### 1. Deploy Contract

Using Remix:
1. Open https://remix.ethereum.org
2. Create `DeadMansSwitch.sol`
3. Compile with Solidity 0.8.20
4. Deploy to Base Mainnet

### 2. Setup Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
# Add your WalletConnect Project ID
npm run dev
```

### 3. Deploy to Vercel

1. Push to GitHub
2. Import to Vercel
3. Add environment variable:
   - `NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID`
4. Deploy!

## Contract Address

Update `src/lib/contract.ts` with your deployed contract address.

---

Built with ❤️ on Base
