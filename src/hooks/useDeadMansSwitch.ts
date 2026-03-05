'use client'

import { useReadContract, useWriteContract, useAccount } from 'wagmi'
import { CONTRACT_ADDRESS, CONTRACT_ABI } from '@/lib/contract'
import { parseEther, formatEther } from 'viem'

export function useDeadMansSwitch() {
  const { address } = useAccount()
  
  const { data: owner } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: CONTRACT_ABI,
    functionName: 'owner',
  })
  
  const { data: beneficiary } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: CONTRACT_ABI,
    functionName: 'beneficiary',
  })
  
  const { data: balance } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: CONTRACT_ABI,
    functionName: 'balance',
  })
  
  const { data: lastCheckIn } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: CONTRACT_ABI,
    functionName: 'lastCheckIn',
  })
  
  const { data: interval } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: CONTRACT_ABI,
    functionName: 'interval',
  })
  
  const { data: message } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: CONTRACT_ABI,
    functionName: 'message',
  })
  
  const { data: canClaim } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: CONTRACT_ABI,
    functionName: 'canClaim',
  })
  
  const { data: remainingTime } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: CONTRACT_ABI,
    functionName: 'getRemainingTime',
  })
  
  const { writeContract: deposit, isPending: isDepositing } = useWriteContract()
  const { writeContract: checkIn, isPending: isCheckingIn } = useWriteContract()
  const { writeContract: setBeneficiary, isPending: isSettingBeneficiary } = useWriteContract()
  const { writeContract: setInterval, isPending: isSettingInterval } = useWriteContract()
  const { writeContract: claim, isPending: isClaiming } = useWriteContract()
  const { writeContract: withdraw, isPending: isWithdrawing } = useWriteContract()
  
  const isOwner = address && owner && address.toLowerCase() === (owner as string).toLowerCase()
  const isBeneficiary = address && beneficiary && address.toLowerCase() === (beneficiary as string).toLowerCase()
  
  const formatTime = (seconds: number) => {
    const days = Math.floor(seconds / 86400)
    const hours = Math.floor((seconds % 86400) / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    if (days > 0) return `${days}d ${hours}h ${minutes}m`
    if (hours > 0) return `${hours}h ${minutes}m`
    return `${minutes}m`
  }
  
  return {
    owner: owner as string | undefined,
    beneficiary: beneficiary as string | undefined,
    balance: balance ? formatEther(balance as bigint) : '0',
    balanceRaw: balance as bigint | undefined,
    lastCheckIn: lastCheckIn ? Number(lastCheckIn) * 1000 : undefined,
    interval: interval ? Number(interval) : undefined,
    message: message as string | undefined,
    canClaim: canClaim as boolean | undefined,
    remainingTime: remainingTime ? formatTime(Number(remainingTime)) : undefined,
    remainingSeconds: remainingTime ? Number(remainingTime) : undefined,
    isOwner,
    isBeneficiary,
    address,
    deposit: (amount: string) => deposit({
      address: CONTRACT_ADDRESS,
      abi: CONTRACT_ABI,
      functionName: 'deposit',
      value: parseEther(amount),
    }),
    checkIn: () => checkIn({
      address: CONTRACT_ADDRESS,
      abi: CONTRACT_ABI,
      functionName: 'checkIn',
    }),
    setBeneficiary: (addr: string, msg: string) => setBeneficiary({
      address: CONTRACT_ADDRESS,
      abi: CONTRACT_ABI,
      functionName: 'setBeneficiary',
      args: [addr as `0x${string}`, msg],
    }),
    setInterval: (days: number) => setInterval({
      address: CONTRACT_ADDRESS,
      abi: CONTRACT_ABI,
      functionName: 'setInterval',
      args: [BigInt(days * 86400)],
    }),
    claim: () => claim({
      address: CONTRACT_ADDRESS,
      abi: CONTRACT_ABI,
      functionName: 'claim',
    }),
    withdraw: (amount: string) => withdraw({
      address: CONTRACT_ADDRESS,
      abi: CONTRACT_ABI,
      functionName: 'withdraw',
      args: [parseEther(amount)],
    }),
    isDepositing,
    isCheckingIn,
    isSettingBeneficiary,
    isSettingInterval,
    isClaiming,
    isWithdrawing,
  }
}
