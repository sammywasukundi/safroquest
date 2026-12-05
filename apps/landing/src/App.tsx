import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Nav } from './components/Nav';
import { ScrollToTop } from './components/ScrollToTop';
import { LangProvider } from './lib/lang';
import { ScrollTrigger, scrollTop, useSmoothScroll } from './lib/smooth';
import { BlogIndex, BlogPost } from './pages/Blog';
import { Home } from './pages/Home';

function Shell() {
  useSmoothScroll();
  const { pathname } = useLocation();
  useEffect(() => { scrollTop(); const t = setTimeout(() => ScrollTrigger.refresh(), 150); return () => clearTimeout(t); }, [pathname]);
  return (
    <>
      <Nav />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<BlogIndex />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}

// Hash routing keeps the site working on any static host (GitHub Pages included) without server rewrites.
export function App() {
  return (
    <LangProvider>
      <HashRouter><Shell /></HashRouter>
    </LangProvider>
  );
}
