'use client';

import styled from '@emotion/styled';
import Link from 'next/link';
import ProductCard3D from '@/components/products/ProductCard3D';
import { COLORS } from '@/lib/utils';
import type { Product } from '@/types/database';

const Section = styled.section`
  padding: 5rem 2rem;
  background: ${COLORS.background};
`;

const Header = styled.div`
  max-width: 1280px;
  margin: 0 auto 3rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 1rem;
`;

const Title = styled.h2`
  font-size: 2.25rem;
  font-weight: 800;
  color: ${COLORS.textPrimary};
`;

const ViewAll = styled(Link)`
  color: ${COLORS.primary};
  font-weight: 600;
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const Grid = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;

  @media (max-width: 968px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

interface FeaturedProductsProps {
  products: (Product & { categories?: { name: string } | null })[];
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
  return (
    <Section>
      <Header>
        <Title>Featured Products</Title>
        <ViewAll href="/products">View All →</ViewAll>
      </Header>
      <Grid>
        {products.map((product) => (
          <ProductCard3D key={product.id} product={product} />
        ))}
      </Grid>
    </Section>
  );
}
