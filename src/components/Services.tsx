import { motion } from 'framer-motion'

const services = [
  {
    id: '01',
    title: 'Consulting',
    desc: 'High-level advisory for complex structural and organizational shifts.',
    icon: 'architecture',
    subtitle: 'Elite advisory',
  },
  {
    id: '02',
    title: 'Strategy',
    desc: 'Defining the long-term vision with surgical precision and market insight.',
    icon: 'tactic',
    subtitle: 'Future casting',
    offset: true,
  },
  {
    id: '03',
    title: 'Creative',
    desc: 'Visual narratives that command authority and define industry standards.',
    icon: 'brush',
    subtitle: 'Visual soul',
  },
  {
    id: '04',
    title: 'Business Dev',
    desc: 'Accelerating growth through strategic partnerships and internal scaling.',
    icon: 'rocket_launch',
    subtitle: 'Growth engine',
    offset: true,
  },
]

export default function Services() {
  return (
    <section id="services" className="py-32 px-6 md:px-12 max-w-screen-2xl mx-auto">
      <div className="mb-24 space-y-4">
        <div className="h-px w-24 bg-primary mb-8 animate-pulse"></div>
        <h2 className="font-headline text-4xl font-bold uppercase tracking-tighter">
          Strategic Domains
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {services.map((svc, i) => (
          <motion.div
            key={svc.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: i * 0.1 }}
            className={`group relative aspect-[4/5] bg-surface-container-low p-10 flex flex-col justify-between overflow-hidden ${
              svc.offset ? 'md:translate-y-12 bg-surface-container-high' : ''
            }`}
          >
            <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-[0.03] transition-opacity duration-700"></div>
            
            <div className="z-10 mt-4">
              <span className="material-symbols-outlined text-4xl text-primary">
                {svc.icon}
              </span>
              <h3 className="font-headline text-2xl font-bold mt-8 mb-4">
                {svc.title}
              </h3>
              <p className="font-body text-on-surface-variant text-sm leading-relaxed">
                {svc.desc}
              </p>
            </div>
            
            <div className="z-10 mt-auto">
              <span className="font-label text-[0.6rem] uppercase tracking-widest text-outline-variant group-hover:text-primary transition-colors">
                {svc.id} / {svc.subtitle}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
