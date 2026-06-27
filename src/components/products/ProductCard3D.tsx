'use client';

import Image from 'next/image';
import Link from 'next/link';
import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import { ShoppingCart } from 'lucide-react';
import { use3DTilt } from '@/hooks/use3DTilt';
import { useCartStore } from '@/store/cartStore';
import { COLORS, formatINRNumber } from '@/lib/utils';
import type { Product } from '@/types/database';

const Card = styled(motion.div)`
  position: relative;
  border-radius: 16px;
  background: ${COLORS.cardBg};
  border: 1px solid rgba(14, 165, 233, 0.1);
  overflow: hidden;
  transform-style: preserve-3d;
  transition: border-color 0.3s, box-shadow 0.3s;

  &:hover {
    border-color: ${COLORS.borderGlow};
    box-shadow: 0 8px 32px rgba(14, 165, 233, 0.15);
  }
`;

const ImageWrap = styled.div`
  position: relative;
  height: 220px;
  overflow: hidden;
  background: rgba(15, 23, 42, 0.5);
`;

const Body = styled.div`
  padding: 1.25rem;
`;

const Category = styled.span`
  font-size: 0.75rem;
  color: ${COLORS.primary};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-weight: 600;
`;

const Name = styled(Link)`
  display: block;
  font-size: 1.05rem;
  font-weight: 700;
  color: ${COLORS.textPrimary};
  text-decoration: none;
  margin: 0.5rem 0;
  line-height: 1.4;

  &:hover {
    color: ${COLORS.primary};
  }
`;

const PriceRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 1rem;
`;

const Price = styled.span`
  font-size: 1.25rem;
  font-weight: 800;
  color: ${COLORS.textPrimary};
`;

const AddBtn = styled(motion.button)`
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.6rem 1rem;
  border-radius: 10px;
  background: ${COLORS.primary};
  color: #fff;
  border: none;
  font-weight: 600;
  font-size: 0.875rem;
  cursor: pointer;

  &:hover {
    box-shadow: 0 0 16px rgba(14, 165, 233, 0.4);
  }
`;

interface ProductCard3DProps {
  product: Product & { categories?: { name: string } | null };
}

export default function ProductCard3D({ product }: ProductCard3DProps) {
  const { ref, handleMouseMove, handleMouseLeave } = use3DTilt();
  const addItem = useCartStore((s) => s.addItem);

  const categoryName =
    product.categories?.name ?? 'Medical Equipment';

  return (
    <Card
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
    >
      <ImageWrap>
        <Image
          src={product.image_url || '/placeholder-product.svg'}
          alt={product.name}
          fill
          style={{ objectFit: 'cover' }}
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </ImageWrap>
      <Body>
        <Category>{categoryName}</Category>
        <Name href={`/products/${product.slug}`}>{product.name}</Name>
        <PriceRow>
          <Price>₹{formatINRNumber(product.price)}</Price>
          <AddBtn
            whileTap={{ scale: 0.97 }}
            onClick={() =>
              addItem({
                id: product.id,
                name: product.name,
                price: product.price,
                image: product.image_url || '',
                slug: product.slug,
              })
            }
          >
            <ShoppingCart size={16} />
            Add to Cart
          </AddBtn>
        </PriceRow>
      </Body>
    </Card>
  );
}
