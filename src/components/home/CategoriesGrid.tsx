'use client';

import Link from 'next/link';
import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import {
  Stethoscope,
  Scissors,
  Activity,
  FlaskConical,
  Bed,
  Package,
} from 'lucide-react';
import { COLORS } from '@/lib/utils';
import type { Category } from '@/types/database';

const Section = styled.section`
  padding: 5rem 2rem;
  background: linear-gradient(180deg, ${COLORS.background}, #1e293b);
`;

const Header = styled.div`
  max-width: 1280px;
  margin: 0 auto 3rem;
  text-align: center;
`;

const Title = styled.h2`
  font-size: 2.25rem;
  font-weight: 800;
  color: ${COLORS.textPrimary};
  margin-bottom: 0.75rem;
`;

const Subtitle = styled.p`
  color: ${COLORS.textSecondary};
  font-size: 1.05rem;
`;

const Grid = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled(motion(Link))`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  border-radius: 16px;
  background: ${COLORS.cardBg};
  border: 1px solid rgba(14, 165, 233, 0.1);
  text-decoration: none;
  transform-style: preserve-3d;
  transition: border-color 0.3s, box-shadow 0.3s;

  &:hover {
    border-color: ${COLORS.borderGlow};
    box-shadow: 0 8px 32px rgba(14, 165, 233, 0.12);
  }
`;

const IconWrap = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 16px;
  background: rgba(14, 165, 233, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${COLORS.primary};
  margin-bottom: 1rem;
`;

const Name = styled.span`
  font-weight: 700;
  color: ${COLORS.textPrimary};
  font-size: 1.05rem;
  text-align: center;
`;

const iconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  Stethoscope,
  Scissors,
  Activity,
  FlaskConical,
  Bed,
  Package,
};

interface CategoriesGridProps {
  categories: Category[];
}

export default function CategoriesGrid({ categories }: CategoriesGridProps) {
  return (
    <Section>
      <Header>
        <Title>Shop by Category</Title>
        <Subtitle>Browse our comprehensive medical equipment catalog</Subtitle>
      </Header>
      <Grid>
        {categories.map((cat, i) => {
          const Icon = iconMap[cat.icon || 'Package'] || Package;
          return (
            <Card
              key={cat.id}
              href={`/categories/${cat.slug}`}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileTap={{ scale: 0.97 }}
            >
              <IconWrap>
                <Icon size={32} />
              </IconWrap>
              <Name>{cat.name}</Name>
            </Card>
          );
        })}
      </Grid>
    </Section>
  );
}
