export const formatNumber = (value) => Number(value || 0).toLocaleString('es-BO')

export const formatMoney = (value) => `Bs ${Number(value || 0).toFixed(2)}`

export const iconClass = (name) => `bi bi-${name}`
