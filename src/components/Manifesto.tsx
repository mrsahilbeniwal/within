import { motion } from 'framer-motion'

export default function Manifesto() {
  return (
    <section id="philosophy" className="py-40 max-w-screen-2xl mx-auto overflow-hidden">
      <div className="grid grid-cols-12 gap-0 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1 }}
          className="col-span-12 md:col-span-7 overflow-hidden h-full"
        >
          <img 
            className="w-full grayscale hover:grayscale-0 transition-all duration-[2000ms] ease-in-out object-cover h-[500px] md:h-[600px]" 
            src="https://images.unsplash.com/photo-1598368195835-91e67f80c9d7?auto=format&fit=crop&q=80&w=1600"
            alt="Cinematic shot of a brutalist concrete office interior"
          />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 1, delay: 0.2 }}
          className="col-span-12 md:col-span-5 px-8 md:px-12 py-16 md:py-24 bg-surface-container-lowest h-full flex flex-col justify-center"
        >
          <span className="font-label text-sm uppercase tracking-[0.2rem] text-primary/60">
            Philosophy
          </span>
          <h3 className="font-headline text-4xl font-bold mt-6 mb-8 leading-tight">
            Architecture of the <br /> Void.
          </h3>
          <p className="font-body text-on-surface-variant text-lg leading-relaxed mb-12 italic border-l-2 border-primary/30 pl-6">
            "The most powerful statements are those whispered in a room full of noise."
          </p>
          <a className="inline-flex items-center gap-4 group cursor-pointer text-primary" href="#manifesto">
            <span className="font-headline uppercase font-bold tracking-widest text-xs">Read the Manifesto</span>
            <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">
              arrow_right_alt
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
