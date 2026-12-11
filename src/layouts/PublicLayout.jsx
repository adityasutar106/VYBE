import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PublicNavbar } from '../components/Navbar/PublicNavbar';
import { PublicFooter } from '../components/Footer/PublicFooter';

export function PublicLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-charcoal text-white">
      <PublicNavbar />
      <main className="flex-1">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          <Outlet />
        </motion.div>
      </main>
      <PublicFooter />
    </div>
  );
}
