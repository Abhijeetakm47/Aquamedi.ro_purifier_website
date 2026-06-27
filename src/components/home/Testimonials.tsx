'use client';

import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { COLORS } from '@/lib/utils';

const Section = styled.section`
  padding: 5rem 2rem;
  background: linear-gradient(180deg, #1e293b, ${COLORS.background});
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
`;

const Grid = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled(motion.div)`
  padding: 2rem;
  border-radius: 16px;
  background: ${COLORS.cardBg};
  border: 1px solid rgba(14, 165, 233, 0.1);
  transform-style: preserve-3d;
`;

const Stars = styled.div`
  display: flex;
  gap: 2px;
  color: #fbbf24;
  margin-bottom: 1rem;
`;

const Quote = styled.p`
  color: ${COLORS.textSecondary};
  line-height: 1.7;
  margin-bottom: 1.5rem;
  font-style: italic;
`;

const Author = styled.div`
  display: flex;
  flex-direction: column;
`;

const Name = styled.span`
  font-weight: 700;
  color: ${COLORS.textPrimary};
`;

const Role = styled.span`
  font-size: 0.875rem;
  color: ${COLORS.textMuted};
`;

const testimonials = [
  {
    quote:
      'Aquamedi delivered our hospital equipment on time with excellent quality. Their support team is very responsive.',
    name: 'Dr. Rajesh Kumar',
    role: 'Hospital Administrator, Delhi',
  },
  {
    quote:
      'Genuine products at competitive prices. We have been sourcing diagnostic equipment from them for 3 years.',
    name: 'Priya Sharma',
    role: 'Lab Manager, Mumbai',
  },
  {
    quote:
      'Fast delivery to our clinic in Bangalore. The pulse oximeters and BP monitors work flawlessly.',
    name: 'Dr. Anil Mehta',
    role: 'Clinic Owner, Bangalore',
  },
];

export default function Testimonials() {
  return (
    <Section>
      <Header>
        <Title>What Our Customers Say</Title>
      </Header>
      <Grid>
        {testimonials.map((t, i) => (
          <Card
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <Stars>
              {[...Array(5)].map((_, j) => (
                <Star key={j} size={16} fill="#fbbf24" />
              ))}
            </Stars>
            <Quote>&ldquo;{t.quote}&rdquo;</Quote>
            <Author>
              <Name>{t.name}</Name>
              <Role>{t.role}</Role>
            </Author>
          </Card>
        ))}
      </Grid>
    </Section>
  );
}
