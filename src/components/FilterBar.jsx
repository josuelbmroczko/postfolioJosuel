import styled from 'styled-components';

const Bar = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
  margin-bottom: 40px;
`;

const Pill = styled.button`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 0.8rem;
  font-weight: 600;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  padding: 10px 28px;
  border-radius: 50px;
  background: ${({ $active, theme }) =>
    $active ? theme.gradients.neon : 'transparent'};
  color: ${({ $active, theme }) =>
    $active ? theme.colors.bg : theme.colors.primary};
  border: 1px solid
    ${({ $active, theme }) =>
    $active ? 'transparent' : theme.colors.primary};
  transition: all ${({ theme }) => theme.transition.normal};
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 50px;
    opacity: ${({ $active }) => ($active ? 0.3 : 0)};
    box-shadow: ${({ theme }) => theme.shadows.neonCyanStrong};
    transition: opacity ${({ theme }) => theme.transition.normal};
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: ${({ theme }) => theme.shadows.neonCyan};
    background: ${({ $active, theme }) =>
    $active ? theme.gradients.neon : 'rgba(0, 242, 255, 0.1)'};
  }
`;

const categories = [
  { key: 'all', label: 'Todos' },
  { key: 'Full Stack', label: 'Full Stack' },
  { key: 'backend', label: 'Backend' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'video', label: 'Vídeo' },
];

const FilterBar = ({ active, onFilter }) => (
  <Bar>
    {categories.map((c) => (
      <Pill
        key={c.key}
        $active={active === c.key}
        onClick={() => onFilter(c.key)}
      >
        {c.label}
      </Pill>
    ))}
  </Bar>
);

export default FilterBar;
