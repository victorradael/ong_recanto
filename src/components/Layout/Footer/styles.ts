import styled from 'styled-components';
import theme from '../../../utils/theme';
import { pawTextureDark } from '../../../utils/brand';

export const Container = styled.footer`
  position: relative;
  overflow: hidden;
  display: flex;
  justify-content: center;
  width: 100%;
  background: ${theme.colors.ink};
  border-top: 4px solid ${theme.colors.secondary};
  padding: 2.5rem 1rem;
  /* iPhone home indicator / safe area */
  padding-bottom: max(2.5rem, env(safe-area-inset-bottom));

  &::before {
    content: '';
    ${pawTextureDark}
  }
`;

export const Content = styled.div`
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1080px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.6rem;
  text-align: center;
`;

export const Tagline = styled.p`
  margin: 0;
  font-family: ${theme.fonts.heading};
  font-weight: 500;
  font-size: 1.1rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${theme.colors.secondary};

  svg {
    color: #E0565E; /* coração da logo, clareado p/ contraste sobre ink */
    vertical-align: -0.1em;
  }
`;

export const CopyRight = styled.p`
  margin: 0;
  font-size: 0.8rem;
  color: rgba(247, 247, 247, 0.7);

  @media (min-width: ${theme.breakpoints.tablet}) {
    font-size: 0.9rem;
  }
`;
