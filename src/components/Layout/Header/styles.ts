import styled, { keyframes } from 'styled-components';
import theme from '../../../utils/theme';
import { blobRadius, pawTextureHero } from '../../../utils/brand';

const float = keyframes`
  0%, 100% { transform: translateY(0) rotate(-2deg); }
  50%      { transform: translateY(-8px) rotate(2deg); }
`;

export const Container = styled.header`
  position: relative;
  overflow: hidden;
  width: 100%;
  background: radial-gradient(
    ellipse 90% 120% at 85% 20%,
    ${theme.colors.deepLight} 0%,
    ${theme.colors.deep} 55%,
    #040f14 100%
  );
  padding: 3rem 1.5rem 5rem;

  @media (min-width: ${theme.breakpoints.tablet}) {
    padding: 4rem 2rem 6rem;
  }
`;

export const Texture = styled.div`
  ${pawTextureHero}
`;

export const Inner = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  max-width: 1080px;
  margin: 0 auto;
`;

export const Text = styled.div`
  max-width: 40rem;
`;

export const Eyebrow = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin: 0 0 1rem;
  padding: 0.35rem 0.9rem;
  border-radius: 2rem;
  background: ${theme.colors.secondary};
  color: ${theme.colors.brown};
  font-family: ${theme.fonts.heading};
  font-weight: 600;
  font-size: 0.85rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;

  svg {
    transform: rotate(-20deg);
  }
`;

export const Title = styled.h1`
  margin: 0 0 1rem;
  font-family: ${theme.fonts.heading};
  font-weight: 700;
  font-size: clamp(2.2rem, 7vw, 3.8rem);
  line-height: 1.05;
  text-transform: uppercase;
  color: ${theme.colors.whiteText};
`;

export const Lead = styled.p`
  margin: 0;
  font-size: clamp(1rem, 2.3vw, 1.2rem);
  line-height: 1.7;
  color: rgba(247, 247, 247, 0.88);
`;

/* Logo dentro de uma mancha orgânica ciano, com anel amarelo: eco da forma da logo */
export const LogoBadge = styled.div`
  display: none;
  flex-shrink: 0;
  position: relative;
  width: 14rem;
  height: 14rem;
  border-radius: ${blobRadius};
  background: rgba(0, 232, 255, 0.12);
  box-shadow:
    0 0 0 3px rgba(255, 240, 57, 0.55),
    0 0 4rem rgba(0, 232, 255, 0.25);

  @media (min-width: ${theme.breakpoints.tablet}) {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  @media (min-width: ${theme.breakpoints.desktop}) {
    width: 17rem;
    height: 17rem;
  }

  @media (prefers-reduced-motion: no-preference) {
    animation: ${float} 6s ease-in-out infinite;
  }
`;

export const Logo = styled.img`
  width: 118%;
  height: auto;
  filter: drop-shadow(0 0.6rem 1.2rem rgba(0, 0, 0, 0.35));
`;

export const Wave = styled.svg`
  position: absolute;
  left: 0;
  bottom: -1px;
  width: 100%;
  height: 3.5rem;
  fill: ${theme.colors.cream};

  @media (min-width: ${theme.breakpoints.tablet}) {
    height: 5rem;
  }
`;
