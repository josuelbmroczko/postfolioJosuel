import styled, { keyframes } from 'styled-components';
import { FiGithub, FiExternalLink, FiLock, FiYoutube } from 'react-icons/fi';

const floatIn = keyframes`
  from { opacity: 0; transform: translateY(30px) scale(0.96); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
`;

const pulse = keyframes`
  0%, 100% { box-shadow: 0 0 8px rgba(255, 60, 60, 0.4); }
  50% { box-shadow: 0 0 16px rgba(255, 60, 60, 0.7); }
`;

const Card = styled.article`
  position: relative;
  background: ${({ theme }) => theme.colors.bgCard};
  border: 1px solid ${({ theme }) => theme.colors.glassBorder};
  border-radius: 16px;
  overflow: hidden;
  backdrop-filter: blur(12px);
  animation: ${floatIn} 0.5s ease both;
  animation-delay: ${({ $delay }) => $delay || '0s'};
  transition: all ${({ theme }) => theme.transition.normal};

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 16px;
    padding: 1px;
    background: ${({ theme }) => theme.gradients.neon};
    mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
    mask-composite: exclude;
    -webkit-mask-composite: xor;
    opacity: 0;
    transition: opacity ${({ theme }) => theme.transition.normal};
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-8px) scale(1.02);
    box-shadow: ${({ theme }) => theme.shadows.neonCyanStrong};

    &::before {
      opacity: 1;
    }
  }
`;

const MediaWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;

  &::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 60px;
    background: linear-gradient(transparent, ${({ theme }) => theme.colors.bg});
    pointer-events: none;
    z-index: 2;
  }
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform ${({ theme }) => theme.transition.slow};

  ${Card}:hover & {
    transform: scale(1.1);
  }
`;

const Video = styled.video`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform ${({ theme }) => theme.transition.slow};

  ${Card}:hover & {
    transform: scale(1.1);
  }
`;

const PrivateBadge = styled.div`
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 3;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border-radius: 20px;
  background: rgba(255, 40, 40, 0.15);
  border: 1px solid rgba(255, 60, 60, 0.4);
  backdrop-filter: blur(10px);
  animation: ${pulse} 2.5s ease-in-out infinite;

  svg {
    font-size: 0.75rem;
    color: #ff4444;
  }
`;

const PrivateText = styled.span`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: #ff6666;
`;

const Body = styled.div`
  padding: 20px 24px 24px;
`;

const Title = styled.h3`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 1.1rem;
  letter-spacing: 1px;
  color: ${({ theme }) => theme.colors.white};
  margin-bottom: 10px;
`;

const Description = styled.p`
  font-size: 0.9rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.textMuted};
  margin-bottom: 16px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const TechList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
`;

const TechBadge = styled.span`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  padding: 4px 12px;
  border-radius: 20px;
  background: rgba(0, 242, 255, 0.08);
  color: ${({ theme }) => theme.colors.primary};
  border: 1px solid rgba(0, 242, 255, 0.2);
`;

const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`;

const LinkButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  padding: 8px 18px;
  border-radius: 8px;
  background: ${({ $primary, theme }) =>
    $primary ? theme.gradients.neon : 'transparent'};
  color: ${({ $primary, theme }) =>
    $primary ? theme.colors.bg : theme.colors.primary};
  border: 1px solid
    ${({ $primary, theme }) =>
    $primary ? 'transparent' : theme.colors.primary};
  transition: all ${({ theme }) => theme.transition.fast};

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.neonCyan};
  }
`;

const YouTubeButton = styled(LinkButton)`
  background: ${({ theme }) => `linear-gradient(135deg, #ff0000, ${theme.colors.secondary})`};
  color: #fff;
  border: 1px solid transparent;

  &:hover {
    box-shadow: 0 0 20px rgba(255, 0, 0, 0.4);
  }
`;

const renderMedia = (project) => {
  const { media, mediaType, title } = project;

  if (mediaType === 'video') {
    return (
      <Video
        src={media}
        autoPlay
        muted
        loop
        playsInline
        aria-label={title}
      />
    );
  }

  // 'image' and 'gif' both use <img>
  return <Image src={media} alt={title} loading="lazy" />;
};

const NeonCard = ({ project, delay }) => (
  <Card $delay={delay}>
    <MediaWrapper>
      {renderMedia(project)}
      {project.isPrivate && (
        <PrivateBadge>
          <FiLock />
          <PrivateText>Privado</PrivateText>
        </PrivateBadge>
      )}
    </MediaWrapper>
    <Body>
      <Title>{project.title}</Title>
      <Description>{project.description}</Description>
      <TechList>
        {project.techs.map((t) => (
          <TechBadge key={t}>{t}</TechBadge>
        ))}
      </TechList>
      <Links>
        {project.links.github && (
          <LinkButton
            href={project.links.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiGithub /> GitHub
          </LinkButton>
        )}
        {project.links.demo && (
          <LinkButton
            href={project.links.demo}
            target="_blank"
            rel="noopener noreferrer"
            $primary
          >
            <FiExternalLink /> Demo
          </LinkButton>
        )}
        {project.links.youtube && (
          <YouTubeButton
            href={project.links.youtube}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FiYoutube /> YouTube
          </YouTubeButton>
        )}
      </Links>
    </Body>
  </Card>
);

export default NeonCard;
