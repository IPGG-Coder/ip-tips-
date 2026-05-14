import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs) {
  return twMerge(clsx(inputs))
}

export function formatNumber(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + 'M'
  if (n >= 1_000) return (n / 1_000).toFixed(1) + 'K'
  return n.toString()
}

export function formatRank(rank) {
  if (!rank) return '—'
  return new Intl.NumberFormat('en-GB').format(rank)
}

export function rankDelta(current, previous) {
  if (!previous) return 0
  return previous - current
}

export function fixtureDifficulty(fdr) {
  if (fdr <= 2) return 'easy'
  if (fdr === 3) return 'medium'
  return 'hard'
}

export function positionLabel(pos) {
  const map = { 1: 'GK', 2: 'DEF', 3: 'MID', 4: 'FWD' }
  return map[pos] || 'UNK'
}
