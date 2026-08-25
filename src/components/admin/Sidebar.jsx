import { motion } from 'framer-motion'
import { LayoutDashboard, Plus, List, LogOut, Gem } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'add', label: 'Add Product', icon: Plus },
  { id: 'manage', label: 'Manage Products', icon: List },
]

export default function Sidebar({ activeSection, onSectionChange }) {
  const { logout } = useAuth()

  return (
    <aside className="w-64 bg-charcoal-light border-r border-gold/10 flex flex-col min-h-screen">
      <div className="p-6 border-b border-gold/10">
        <div className="flex items-center gap-2">
          <Gem className="w-6 h-6 text-gold" />
          <span className="font-serif text-lg font-bold text-ivory">Secure Worldz</span>
        </div>
        <p className="text-ivory-muted text-xs mt-1">Admin Panel</p>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map(item => (
          <motion.button
            key={item.id}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSectionChange(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
              activeSection === item.id
                ? 'bg-gold/10 text-gold border border-gold/20'
                : 'text-ivory-muted hover:text-ivory hover:bg-charcoal-mid'
            }`}
          >
            <item.icon className="w-5 h-5" />
            {item.label}
          </motion.button>
        ))}
      </nav>

      <div className="p-4 border-t border-gold/10">
        <motion.button
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.98 }}
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400/70 hover:text-red-400 hover:bg-red-500/5 transition-all"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </motion.button>
      </div>
    </aside>
  )
}
