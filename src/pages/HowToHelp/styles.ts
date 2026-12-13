import styled from 'styled-components';
import theme from '../../utils/theme';
import {
  blobRadius,
  brandButton,
  brandCard,
  brandHeading,
  pawList,
} from '../../utils/brand';

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  max-width: 1000px;
  margin: 1rem auto 4rem;
  padding: 0 1.5rem;
  box-sizing: border-box;

  @media (min-width: ${theme.breakpoints.tablet}) {
    padding: 0 2rem;
  }
`;

/* Faixa de transparência: mancha amarela da logo com contorno marrom */
export const TransparencyBox = styled.div`
  display: flex;
  align-items: center;
  gap: 1.2rem;
  background: ${theme.colors.secondary};
  border: 2px solid ${theme.colors.brown};
  border-radius: 1.5rem 3rem 1.5rem 3rem;
  box-shadow: 0 6px 0 ${theme.colors.brown};
  padding: 1.3rem 1.5rem;
  margin-bottom: 2.5rem;

  svg {
    font-size: 2.2rem;
    color: ${theme.colors.brown};
    flex-shrink: 0;
  }

  p {
    margin: 0;
    font-size: 1rem;
    line-height: 1.6;
    color: ${theme.colors.ink};
    font-weight: 500;
  }
`;

export const HelpGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;

  @media (min-width: ${theme.breakpoints.desktop}) {
    grid-template-columns: repeat(2, 1fr);
    align-items: start;
  }
`;

export const HelpSection = styled.section<{ $featured?: boolean }>`
  ${brandCard}
  padding: 1.6rem 1.5rem;
  border-top: 6px solid
    ${({ $featured }) => ($featured ? theme.colors.secondary : theme.colors.primary)};

  > p {
    font-size: 0.95rem;
    line-height: 1.6;
    color: ${theme.colors.inkSoft};
    margin: 0 0 1rem;
  }
`;

export const StepTag = styled.span`
  position: absolute;
  top: 1rem;
  right: 1rem;
  padding: 0.25rem 0.75rem;
  border-radius: ${blobRadius};
  background: ${theme.colors.secondary};
  color: ${theme.colors.brown};
  font-family: ${theme.fonts.heading};
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
`;

export const SectionTitle = styled.h2`
  ${brandHeading}
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 1.4rem;
  margin: 0 0 1rem;

  img {
    height: 1.4rem;
    object-fit: contain;
  }

  svg {
    font-size: 1.15rem;
    color: ${theme.colors.primaryText};
  }

  @media (min-width: ${theme.breakpoints.tablet}) {
    font-size: 1.6rem;
  }
`;

export const PixCard = styled.div`
  > p {
    margin: 0 0 1.2rem;
    font-size: 0.95rem;
    line-height: 1.6;
    color: ${theme.colors.inkSoft};
  }
`;

/* Chave Pix como um "ticket" pontilhado */
export const PixKey = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.8rem;
  padding: 1rem;
  background: ${theme.colors.cream};
  border: 2px dashed rgba(106, 71, 40, 0.35);
  border-radius: 1rem;

  span {
    font-weight: 700;
    font-size: 0.95rem;
    color: ${theme.colors.ink};
  }
`;

export const PixLogo = styled.img`
  height: 1.8rem;
  object-fit: contain;
`;

export const CopyBtn = styled.button`
  ${brandButton}
  position: relative;
  padding: 0.5rem 1.2rem;
  font-size: 0.9rem;
`;

export const CopyFeedback = styled.span`
  position: absolute;
  bottom: calc(100% + 0.5rem);
  left: 50%;
  transform: translateX(-50%);
  background: ${theme.colors.ink};
  color: ${theme.colors.secondary};
  font-size: 0.75rem;
  padding: 0.25rem 0.6rem;
  border-radius: 0.3rem;
  white-space: nowrap;
  pointer-events: none;
`;

export const BankCard = styled.div`
  border-radius: 1rem;
  overflow: hidden;
  background: ${theme.colors.cream};
`;

export const BankRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px dashed rgba(106, 71, 40, 0.2);

  &:last-child {
    border-bottom: none;
  }

  span {
    flex-shrink: 0;
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: ${theme.colors.brown};
  }

  strong {
    font-size: 0.95rem;
    color: ${theme.colors.ink};
    text-align: right;
  }
`;

export const ItemsList = styled.ul`
  ${pawList}
  display: flex;
  flex-direction: column;
  gap: 0.7rem;

  li {
    font-size: 0.95rem;
    color: ${theme.colors.inkSoft};
    line-height: 1.5;
  }
`;

export const VolunteerCard = styled.div`
  p {
    margin: 0 0 1.4rem;
    font-size: 0.95rem;
    line-height: 1.6;
    color: ${theme.colors.inkSoft};
  }
`;

export const VolunteerLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.9rem;
`;

export const VolunteerLink = styled.a`
  ${brandButton}
  padding: 0.7rem 1.5rem;
  font-size: 0.95rem;

  svg {
    font-size: 1.2rem;
  }
`;
