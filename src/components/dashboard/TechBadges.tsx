import { motion } from 'framer-motion';
import { Badge } from '@/components/ui/badge';
import type { Technology } from '@/types';

interface TechBadgesProps {
  technologies: Technology[];
}

export function TechBadges({ technologies }: TechBadgesProps) {
  if (!technologies.length) {
    return <p className="text-sm text-text-muted">No technologies detected</p>;
  }

  return (
    <div className="flex flex-wrap gap-3">
      {technologies.map((tech, i) => (
        <motion.div
          key={`${tech.name}-${i}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05 }}
          whileHover={{ scale: 1.05 }}
        >
          <Badge variant={i % 3 === 0 ? 'default' : i % 3 === 1 ? 'secondary' : 'accent'}>
            {tech.name}
            <span className="ml-1 opacity-60">· {tech.confidence}%</span>
          </Badge>
        </motion.div>
      ))}
    </div>
  );
}
