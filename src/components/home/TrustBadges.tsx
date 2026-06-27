'use client';

import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import { Shield, Users, Truck, BadgeCheck } from 'lucide-react';
import { COLORS } from '@/lib/utils';

const Section = styled.section`
  padding: 4rem 2rem;
  background: ${COLORS.background};
`;

const Grid = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;

  @media (max-width: 968px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const Badge = styled(motion.div)`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 2rem 1.5rem;
  border-radius: 16px;
  background: ${COLORS.cardBg};
  border: 1px solid rgba(14, 165, 233, 0.1);
  transform-style: preserve-3d;
`;

const IconWrap = styled.div`
  width: 56px;
  height: 56px;
  border-radius: 12px;
  background: rgba(14, 165, 233, 0.15);
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${COLORS.primary};
  margin-bottom: 1rem;
`;

const Title = styled.h3`
  font-size: 1rem;
  font-weight: 700;
  color: ${COLORS.textPrimary};
  margin-bottom: 0.5rem;
`;

const Desc = styled.p`
  font-size: 0.875rem;
  color: ${COLORS.textMuted};
`;

const badges = [
  { icon: Shield, title: 'ISO Certified', desc: 'Quality assured products' },
  { icon: Users, title: '10,000+ Customers', desc: 'Trusted across India' },
  { icon: Truck, title: 'Fast Delivery', desc: 'Pan-India shipping' },
  { icon: BadgeCheck, title: 'Genuine Products', desc: '100% authentic equipment' },
];

export default function TrustBadges() {
  return (
    <Section>
      <Grid>
        {badges.map((b, i) => (
          <Badge
            key={b.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <IconWrap>
              <b.icon size={28} />
            </IconWrap>
            <Title>{b.title}</Title>
            <Desc>{b.desc}</Desc>
          </Badge>
        ))}
      </Grid>
    </Section>
  );
}
