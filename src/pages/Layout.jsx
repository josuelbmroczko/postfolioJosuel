import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AnimatedBackground from '../components/AnimatedBackground';

const Layout = () => (
    <>
        <AnimatedBackground />
        <Navbar />
        <main style={{ position: 'relative', zIndex: 1 }}>
            <Outlet />
        </main>
    </>
);

export default Layout;
