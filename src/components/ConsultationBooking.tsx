import { useEffect } from 'react'
import { motion } from 'framer-motion'
import Cal, { getCalApi } from '@calcom/embed-react'

export default function ConsultationBooking() {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({})
      cal('ui', {
        styles: {
          branding: { brandColor: '#8545e8' },
        },
        hideEventTypeDetails: false,
        layout: 'month_view',
      })
    })()
  }, [])

  return (
    <section id="booking" className="py-32 px-6">
      <div className="max-w-6xl mx-auto bg-surface-container-high border-l-4 border-primary p-6 md:p-12 relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-12">
          
          <div className="max-w-xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-headline text-4xl md:text-5xl font-bold tracking-tighter mb-6"
            >
              Schedule Your <br /> Entry Into The Scene.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="font-body text-on-surface-variant text-lg leading-relaxed"
            >
              We accept a limited number of clients per quarter to ensure focused, elite delivery. Inquire below to directly align schedules.
            </motion.p>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="w-full max-w-md bg-surface-container-low backdrop-blur-md p-4 md:p-8 border border-outline-variant/10 shadow-2xl relative z-20"
          >
            <div className="w-full min-h-[400px] overflow-hidden rounded-md bg-white/95">
              <Cal
                calLink="team/rickroll/15min"
                style={{ width: '100%', height: '100%', overflow: 'hidden' }}
                config={{ layout: 'month_view', theme: 'light' }}
              />
            </div>
          </motion.div>
          
        </div>

        {/* Background Decoration */}
        <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none"></div>
      </div>
    </section>
  )
}
