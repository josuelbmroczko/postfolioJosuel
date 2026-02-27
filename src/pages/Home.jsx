import { useState, useMemo } from 'react';
import styled, { keyframes } from 'styled-components';
import TerminalText from '../components/TerminalText';
import FilterBar from '../components/FilterBar';
import NeonCard from '../components/NeonCard';
import projects from '../data/data';
import { FiChevronDown } from 'react-icons/fi';

const bounceDown = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(8px); }
`;

const Hero = styled.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 120px 20px 60px;
  position: relative;
`;

const Greeting = styled.p`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 4px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.primary};
  margin-bottom: 20px;
  opacity: 0.8;
`;

const HeroTitle = styled.h1`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: clamp(2rem, 5vw, 3.5rem);
  font-weight: 900;
  line-height: 1.2;
  background: ${({ theme }) => theme.gradients.neon};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 20px;
`;

const Subtitle = styled.p`
  font-size: 1.15rem;
  color: ${({ theme }) => theme.colors.textMuted};
  max-width: 520px;
  line-height: 1.7;
  margin-bottom: 40px;
`;

const TerminalWrapper = styled.div`
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid ${({ theme }) => theme.colors.glassBorder};
  border-radius: 12px;
  padding: 16px 28px;
  margin-bottom: 50px;
  backdrop-filter: blur(8px);
  display: inline-flex;
  align-items: center;
  gap: 10px;

  &::before {
    content: '>';
    color: ${({ theme }) => theme.colors.secondary};
    font-family: ${({ theme }) => theme.fonts.heading};
    font-weight: 700;
  }
`;

const ScrollHint = styled.a`
  position: absolute;
  bottom: 30px;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 1.6rem;
  animation: ${bounceDown} 2s ease-in-out infinite;
  opacity: 0.5;
  transition: opacity ${({ theme }) => theme.transition.fast};

  &:hover {
    opacity: 1;
    color: ${({ theme }) => theme.colors.primary};
  }
`;

const Section = styled.section`
  padding: 80px 20px;
  max-width: 1200px;
  margin: 0 auto;
  position: relative;
  z-index: 1;
`;

const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.6rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-align: center;
  margin-bottom: 10px;
  color: ${({ theme }) => theme.colors.white};
`;

const SectionLine = styled.div`
  width: 60px;
  height: 3px;
  background: ${({ theme }) => theme.gradients.neon};
  border-radius: 2px;
  margin: 0 auto 50px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 30px;

  @media (max-width: ${({ theme }) => theme.breakpoints.sm}) {
    grid-template-columns: 1fr;
  }
`;

const EmptyState = styled.p`
  text-align: center;
  font-family: ${({ theme }) => theme.fonts.heading};
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 1rem;
  letter-spacing: 2px;
  padding: 60px 0;
`;

const Footer = styled.footer`
  text-align: center;
  padding: 40px 20px;
  border-top: 1px solid ${({ theme }) => theme.colors.glassBorder};
  position: relative;
  z-index: 1;
`;

const FooterText = styled.p`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.7rem;
  letter-spacing: 2px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const FooterAccent = styled.span`
  background: ${({ theme }) => theme.gradients.neon};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 700;
`;

const Home = () => {
    const [filter, setFilter] = useState('all');

    const filtered = useMemo(
        () =>
            filter === 'all'
                ? projects
                : projects.filter((p) => p.type === filter),
        [filter]
    );

    return (
        <>
            <Hero>
                <Greeting>// olá, mundo</Greeting>
                <HeroTitle>Josuel — Full Stack Developer</HeroTitle>
                <Subtitle>
                    Construo experiências digitais com código limpo, arquitetura sólida e
                    um toque de inovação.
                </Subtitle>
                <TerminalWrapper>
                    <TerminalText
                        text="josuel@dev:~$ cat projetos.json"
                        speed={50}
                        fontSize="0.95rem"
                    />
                </TerminalWrapper>
                <ScrollHint href="#projects">
                    <FiChevronDown />
                </ScrollHint>
            </Hero>

            <Section id="projects">
                <SectionTitle>PROJETOS</SectionTitle>
                <SectionLine />
                <FilterBar active={filter} onFilter={setFilter} />
                {filtered.length > 0 ? (
                    <Grid>
                        {filtered.map((p, i) => (
                            <NeonCard key={p.id} project={p} delay={`${i * 0.1}s`} />
                        ))}
                    </Grid>
                ) : (
                    <EmptyState>Nenhum projeto encontrado nesta categoria.</EmptyState>
                )}
            </Section>

            <Footer>
                <FooterText>
                    © 2026 <FooterAccent>JOSUEL_DEV</FooterAccent> — Construído com React
                    + Styled Components
                </FooterText>
            </Footer>
        </>
    );
};

export default Home;
