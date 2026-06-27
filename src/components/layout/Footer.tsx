'use client';

import styled from '@emotion/styled';
import Link from 'next/link';
import { COLORS } from '@/lib/utils';

const FooterEl = styled.footer`
  padding: 4rem 2rem 2rem;
  background: #0a0f1a;
  border-top: 1px solid rgba(14, 165, 233, 0.1);
`;

const Grid = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 2rem;

  @media (max-width: 768px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const Brand = styled.div``;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: 800;
  color: ${COLORS.textPrimary};
  text-decoration: none;

  span {
    color: ${COLORS.primary};
  }
`;

const Desc = styled.p`
  color: ${COLORS.textMuted};
  font-size: 0.875rem;
  line-height: 1.6;
  margin-top: 1rem;
  max-width: 280px;
`;

const Column = styled.div``;

const ColumnTitle = styled.h4`
  color: ${COLORS.textPrimary};
  font-weight: 700;
  margin-bottom: 1rem;
  font-size: 0.95rem;
`;

const FooterLink = styled(Link)`
  display: block;
  color: ${COLORS.textMuted};
  text-decoration: none;
  font-size: 0.875rem;
  margin-bottom: 0.5rem;

  &:hover {
    color: ${COLORS.primary};
  }
`;

const Bottom = styled.div`
  max-width: 1280px;
  margin: 3rem auto 0;
  padding-top: 2rem;
  border-top: 1px solid rgba(14, 165, 233, 0.1);
  text-align: center;
  color: ${COLORS.textMuted};
  font-size: 0.8rem;
`;

export default function Footer() {
  return (
    <FooterEl>
      <Grid>
        <Brand>
          <Logo href="/">
            Aqua<span>medi</span>
          </Logo>
          <Desc>
            India&apos;s trusted medical equipment supplier. Quality diagnostic,
            surgical, and monitoring equipment with pan-India delivery.
          </Desc>
        </Brand>
        <Column>
          <ColumnTitle>Shop</ColumnTitle>
          <FooterLink href="/products">All Products</FooterLink>
          <FooterLink href="/categories">Categories</FooterLink>
          <FooterLink href="/products?featured=true">Featured</FooterLink>
        </Column>
        <Column>
          <ColumnTitle>Company</ColumnTitle>
          <FooterLink href="/about">About Us</FooterLink>
          <FooterLink href="/contact">Contact</FooterLink>
          <FooterLink href="/contact">Get Quote</FooterLink>
        </Column>
        <Column>
          <ColumnTitle>Account</ColumnTitle>
          <FooterLink href="/login">Login</FooterLink>
          <FooterLink href="/account">My Account</FooterLink>
          <FooterLink href="/account/orders">Orders</FooterLink>
        </Column>
      </Grid>
      <Bottom>
        © {new Date().getFullYear()} Aquamedi. All rights reserved. | aquamedi.co.in
      </Bottom>
    </FooterEl>
  );
}
