import { motion } from 'framer-motion'
import { fadeUp, viewportOptions } from '../utils/animations'

const tags = {
  div: motion.div,
  section: motion.section,
  ul: motion.ul,
  article: motion.article,
}

// Envoltorio que anima su contenido al entrar en pantalla con las variantes compartidas.
function Reveal({ as = 'div', variants = fadeUp, children, ...rest }) {
  const Tag = tags[as]
  return (
    <Tag variants={variants} initial="hidden" whileInView="visible" viewport={viewportOptions} {...rest}>
      {children}
    </Tag>
  )
}

export default Reveal
