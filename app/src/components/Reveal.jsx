import { motion } from 'framer-motion'

// Wrap any block of content to have it fade + slide into view as the user
// scrolls to it. `once` keeps it from re-triggering on scroll-back.
export default function Reveal({
  children,
  delay = 0,
  y = 28,
  x = 0,
  duration = 0.6,
  className = '',
  as = 'div',
}) {
  const MotionTag = motion[as] || motion.div

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: false, margin: '-60px' }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </MotionTag>
  )
}
