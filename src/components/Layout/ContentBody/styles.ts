import styled from 'styled-components';
import theme from '../../../utils/theme';
import { pawTextureCanvas } from '../../../utils/brand';

/* Fundo "papel kraft": creme da página com as patinhas tingidas emoldurando o conteúdo */
export const Container = styled.main`
  position: relative;
  display: flex;
  justify-content: center;
  width: 100%;
  background: ${theme.colors.cream};
  font-family: ${theme.fonts.body};
  color: ${theme.colors.ink};

  &::before {
    content: '';
    ${pawTextureCanvas}
  }
`;

export const Content = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  width: 100%;
  max-width: 1080px;
  justify-content: center;
`;
