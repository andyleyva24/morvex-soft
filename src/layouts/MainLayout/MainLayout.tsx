import { Outlet } from 'react-router-dom';
import { Navbar } from '../../components/Navigation';

export const MainLayout = () => {
  return (
    <>
      <Navbar />

      <main>
        <Outlet />
      </main>

      {/* Aquí agregaremos nuestro Footer */}
    </>
  );
};