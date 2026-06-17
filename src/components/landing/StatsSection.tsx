import { motion } from 'framer-motion';
import { CountUp } from '@/components/dashboard/CountUp';
import { STATS } from '@/constants';

export function StatsSection() {
  return (
    <section className="relative py-20 px-4">
      <div className="mx-auto max-w-7xl">
        <div className="glass rounded-3xl p-8 sm:p-12">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl font-bold gradient-text sm:text-4xl">
                  <CountUp end={stat.value} decimals={stat.suffix === 's' ? 1 : 0} suffix={stat.suffix} />
                </div>
                <p className="mt-2 text-sm text-text-muted">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
