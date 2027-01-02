import { Outlet } from 'react-router-dom';
import { useReveal } from './useReveal';
import { Footer } from '../../components/Footer';
import { Navbar } from '../../components/Navigation';

export const MainLayout = () => {
  useReveal();

  return (
    <>
      <Navbar />

      <main>
        <Outlet />
      </main>

      <Footer />
    </>
  );
};