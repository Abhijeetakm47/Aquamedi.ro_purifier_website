import '../styles/globals.css';
import { useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import Head from 'next/head';
import { BRAND } from '../lib/products';
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';

export default function App({ Component, pageProps }) {
  useEffect(() => {
    useCartStore.persist.rehydrate();
    useAuthStore.persist.rehydrate();
  }, []);

  return (
    <>
      <Head>
        <title>{`${BRAND.name} — ${BRAND.tagline}`}</title>
        <meta name="description" content="Aquamedi RO Water Purifier — Pure Water at Every Doorstep. Shop domestic & commercial RO plants, pumps & spare parts." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/images/placeholder.svg" />
      </Head>
      <Component {...pageProps} />
      <Toaster
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#0A1628',
            color: '#00D4FF',
            border: '1px solid rgba(0,212,255,0.3)',
          },
        }}
      />
    </>
  );
}
