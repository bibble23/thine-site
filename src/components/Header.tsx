import { motion } from 'framer-motion'
import { fadeDown } from '../lib/motion'

const NAV_LINKS = [
  { label: 'Problem', href: '#problem' },
  { label: 'Open Loops', href: '#open-loops' },
  { label: 'Memo', href: '#memo' },
  { label: 'Trust', href: '#trust' },
  { label: 'Metrics', href: '#metrics' },
]

interface HeaderProps {
  onOpenDrawer: () => void
}

export function Header({ onOpenDrawer }: HeaderProps) {
  return (
    <motion.header
      initial="hidden"
      animate="visible"
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-10 py-5"
    >
      <motion.a
        href="#"
        variants={fadeDown}
        custom={0}
        className="font-serif text-xl text-white/90 hover:text-white transition-colors duration-300"
      >
        Thine
      </motion.a>

      <motion.nav className="liquid-glass hidden md:flex items-center gap-0.5 px-3 py-2 rounded-full">
        {NAV_LINKS.map((link, i) => (
          <motion.a
            key={link.href}
            href={link.href}
            variants={fadeDown}
            custom={i + 1}
            className="px-3 py-1.5 text-[13px] tracking-wide text-white/55 hover:text-white/90 transition-colors duration-200 rounded-full hover:bg-white/[0.04]"
          >
            {link.label}
          </motion.a>
        ))}
      </motion.nav>

      <motion.button
        variants={fadeDown}
        custom={6}
        onClick={onOpenDrawer}
        className="liquid-glass px-4 py-2 rounded-full text-[13px] text-white/70 hover:text-white transition-colors duration-200 cursor-pointer"
      >
        Let's chat
      </motion.button>
    </motion.header>
  )
}
