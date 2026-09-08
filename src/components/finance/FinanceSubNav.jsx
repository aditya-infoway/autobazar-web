import { NavLink } from 'react-router-dom'

const links = [
  { to: '/finance', label: 'Overview', end: true },
  { to: '/finance/emi-calculator', label: 'EMI calculator' },
  { to: '/finance/loan-eligibility', label: 'Loan eligibility' },
  { to: '/compare', label: 'Compare' },
  { to: '/recommendation', label: 'Recommendations' },
  { to: '/tools/budget-planner', label: 'Budget planner' },
  { to: '/tools/running-cost', label: 'Running cost' },
]

export default function FinanceSubNav() {
  return (
    <div className="mb-8 overflow-x-auto scrollbar-hide border-b border-gray-200/80 pb-px">
      <nav className="flex min-w-max gap-1 md:gap-2" aria-label="Finance tools">
        {links.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `whitespace-nowrap rounded-t-xl px-3 py-2.5 text-sm font-semibold transition md:px-4 ${
                isActive
                  ? 'bg-primary-light text-primary-blue border-b-2 border-primary-blue -mb-px'
                  : 'text-gray-600 hover:text-ink hover:bg-slate-50'
              }`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
