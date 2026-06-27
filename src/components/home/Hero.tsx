'use client';

import dynamic from 'next/dynamic';
import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { COLORS } from '@/lib/utils';

const HeroScene = dynamic(() => import('@/components/3d/HeroScene'), {
  ssr: false,
  loading: () => <ScenePlaceholder />,
});

const HeroSection = styled.section`
  position: relative;
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
  background: ${COLORS.background};
  overflow: hidden;
  padding: 6rem 2rem 4rem;

  @media (max-width: 968px) {
    grid-template-columns: 1fr;
    min-height: auto;
    padding-top: 5rem;
  }
`;

const Content = styled.div`
  z-index: 2;
  max-width: 560px;
`;

const Badge = styled(motion.span)`
  display: inline-block;
  padding: 0.4rem 1rem;
  border-radius: 999px;
  background: rgba(14, 165, 233, 0.15);
  border: 1px solid ${COLORS.borderGlow};
  color: ${COLORS.primary};
  font-size: 0.875rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  margin-bottom: 1.5rem;
`;

const Title = styled(motion.h1)`
  font-size: clamp(2.5rem, 5vw, 3.75rem);
  font-weight: 800;
  line-height: 1.1;
  color: ${COLORS.textPrimary};
  margin-bottom: 1.25rem;

  span {
    background: linear-gradient(135deg, #0ea5e9, #a855f7);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
`;

const Subtitle = styled(motion.p)`
  font-size: 1.125rem;
  line-height: 1.7;
  color: ${COLORS.textSecondary};
  margin-bottom: 2rem;
`;

const CTAGroup = styled(motion.div)`
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
`;

const PrimaryBtn = styled(motion(Link))`
  display: inline-flex;
  align-items: center;
  padding: 0.875rem 1.75rem;
  border-radius: 10px;
  background: ${COLORS.primary};
  color: #fff;
  font-weight: 600;
  text-decoration: none;
  transition: box-shadow 0.3s;

  &:hover {
    box-shadow: 0 0 24px rgba(14, 165, 233, 0.4);
  }
`;

const GhostBtn = styled(motion(Link))`
  display: inline-flex;
  align-items: center;
  padding: 0.875rem 1.75rem;
  border-radius: 10px;
  background: transparent;
  border: 1px solid ${COLORS.borderGlow};
  color: ${COLORS.textPrimary};
  font-weight: 600;
  text-decoration: none;

  &:hover {
    border-color: ${COLORS.primary};
    background: rgba(14, 165, 233, 0.1);
  }
`;

const SceneWrapper = styled.div`
  position: relative;
  height: 500px;
  width: 100%;

  @media (max-width: 968px) {
    height: 350px;
    order: -1;
  }
`;

const ScenePlaceholder = styled.div`
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at center, rgba(14, 165, 233, 0.1), transparent);
  border-radius: 16px;
`;

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: 'easeOut' },
  }),
};

export default function Hero() {
  return (
    <HeroSection>
      <Content>
        <Badge custom={0} initial="hidden" animate="visible" variants={fadeUp}>
          Trusted Medical Equipment Supplier
        </Badge>
        <Title custom={1} initial="hidden" animate="visible" variants={fadeUp}>
          Advanced Healthcare <span>Equipment</span> for India
        </Title>
        <Subtitle custom={2} initial="hidden" animate="visible" variants={fadeUp}>
          Premium diagnostic, surgical, and monitoring equipment from certified
          manufacturers. Fast delivery across India with genuine warranty support.
        </Subtitle>
        <CTAGroup custom={3} initial="hidden" animate="visible" variants={fadeUp}>
          <PrimaryBtn href="/products" whileTap={{ scale: 0.97 }}>
            Shop Equipment
          </PrimaryBtn>
          <GhostBtn href="/contact" whileTap={{ scale: 0.97 }}>
            Get Quote
          </GhostBtn>
        </CTAGroup>
      </Content>
      <SceneWrapper>
        <HeroScene />
      </SceneWrapper>
    </HeroSection>
  );
}
