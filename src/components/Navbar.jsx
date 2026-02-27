import { useState, useEffect } from 'react';
import styled from 'styled-components';
import { Link, useLocation } from 'react-router-dom';
import { FiTerminal } from 'react-icons/fi';

const Nav = styled.nav`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  padding: 0 40px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: ${({ $scrolled, theme }) =>
        $scrolled
            ? 'rgba(10, 10, 15, 0.92)'
            : 'transparent'};
  backdrop-filter: ${({ $scrolled }) =>
        $scrolled ? 'blur(16px)' : 'none'};
  border-bottom: 1px solid
    ${({ $scrolled, theme }) =>
        $scrolled ? theme.colors.glassBorder : 'transparent'};
  transition: all ${({ theme }) => theme.transition.normal};
`;

const Logo = styled(Link)`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.2rem;
  font-weight: 800;
  letter-spacing: 2px;
  background: ${({ theme }) => theme.gradients.neon};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all ${({ theme }) => theme.transition.fast};

  &:hover {
    filter: drop-shadow(${({ theme }) => theme.shadows.neonCyan});
  }
`;

const LogoIcon = styled(FiTerminal)`
  color: ${({ theme }) => theme.colors.primary};
  font-size: 1.4rem;
  -webkit-text-fill-color: initial;
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 32px;

  @media (max-width: ${({ theme }) => theme.breakpoints.md}) {
    display: none;
  }
`;

const NavLink = styled.a`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textMuted};
  transition: color ${({ theme }) => theme.transition.fast};
  position: relative;

  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 0;
    height: 2px;
    background: ${({ theme }) => theme.gradients.neon};
    border-radius: 1px;
    transition: width ${({ theme }) => theme.transition.normal};
  }

  &:hover {
    color: ${({ theme }) => theme.colors.primary};

    &::after {
      width: 100%;
    }
  }
`;

const StatusDot = styled.span`
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #00ff88;
  box-shadow: 0 0 8px #00ff88;
  margin-right: 8px;
  animation: pulse-dot 2s ease infinite;

  @keyframes pulse-dot {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.6; transform: scale(0.8); }
  }
`;

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <Nav $scrolled={scrolled}>
            <Logo to="/">
                <LogoIcon />
                JOSUEL_DEV
            </Logo>
            <NavLinks>
                <NavLink href="#projects">Projetos</NavLink>
                <NavLink href="#about">Sobre</NavLink>
                <NavLink href="#contact">
                    <StatusDot />
                    Contato
                </NavLink>
            </NavLinks>
        </Nav>
    );
};

export default Navbar;
