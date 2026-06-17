import { motion } from 'framer-motion';
import { Zap, Search, Eye, Shield, Cpu } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { FEATURES } from '@/constants';

const iconMap = { Zap, Search, Eye, Shield, Cpu };

export function FeatureShowcase() {
  return (
    <section id="features" className="relative py-24 px-4">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold sm:text-4xl">
            Mission Control for <span className="gradient-text">Your Website</span>
          </h2>
          <p className="mt-4 text-text-muted">Five intelligence modules. One comprehensive report.</p>
        </motion.div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => {
            const Icon = iconMap[feature.icon as keyof typeof iconMap];
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="group h-full hover:border-primary/30 hover:neon-glow hover:-translate-y-1">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 transition-all group-hover:from-primary/40 group-hover:to-secondary/40">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold">{feature.title}</h3>
                  <p className="mt-2 text-sm text-text-muted leading-relaxed">{feature.description}</p>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
