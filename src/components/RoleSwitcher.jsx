import { Shield, Eye } from 'lucide-react'
import { useStore } from '../store/useStore'
import clsx from 'clsx'

export default function RoleSwitcher() {
  const { role, setRole } = useStore()

  return (
    <div className="space-y-1.5">
      <p className="px-3 text-[10px] font-semibold uppercase tracking-widest text-slate-400 dark:text-slate-500">
        Role
      </p>
      <div className="flex rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-0.5 gap-0.5">
        {[
          { value: 'admin', label: 'Admin', icon: Shield },
          { value: 'viewer', label: 'Viewer', icon: Eye },
        ].map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            onClick={() => setRole(value)}
            className={clsx(
              'flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium transition-all duration-150',
              role === value
                ? value === 'admin'
                  ? 'bg-brand-500 text-white shadow-sm'
                  : 'bg-blue-500 text-white shadow-sm'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200'
            )}
          >
            <Icon size={12} strokeWidth={2.5} />
            {label}
          </button>
        ))}
      </div>
      <p className="px-3 text-[10px] text-slate-400 dark:text-slate-500">
        {role === 'admin' ? 'Can add & edit transactions' : 'Read-only access'}
      </p>
    </div>
  )
}
