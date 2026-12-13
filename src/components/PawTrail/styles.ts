import styled, { keyframes } from 'styled-components';
import theme from '../../utils/theme';

const stepIn = keyframes`
  0%, 100% { opacity: 0.25; }
  12%, 40% { opacity: 1; }
`;

export const Trail = styled.div<{ $light?: boolean }>`
  display: flex;
  justify-content: center;
  gap: clamp(0.8rem, 3vw, 1.6rem);
  margin: 2.5rem auto;
  color: ${({ $light }) => ($light ? theme.colors.secondary : theme.colors.brown)};
  opacity: ${({ $light }) => ($light ? 0.7 : 0.45)};
`;

export const Step = styled.span<{ $index: number }>`
  display: inline-flex;
  font-size: 1.1rem;
  /* alterna pata esquerda/direita, andando para a direita */
  transform: translateY(${({ $index }) => ($index % 2 ? '0.45rem' : '-0.45rem')}) rotate(90deg);

  @media (prefers-reduced-motion: no-preference) {
    animation: ${stepIn} 4.2s ease-in-out infinite;
    animation-delay: ${({ $index }) => $index * 0.35}s;
  }
`;
