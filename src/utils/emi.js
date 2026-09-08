/**
 * EMI = (P * R * (1+R)^N) / ((1+R)^N - 1)
 * P = principal (loan amount), R = monthly rate (annual%/12/100), N = months
 */
export function calculateEMI(principal, annualRatePercent, tenureMonths) {
  const P = Math.max(0, Number(principal) || 0)
  const N = Math.max(1, Math.floor(Number(tenureMonths) || 1))
  const annual = Math.max(0, Number(annualRatePercent) || 0)
  const R = annual / 12 / 100

  if (P <= 0) {
    return {
      emi: 0,
      totalPayable: 0,
      totalInterest: 0,
      principal: P,
    }
  }

  if (R === 0) {
    const emi = P / N
    return {
      emi,
      totalPayable: P,
      totalInterest: 0,
      principal: P,
    }
  }

  const pow = (1 + R) ** N
  const emi = (P * R * pow) / (pow - 1)
  const totalPayable = emi * N
  const totalInterest = Math.max(0, totalPayable - P)

  return {
    emi,
    totalPayable,
    totalInterest,
    principal: P,
  }
}

/** Max loan principal affordable at given EMI, rate, tenure (inverse of EMI formula). */
export function principalFromEMI(emi, annualRatePercent, tenureMonths) {
  const M = Math.max(0, Number(emi) || 0)
  const N = Math.max(1, Math.floor(Number(tenureMonths) || 1))
  const annual = Math.max(0, Number(annualRatePercent) || 0)
  const R = annual / 12 / 100
  if (M <= 0) return 0
  if (R === 0) return M * N
  const pow = (1 + R) ** N
  return (M * (pow - 1)) / (R * pow)
}

export function formatINR(value) {
  const n = Math.round(Number(value) || 0)
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(n)
}
