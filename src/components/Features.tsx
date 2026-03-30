import { motion } from 'framer-motion'
import { Target, Lightbulb, TrendingUp, Layers } from 'lucide-react'

const features = [
  {
    name: 'Strategic Vision Alignment',
    description: 'We help you crystallize your goals and map out a precise, actionable roadmap to achieve them.',
    icon: Target,
    color: 'text-[#8545e8]',
    bg: 'bg-primary/10',
  },
  {
    name: 'Creative Problem Solving',
    description: 'Break through barriers with innovative approaches tailored to your specific challenges.',
    icon: Lightbulb,
    color: 'text-[#FFD700]',
    bg: 'bg-accent/10',
  },
  {
    name: 'Growth Optimization',
    description: 'Unlock explosive growth by refining your processes and identifying hidden opportunities.',
    icon: TrendingUp,
    color: 'text-[#5DADE2]',
    bg: 'bg-secondary/10',
  },
  {
    name: 'Holistic Development',
    description: 'A comprehensive approach that ensures all areas of your life and business are in absolute synergy.',
    icon: Layers,
    color: 'text-[#8545e8]',
    bg: 'bg-primary/10',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-24 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-extrabold tracking-tight mb-4"
          >
            Elevate every aspect of your <span className="gradient-text">Master Plan</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-xl text-slate-600"
          >
            We deploy a multi-faceted strategy to ensure you are not just participating, but completely dominating your niche.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300 relative overflow-hidden group"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br from-white/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity`}
              />
              <div className="relative z-10">
                <div className={`inline-flex items-center justify-center p-4 rounded-2xl ${feature.bg} ${feature.color} mb-6`}>
                  <feature.icon className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{feature.name}</h3>
                <p className="text-lg text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
