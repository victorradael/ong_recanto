import styled from 'styled-components';
import theme from '../../utils/theme';
import { blobRadius, brandCard } from '../../utils/brand';

export const Content = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.2rem;
  width: 100%;
  max-width: 860px;

  @media (min-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
`;

export const ContactCard = styled.a`
  ${brandCard}
  display: flex;
  align-items: center;
  gap: 1.2rem;
  padding: 1.3rem 1.4rem;
  text-decoration: none;
  transition: transform 0.2s ease, border-color 0.2s, box-shadow 0.2s;

  /* ícone dentro da mancha amarela da logo */
  svg {
    flex-shrink: 0;
    width: 3.6rem;
    height: 3.6rem;
    padding: 0.85rem;
    border-radius: ${blobRadius};
    background: ${theme.colors.secondary};
    border: 2px solid ${theme.colors.brown};
    color: ${theme.colors.brown};
    transition: transform 0.3s ease;
  }

  p {
    display: flex;
    flex-direction: column;
    gap: 0.2rem;
    min-width: 0;
    margin: 0;
    font-family: ${theme.fonts.heading};
    font-weight: 600;
    font-size: 1.4rem;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    color: ${theme.colors.brown};
    line-height: 1.1;
  }

  span {
    font-family: ${theme.fonts.body};
    font-weight: 400;
    font-size: 0.9rem;
    letter-spacing: 0;
    text-transform: none;
    color: ${theme.colors.inkSoft};
    overflow-wrap: anywhere;
  }

  &:hover {
    transform: translateY(-3px);
    border-color: ${theme.colors.brown};
    box-shadow: 0 18px 32px -20px rgba(106, 71, 40, 0.7);

    svg {
      transform: rotate(-8deg) scale(1.05);
    }
  }

  &:focus-visible {
    outline: 3px solid ${theme.colors.primaryText};
    outline-offset: 3px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;

    &:hover,
    &:hover svg {
      transform: none;
    }
  }
`;
