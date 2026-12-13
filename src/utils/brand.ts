import { css, keyframes } from 'styled-components';
import background from '../assets/background.png';
import theme from './theme';

/* Patinha (mesmo desenho do ícone FaPaw) como data URI, p/ marcas d'água e bullets */
const PAW_PATH =
  'M256 224c-79.41 0-192 122.76-192 200.25 0 34.9 26.81 55.75 71.74 55.75 48.84 0 81.09-25.08 120.26-25.08 39.51 0 71.85 25.08 120.26 25.08 44.93 0 71.74-20.85 71.74-55.75C448 346.76 335.41 224 256 224zm-147.28-12.61c-10.4-34.65-42.44-57.09-71.56-50.13-29.12 6.96-44.29 40.69-33.89 75.34 10.4 34.65 42.44 57.09 71.56 50.13 29.12-6.96 44.29-40.69 33.89-75.34zm84.72-20.78c30.94-8.14 46.42-49.94 34.58-93.36s-46.52-72.01-77.46-63.87-46.42 49.94-34.58 93.36c11.84 43.42 46.53 72.02 77.46 63.87zm281.39-29.34c-29.12-6.96-61.15 15.48-71.56 50.13-10.4 34.65 4.77 68.38 33.89 75.34 29.12 6.96 61.15-15.48 71.56-50.13 10.4-34.65-4.77-68.38-33.89-75.34zm-156.27 29.34c30.94 8.14 65.62-20.45 77.46-63.87 11.84-43.42-3.64-85.21-34.58-93.36s-65.62 20.45-77.46 63.87c-11.84 43.42 3.64 85.22 34.58 93.36z';

export const pawSvg = (color: string): string =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 512'><path fill='${color}' d='${PAW_PATH}'/></svg>`,
  )}")`;

/* Forma orgânica inspirada na mancha amarela da logo */
export const blobRadius = '58% 42% 55% 45% / 45% 55% 45% 55%';

const pawsWalk = keyframes`
  from { background-position: 0 0; }
  to   { background-position: 460px -460px; }
`;

/*
 * Textura original de patinhas, reaproveitada de três formas:
 *  - hero: patinhas ciano "caminhando" na diagonal sobre o azul-petróleo, entrando pela direita
 *  - canvas: tom kraft (sepia) só nas laterais, emoldurando o conteúdo
 *  - dark: marca d'água quase invisível em faixas escuras (contatos, rodapé)
 */
export const pawTextureHero = css`
  position: absolute;
  inset: 0;
  background-image: url(${background});
  background-size: 420px;
  opacity: 0.3;
  mix-blend-mode: screen;
  pointer-events: none;
  -webkit-mask-image: linear-gradient(110deg, transparent 25%, #000 80%);
  mask-image: linear-gradient(110deg, transparent 25%, #000 80%);

  @media (prefers-reduced-motion: no-preference) {
    animation: ${pawsWalk} 90s linear infinite;
  }
`;

export const pawTextureCanvas = css`
  position: absolute;
  inset: 0;
  background-image: url(${background});
  background-size: 460px;
  filter: sepia(1);
  mix-blend-mode: multiply;
  opacity: 0.3;
  pointer-events: none;
  /* surge suavemente abaixo da onda do hero */
  -webkit-mask-image: linear-gradient(180deg, transparent 0, #000 10rem);
  mask-image: linear-gradient(180deg, transparent 0, #000 10rem);

  @media (min-width: ${theme.breakpoints.desktop}) {
    opacity: 0.5;
    /* só nas laterais, emoldurando a coluna de conteúdo */
    -webkit-mask-image:
      linear-gradient(90deg, #000 0, transparent 24%, transparent 76%, #000 100%),
      linear-gradient(180deg, transparent 0, #000 10rem);
    -webkit-mask-composite: source-in;
    mask-image:
      linear-gradient(90deg, #000 0, transparent 24%, transparent 76%, #000 100%),
      linear-gradient(180deg, transparent 0, #000 10rem);
    mask-composite: intersect;
  }
`;

export const pawTextureDark = css`
  position: absolute;
  inset: 0;
  background-image: url(${background});
  background-size: 360px;
  opacity: 0.06;
  pointer-events: none;
`;

/* Título com fonte condensada marrom (como o lettering da logo) + grifo amarelo */
export const brandHeading = css`
  font-family: ${theme.fonts.heading};
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  line-height: 1.2;
  color: ${theme.colors.brown};

  > span {
    background: linear-gradient(
      transparent 58%,
      ${theme.colors.secondary} 58%,
      ${theme.colors.secondary} 92%,
      transparent 92%
    );
    padding: 0 0.2em;
    -webkit-box-decoration-break: clone;
    box-decoration-break: clone;
  }
`;

/* Cartão com borda marrom suave e patinha d'água no canto */
export const brandCard = css`
  position: relative;
  overflow: hidden;
  background: ${theme.colors.surface};
  border: 1px solid ${theme.colors.brownSoft};
  border-radius: 1.25rem;
  box-shadow: 0 14px 32px -22px rgba(106, 71, 40, 0.55);

  &::after {
    content: '';
    position: absolute;
    width: 6.5rem;
    height: 6.5rem;
    right: -1.4rem;
    bottom: -1.4rem;
    background: ${pawSvg('#6A4728')} no-repeat center / contain;
    opacity: 0.06;
    transform: rotate(-24deg);
    pointer-events: none;
  }
`;

/* Botão amarelo com "carimbo" marrom embaixo */
export const brandButton = css`
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
  background: ${theme.colors.secondary};
  color: ${theme.colors.ink};
  border: 2px solid ${theme.colors.brown};
  border-radius: 2rem;
  box-shadow: 0 4px 0 ${theme.colors.brown};
  font-weight: 700;
  text-decoration: none;
  cursor: pointer;
  transition: transform 0.15s, box-shadow 0.15s, background 0.2s;

  &:hover {
    background: ${theme.colors.secondaryDark};
    transform: translateY(-2px);
    box-shadow: 0 6px 0 ${theme.colors.brown};
  }

  &:active {
    transform: translateY(2px);
    box-shadow: 0 2px 0 ${theme.colors.brown};
  }

  &:focus-visible {
    outline: 3px solid ${theme.colors.primaryText};
    outline-offset: 4px;
  }

  @media (prefers-reduced-motion: reduce) {
    transition: none;
  }
`;

/* Lista com patinhas marrons no lugar de marcadores */
export const pawList = css`
  list-style: none;
  padding: 0;
  margin: 0;

  li {
    position: relative;
    padding-left: 1.8rem;

    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 0.2em;
      width: 1.05rem;
      height: 1.05rem;
      background: ${pawSvg('#6A4728')} no-repeat center / contain;
      transform: rotate(-15deg);
    }
  }
`;
