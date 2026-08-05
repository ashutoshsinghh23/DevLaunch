import { motion } from 'framer-motion'

const Card = ({ children, className = '', hover = true }) => {
  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ type: 'spring', stiffness: 220, damping: 18 }}
      className={`rounded-3xl border border-white/10 bg-white/10 p-4 shadow-glow backdrop-blur-xl sm:p-5 ${className}`}
    >
      {children}
    </motion.div>
  )
}

export default Card
