import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import PublicNavbar from './PublicNavbar';
import Footer from './Footer';

// Scrolls to #section after a router navigation such as <Link to="/#features">
function ScrollToHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0 });
    }
  }, [pathname, hash]);
  return null;
}

// Shell for all public pages (landing, login, sign up, forgot / reset password)
export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-black text-white">
      <ScrollToHash />
      <PublicNavbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}