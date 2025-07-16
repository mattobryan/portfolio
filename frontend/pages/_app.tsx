// frontend/pages/_app.tsx
import '../styles/globals.css';
import type { AppProps } from 'next/app';

function MyApp({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />;
}

export default MyApp;
// This is the custom App component for a Next.js application.
// It wraps the entire application and allows you to initialize pages.