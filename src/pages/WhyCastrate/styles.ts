import styled from 'styled-components';
import { Link } from 'react-router-dom';
import theme from '../../utils/theme';
import {
  blobRadius,
  brandButton,
  brandHeading,
  pawSvg,
  pawTextureHero,
} from '../../utils/brand';

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  max-width: 820px;
  margin: 1rem auto 4rem;
  padding: 0 1.5rem;
  box-sizing: border-box;

  @media (min-width: ${theme.breakpoints.tablet}) {
    padding: 0 2rem;
  }
`;

/* ── TOC: perguntas como etiquetas com patinha ───────────────────────────── */
export const TocList = styled.ol`
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  list-style: none;
  padding: 0;
  margin: 0 0 2.5rem;
`;

export const TocItem = styled.li`
  a {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    padding: 0.45rem 0.9rem;
    border-radius: 2rem;
    background: ${theme.colors.surface};
    border: 1px solid ${theme.colors.brownSoft};
    color: ${theme.colors.ink};
    font-size: 0.85rem;
    font-weight: 500;
    text-decoration: none;
    transition: background 0.2s, border-color 0.2s;

    &::before {
      content: '';
      width: 0.85rem;
      height: 0.85rem;
      flex-shrink: 0;
      background: ${pawSvg('#6A4728')} no-repeat center / contain;
      transform: rotate(-15deg);
    }

    &:hover {
      background: ${theme.colors.secondary};
      border-color: ${theme.colors.brown};
    }

    &:focus-visible {
      outline: 3px solid ${theme.colors.primaryText};
      outline-offset: 2px;
    }
  }
`;

/* ── Accordion ───────────────────────────────────────────────────────────── */
export const AccordionList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
  margin-bottom: 1.5rem;
`;

export const AccordionItem = styled.div`
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.brownSoft};
  border-radius: 1.1rem;
  overflow: hidden;
  scroll-margin-top: 5rem;
  box-shadow: 0 12px 26px -22px rgba(106, 71, 40, 0.6);
`;

interface BtnProps {
  $open: boolean;
}
export const AccordionButton = styled.button<BtnProps>`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 1rem;
  background: ${({ $open }) => ($open ? theme.colors.secondary : theme.colors.surface)};
  border: none;
  padding: 1rem 1.2rem;
  font-size: 0.95rem;
  font-weight: 600;
  color: ${theme.colors.ink};
  text-align: left;
  cursor: pointer;
  transition: background 0.2s;

  > span:nth-child(2) {
    flex: 1;
  }

  > svg {
    flex-shrink: 0;
    font-size: 0.85rem;
    color: ${theme.colors.brown};
    transform: ${({ $open }) => ($open ? 'rotate(180deg)' : 'rotate(0)')};
    transition: transform 0.2s ease;

    @media (prefers-reduced-motion: reduce) {
      transition: none;
    }
  }

  &:hover {
    background: ${({ $open }) => ($open ? theme.colors.secondary : theme.colors.cream)};
  }

  &:focus-visible {
    outline: 3px solid ${theme.colors.primaryText};
    outline-offset: -3px;
  }

  @media (min-width: ${theme.breakpoints.tablet}) {
    font-size: 1.05rem;
  }
`;

export const QuestionNumber = styled.span`
  flex-shrink: 0;
  width: 2.2rem;
  height: 2.2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: ${blobRadius};
  background: ${theme.colors.cream};
  border: 2px solid ${theme.colors.brown};
  color: ${theme.colors.brown};
  font-family: ${theme.fonts.heading};
  font-weight: 700;
  font-size: 1.05rem;
`;

export const AccordionPanel = styled.div`
  padding: 1.1rem 1.2rem 1.3rem 4.4rem;
  background: ${theme.colors.surface};
  border-top: 2px solid ${theme.colors.brown};

  &[hidden] {
    display: none;
  }

  @media (max-width: ${theme.breakpoints.mobile}) {
    padding-left: 1.2rem;
  }

  p {
    margin: 0 0 0.8rem;
    font-size: 0.95rem;
    line-height: 1.7;
    color: ${theme.colors.inkSoft};

    &:last-child {
      margin-bottom: 0;
    }
  }
`;

/* ── Disclaimer ──────────────────────────────────────────────────────────── */
export const Disclaimer = styled.p`
  font-size: 0.85rem;
  color: ${theme.colors.inkSoft};
  line-height: 1.5;
  border-top: 2px dotted rgba(106, 71, 40, 0.3);
  padding-top: 1rem;
  margin-bottom: 2.5rem;
`;

/* ── CTA: mesmo azul-petróleo do hero, com as patinhas caminhando ───────── */
export const CtaSection = styled.section`
  position: relative;
  overflow: hidden;
  background: radial-gradient(
    ellipse 100% 140% at 90% 0%,
    ${theme.colors.deepLight} 0%,
    ${theme.colors.deep} 60%,
    #040f14 100%
  );
  border-radius: 1.5rem;
  border-bottom: 6px solid ${theme.colors.secondary};
  padding: 2.5rem 1.5rem;
  text-align: center;
  color: ${theme.colors.whiteText};

  > *:not(:first-child) {
    position: relative;
    z-index: 1;
  }

  p {
    margin: 0.6rem auto 1.6rem;
    max-width: 30rem;
    font-size: 0.95rem;
    line-height: 1.6;
    opacity: 0.88;
  }
`;

export const CtaTexture = styled.div`
  ${pawTextureHero}
`;

export const CtaTitle = styled.h2`
  ${brandHeading}
  color: ${theme.colors.secondary};
  font-size: clamp(1.5rem, 4vw, 2rem);
  margin: 0;
`;

export const CtaActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  justify-content: center;
`;

export const PixBtn = styled.button`
  ${brandButton}
  padding: 0.8rem 1.6rem;
  font-size: 0.95rem;

  img {
    height: 1.2rem;
    object-fit: contain;
  }

  &:focus-visible {
    outline-color: ${theme.colors.whiteText};
  }
`;

export const SecondaryLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: transparent;
  color: ${theme.colors.whiteText};
  border: 2px solid ${theme.colors.whiteText};
  text-decoration: none;
  border-radius: 2rem;
  padding: calc(0.8rem - 2px) calc(1.6rem - 2px);
  font-size: 0.95rem;
  font-weight: 700;
  transition: background 0.2s, transform 0.15s;

  svg {
    font-size: 1.1rem;
  }

  &:hover {
    background: rgba(255, 255, 255, 0.12);
    transform: translateY(-1px);
  }

  &:focus-visible {
    outline: 3px solid ${theme.colors.secondary};
    outline-offset: 3px;
  }
`;
