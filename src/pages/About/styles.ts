import styled, { keyframes } from 'styled-components';
import theme from '../../utils/theme';
import { blobRadius, brandCard, brandHeading } from '../../utils/brand';

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  min-height: 100%;
  align-items: center;
  padding-bottom: 4rem;
`;

/* ── Slider ──────────────────────────────────────────────────────────────── */
const scroll = keyframes`
  0% { transform: translateX(0); }
  100% { transform: translateX(-50%); }
`;

export const SliderWrap = styled.div`
  width: 100vw;
  max-width: 100%;
  overflow: hidden;
  padding: 1.5rem 0 2rem;
  /* sobe sobre a onda do hero */
  margin-top: -2.5rem;
  position: relative;
  z-index: 2;

  @media (min-width: ${theme.breakpoints.tablet}) {
    margin-top: -4rem;
  }
`;

export const SliderTrack = styled.div`
  display: flex;
  width: max-content;
  animation: ${scroll} 50s linear infinite;

  &:hover {
    animation-play-state: paused;
  }

  @media (prefers-reduced-motion: reduce) {
    animation: none;
    overflow-x: auto;
    scrollbar-width: none;
    &::-webkit-scrollbar { display: none; }
  }

  /* fotos como polaroids levemente tortas, moldura branca e sombra marrom */
  img {
    width: 15rem;
    height: 10rem;
    object-fit: cover;
    margin-right: 1.25rem;
    border: 6px solid ${theme.colors.surface};
    border-radius: 0.9rem;
    box-shadow: 0 14px 28px -16px rgba(106, 71, 40, 0.7);
    transform: rotate(-1.5deg);

    &:nth-child(even) {
      transform: rotate(1.5deg) translateY(0.6rem);
    }

    @media (min-width: ${theme.breakpoints.tablet}) {
      width: 24rem;
      height: 16rem;
    }
  }
`;

/* ── Story: capítulos ligados por uma trilha pontilhada ───────────────────── */
export const StorySection = styled.section`
  max-width: 760px;
  width: 100%;
  padding: 1rem 1.5rem 0;
`;

export const Chapter = styled.article`
  position: relative;
  padding: 0 0 2.25rem 3.75rem;

  /* trilha entre capítulos */
  &::before {
    content: '';
    position: absolute;
    left: 1.2rem;
    top: 2.8rem;
    bottom: 0.4rem;
    border-left: 3px dotted rgba(106, 71, 40, 0.35);
  }

  &:last-child::before {
    display: none;
  }

  p {
    font-size: 1rem;
    line-height: 1.75;
    color: ${theme.colors.inkSoft};
    margin: 0 0 1rem;

    @media (min-width: ${theme.breakpoints.tablet}) {
      font-size: 1.08rem;
    }
  }
`;

export const ChapterMark = styled.span`
  position: absolute;
  left: 0;
  top: 0;
  width: 2.7rem;
  height: 2.7rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${blobRadius};
  background: ${theme.colors.secondary};
  border: 2px solid ${theme.colors.brown};
  color: ${theme.colors.brown};
  font-size: 1.1rem;

  svg {
    transform: rotate(-18deg);
  }
`;

export const SectionHeading = styled.h2`
  ${brandHeading}
  font-size: 1.5rem;
  margin: 0.2rem 0 0.9rem;

  @media (min-width: ${theme.breakpoints.tablet}) {
    font-size: 1.8rem;
  }
`;

/* ── Supporters ──────────────────────────────────────────────────────────── */
export const SupportersSection = styled.section`
  max-width: 1000px;
  width: 100%;
  padding: 0 1.5rem;
`;

export const SupportersHeading = styled.h2`
  ${brandHeading}
  text-align: center;
  font-size: clamp(1.6rem, 4vw, 2.2rem);
  margin: 0 0 0.6rem;
`;

export const SupportersLead = styled.p`
  text-align: center;
  margin: 0 auto 2rem;
  max-width: 34rem;
  color: ${theme.colors.inkSoft};
  line-height: 1.6;
`;

export const SupportersGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;

  @media (min-width: ${theme.breakpoints.tablet}) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

export const SupporterItem = styled.div`
  ${brandCard}
  padding: 0.6rem 0.6rem 1rem;
`;

export const VideoWrap = styled.div`
  width: 100%;
  border-radius: 0.8rem;
  overflow: hidden;
  margin-bottom: 0.8rem;
`;

export const SupporterLabel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
  padding: 0 0.6rem;

  strong {
    font-family: ${theme.fonts.heading};
    font-weight: 600;
    font-size: 1.15rem;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    color: ${theme.colors.brown};
  }

  span {
    font-size: 0.9rem;
    color: ${theme.colors.inkSoft};
  }
`;
