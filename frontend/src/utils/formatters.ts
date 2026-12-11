export function formatCurrency(
  value: number | string | null | undefined,
  options: { maximumFractionDigits?: number; minimumFractionDigits?: number; notation?: 'standard' | 'compact' } = {},
): string {
  const num = Number(value ?? 0)
  const safeNum = Number.isFinite(num) ? num : 0
  const maxFrac = options.maximumFractionDigits ?? 2
  const minFrac = options.minimumFractionDigits ?? Math.min(2, maxFrac)

  return new Intl.NumberFormat('en-PH', {
    style: 'currency',
    currency: 'PHP',
    notation: options.notation ?? 'standard',
    minimumFractionDigits: options.notation === 'compact' ? 0 : minFrac,
    maximumFractionDigits: maxFrac,
  }).format(safeNum)
}

export function formatDate(value: string | null | undefined): string {
  if (!value) return '—'
  const iso = value.includes('T') || value.includes(' ') ? value : `${value}T00:00:00`
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('en-PH', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date)
}

export function formatShortDate(value: string | null | undefined): string {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('en-PH', {
    month: 'short',
    day: 'numeric',
  }).format(date)
}

export function formatTime(value: string | null | undefined): string {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('en-PH', {
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}

export function formatDateTime(value: string | null | undefined): string {
  if (!value) return '—'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat('en-PH', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}

export function getInitials(firstName?: string | null, lastName?: string | null, fallback = 'U'): string {
  const initials = `${firstName?.trim()[0] ?? ''}${lastName?.trim()[0] ?? ''}`.toUpperCase()
  return initials || fallback
}

export function formatStatusLabel(status: string): string {
  return status.replaceAll('_', ' ').replace(/\b\w/g, (character) => character.toUpperCase())
}
