'use client';

import Link from 'next/link';
import styled from '@emotion/styled';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart, User, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useCartStore } from '@/store/cartStore';
import { COLORS } from '@/lib/utils';

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 1rem 2rem;
  background: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(16px);
  border-bottom: 1px solid rgba(14, 165, 233, 0.1);
`;

const Inner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Logo = styled(Link)`
  font-size: 1.5rem;
  font-weight: 800;
  color: ${COLORS.textPrimary};
  text-decoration: none;

  span {
    color: ${COLORS.primary};
  }
`;

const Links = styled.div<{ open: boolean }>`
  display: flex;
  align-items: center;
  gap: 2rem;

  @media (max-width: 768px) {
    position: fixed;
    top: 0;
    right: 0;
    height: 100vh;
    width: 280px;
    flex-direction: column;
    padding: 5rem 2rem 2rem;
    background: rgba(15, 23, 42, 0.98);
    transform: translateX(${({ open }) => (open ? '0' : '100%')});
    transition: transform 0.3s ease;
  }
`;

const NavLink = styled(Link)`
  color: ${COLORS.textSecondary};
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;

  &:hover {
    color: ${COLORS.primary};
  }
`;

const IconGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const IconBtn = styled(motion(Link))`
  position: relative;
  color: ${COLORS.textSecondary};
  display: flex;
  align-items: center;

  &:hover {
    color: ${COLORS.primary};
  }
`;

const Badge = styled.span`
  position: absolute;
  top: -6px;
  right: -8px;
  background: ${COLORS.primary};
  color: #fff;
  font-size: 0.65rem;
  font-weight: 700;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const MenuBtn = styled.button`
  display: none;
  background: none;
  border: none;
  color: ${COLORS.textPrimary};
  cursor: pointer;

  @media (max-width: 768px) {
    display: flex;
  }
`;

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const itemCount = useCartStore((s) => s.itemCount());

  return (
    <Nav>
      <Inner>
        <Logo href="/">
          Aqua<span>medi</span>
        </Logo>
        <Links open={open}>
          <NavLink href="/products" onClick={() => setOpen(false)}>
            Products
          </NavLink>
          <NavLink href="/categories" onClick={() => setOpen(false)}>
            Categories
          </NavLink>
          <NavLink href="/contact" onClick={() => setOpen(false)}>
            Contact
          </NavLink>
          <IconGroup>
            <IconBtn href="/wishlist" whileTap={{ scale: 0.97 }}>
              <Heart size={20} />
            </IconBtn>
            <IconBtn href="/cart" whileTap={{ scale: 0.97 }}>
              <ShoppingCart size={20} />
              {itemCount > 0 && <Badge>{itemCount}</Badge>}
            </IconBtn>
            <IconBtn href="/account" whileTap={{ scale: 0.97 }}>
              <User size={20} />
            </IconBtn>
          </IconGroup>
        </Links>
        <MenuBtn onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </MenuBtn>
      </Inner>
    </Nav>
  );
}
