import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center items-center px-6 pt-24 hero-gradient overflow-hidden">
      <div className="max-w-5xl w-full text-center relative z-10">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-block font-label text-sm uppercase tracking-[0.3rem] text-primary mb-8 animate-pulse"
        >
          Established MMXXIV
        </motion.span>
        
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="font-headline text-6xl md:text-9xl font-extrabold tracking-tighter text-on-surface mb-8 leading-[0.9]"
        >
          The Scene <br /> Within
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="font-body text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto mb-16 tracking-wide leading-relaxed"
        >
          Elevate every aspect of your Master Plan. We bridge the gap between architectural precision and creative business evolution.
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-center gap-6"
        >
          <a
            href="#booking"
            className="w-full md:w-auto px-10 py-5 bg-primary-container text-on-primary-container font-bold uppercase tracking-widest text-sm rounded-none shadow-[0_0_30px_-5px_var(--color-primary-container)] hover:translate-y-[2px] transition-all text-center"
          >
            Book Consultation
          </a>
          <a
            href="#services"
            className="w-full md:w-auto px-10 py-5 border border-outline-variant/30 text-on-surface font-bold uppercase tracking-widest text-sm hover:bg-surface-bright transition-all text-center"
          >
            Explore Services
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.2 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2"
      >
        <span className="material-symbols-outlined text-4xl animate-bounce">
          keyboard_double_arrow_down
        </span>
      </motion.div>
    </section>
  )
}
