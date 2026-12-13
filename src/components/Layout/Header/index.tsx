import React from 'react';
import { FaPaw } from 'react-icons/fa';
import LogoImage from '../../../assets/logo.svg';

import {
  Container,
  Texture,
  Inner,
  Text,
  Eyebrow,
  Title,
  Lead,
  LogoBadge,
  Logo,
  Wave,
} from './styles';

interface IHeader {
  eyebrow: string;
  title: string;
  lead?: React.ReactNode;
}

const Header: React.FC<IHeader> = ({ eyebrow, title, lead }) => {
  return (
    <Container>
      <Texture aria-hidden="true" />
      <Inner>
        <Text>
          <Eyebrow>
            <FaPaw aria-hidden="true" />
            {eyebrow}
          </Eyebrow>
          <Title>{title}</Title>
          {lead && <Lead>{lead}</Lead>}
        </Text>
        <LogoBadge aria-hidden="true">
          <Logo src={LogoImage} alt="" />
        </LogoBadge>
      </Inner>
      <Wave viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 48 C 240 88 480 8 720 40 S 1200 84 1440 32 L 1440 80 L 0 80 Z" />
      </Wave>
    </Container>
  );
};

export default Header;
