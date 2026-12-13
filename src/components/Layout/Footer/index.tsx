import React from 'react';
import { FaHeart } from 'react-icons/fa';

import { Container, Content, Tagline, CopyRight } from './styles';

const Footer: React.FC = () => {
  return (
    <Container>
      <Content>
        <Tagline>
          Feito com <FaHeart role="img" aria-label="amor" /> por voluntários
        </Tagline>
        <CopyRight>
          &copy; {new Date().getFullYear()} ONG Recanto dos Animais. Todos os
          direitos reservados.
        </CopyRight>
      </Content>
    </Container>
  );
};

export default Footer;
