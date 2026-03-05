'use client'

import { ConnectButton } from '@rainbow-me/rainbowkit'
import { useDeadMansSwitch } from '@/hooks/useDeadMansSwitch'
import { useState } from 'react'

export default function Home() {
  const {
    owner,
    beneficiary,
    balance,
    remainingTime,
    remainingSeconds,
    message,
    canClaim,
    isOwner,
    isBeneficiary,
    checkIn,
    claim,
    deposit,
    setBeneficiary,
    setInterval,
    isCheckingIn,
    isClaiming,
  } = useDeadMansSwitch()

  const [depositAmount, setDepositAmount] = useState('0.01')
  const [beneficiaryAddr, setBeneficiaryAddr] = useState('')
  const [beneficiaryMsg, setBeneficiaryMsg] = useState('')
  const [intervalDays, setIntervalDays] = useState('30')
  const [activeTab, setActiveTab] = useState<'owner' | 'beneficiary'>('owner')

  const getStatusColor = () => {
    if (!remainingSeconds) return 'gray'
    if (remainingSeconds < 86400) return 'danger'
    if (remainingSeconds < 604800) return 'warning'
    return 'success'
  }

  const statusColor = getStatusColor()

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Dead Man&apos;s Switch</h1>
            <p className="text-gray-400 mt-1">Secure your legacy on-chain</p>
          </div>
          <ConnectButton />
        </header>

        {/* Status Card */}
        <div className="card mb-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-gray-400 text-sm">Contract Balance</p>
              <p className="text-2xl font-bold text-white">{parseFloat(balance).toFixed(4)} ETH</p>
            </div>
            <div className="text-right">
              <p className="text-gray-400 text-sm">Time Remaining</p>
              <p className={`text-2xl font-bold ${
                statusColor === 'danger' ? 'text-danger' :
                statusColor === 'warning' ? 'text-warning' :
                statusColor === 'success' ? 'text-success' : 'text-gray-400'
              }`}>
                {remainingTime || '--'}
              </p>
            </div>
          </div>
          
          {/* Progress bar */}
          {remainingSeconds && (
            <div className="mt-4">
              <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className={`h-full transition-all duration-500 ${
                    statusColor === 'danger' ? 'bg-danger' :
                    statusColor === 'warning' ? 'bg-warning' :
                    statusColor === 'success' ? 'bg-success' : 'bg-gray-600'
                  }`}
                  style={{ width: `${Math.min(100, (remainingSeconds / (30 * 86400)) * 100)}%` }}
                />
              </div>
            </div>
          )}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('owner')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'owner' 
                ? 'bg-accent text-white' 
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            Owner
          </button>
          <button
            onClick={() => setActiveTab('beneficiary')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              activeTab === 'beneficiary' 
                ? 'bg-accent text-white' 
                : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            Beneficiary
          </button>
        </div>

        {/* Owner Panel */}
        {activeTab === 'owner' && (
          <div className="space-y-6">
            {/* Check In */}
            <div className="card">
              <h3 className="text-xl font-semibold mb-4">Check In</h3>
              <p className="text-gray-400 mb-4">
                Reset the timer by checking in. This prevents the beneficiary from claiming.
              </p>
              <button
                onClick={() => checkIn()}
                disabled={isCheckingIn}
                className="btn-primary w-full md:w-auto"
              >
                {isCheckingIn ? 'Checking In...' : 'Check In Now'}
              </button>
            </div>

            {/* Deposit */}
            <div className="card">
              <h3 className="text-xl font-semibold mb-4">Deposit Funds</h3>
              <div className="flex gap-4 items-end">
                <div className="flex-1">
                  <label className="block text-gray-400 text-sm mb-2">Amount (ETH)</label>
                  <input
                    type="number"
                    step="0.001"
                    min="0.001"
                    value={depositAmount}
                    onChange={(e) => setDepositAmount(e.target.value)}
                    className="input"
                  />
                </div>
                <button
                  onClick={() => deposit(depositAmount)}
                  className="btn-primary"
                >
                  Deposit
                </button>
              </div>
            </div>

            {/* Set Beneficiary */}
            <div className="card">
              <h3 className="text-xl font-semibold mb-4">Set Beneficiary</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Beneficiary Address</label>
                  <input
                    type="text"
                    placeholder="0x..."
                    value={beneficiaryAddr}
                    onChange={(e) => setBeneficiaryAddr(e.target.value)}
                    className="input"
                  />
                </div>
                <div>
                  <label className="block text-gray-400 text-sm mb-2">Secret Message</label>
                  <textarea
                    placeholder="This message will be revealed to the beneficiary..."
                    value={beneficiaryMsg}
                    onChange={(e) => setBeneficiaryMsg(e.target.value)}
                    className="input h-24 resize-none"
                  />
                </div>
                <button
                  onClick={() => setBeneficiary(beneficiaryAddr, beneficiaryMsg)}
                  disabled={!beneficiaryAddr}
                  className="btn-primary w-full md:w-auto"
                >
                  Set Beneficiary
                </button>
              </div>
              {beneficiary && (
                <div className="mt-4 p-3 bg-gray-800 rounded-lg">
                  <p className="text-gray-400 text-sm">Current Beneficiary</p>
                  <p className="font-mono text-sm truncate">{beneficiary}</p>
                </div>
              )}
            </div>

            {/* Set Interval */}
            <div className="card">
              <h3 className="text-xl font-semibold mb-4">Set Check-in Interval</h3>
              <div className="flex gap-4 items-end">
                <div className="flex-1">
                  <label className="block text-gray-400 text-sm mb-2">Days</label>
                  <input
                    type="number"
                    min="1"
                    max="365"
                    value={intervalDays}
                    onChange={(e) => setIntervalDays(e.target.value)}
                    className="input"
                  />
                </div>
                <button
                  onClick={() => setInterval(parseInt(intervalDays))}
                  className="btn-primary"
                >
                  Set Interval
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Beneficiary Panel */}
        {activeTab === 'beneficiary' && (
          <div className="space-y-6">
            <div className="card">
              <h3 className="text-xl font-semibold mb-4">Claim Status</h3>
              
              {canClaim ? (
                <div className="space-y-4">
                  <div className="p-4 bg-success/10 border border-success rounded-lg">
                    <p className="text-success font-semibold">✓ You can claim now!</p>
                    <p className="text-gray-400 text-sm mt-1">
                      The owner has not checked in for the required period.
                    </p>
                  </div>
                  
                  {message && (
                    <div className="p-4 bg-gray-800 rounded-lg">
                      <p className="text-gray-400 text-sm mb-2">Secret Message from Owner:</p>
                      <p className="text-white whitespace-pre-wrap">{message}</p>
                    </div>
                  )}
                  
                  <button
                    onClick={() => claim()}
                    disabled={isClaiming}
                    className="btn-danger w-full"
                  >
                    {isClaiming ? 'Claiming...' : `Claim ${parseFloat(balance).toFixed(4)} ETH`}
                  </button>
                </div>
              ) : (
                <div className="p-4 bg-gray-800 rounded-lg text-center">
                  <p className="text-gray-400">
                    {remainingTime 
                      ? `You must wait ${remainingTime} before claiming.`
                      : 'Connect your wallet to check claim status.'}
                  </p>
                </div>
              )}
            </div>

            <div className="card">
              <h3 className="text-xl font-semibold mb-4">How It Works</h3>
              <ol className="space-y-2 text-gray-400 list-decimal list-inside">
                <li>Owner deposits funds into the contract</li>
                <li>Owner sets a beneficiary and check-in interval</li>
                <li>Owner must check in periodically to reset the timer</li>
                <li>If owner fails to check in, beneficiary can claim funds + message</li>
              </ol>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>Contract: {owner ? 'Deployed' : 'Not configured'}</p>
          <p className="mt-1">Built on Base Network</p>
        </footer>
      </div>
    </main>
  )
}
