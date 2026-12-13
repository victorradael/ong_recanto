import React from 'react';
import {
  FaInstagram,
  FaFacebookSquare,
  FaTwitter,
  FaMailBulk,
} from 'react-icons/fa';

import { Content, ContactCard } from './styles';

const Contacts: React.FC = () => {
  return (
    <Content>
      <ContactCard
        href="mailto:ongrecantodosanimais@gmail.com"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaMailBulk aria-hidden="true" />
        <p>
          E-mail
          <span>ongrecantodosanimais@gmail.com</span>
        </p>
      </ContactCard>

      <ContactCard
        href="https://www.instagram.com/ong.recanto/?hl=pt-br"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaInstagram aria-hidden="true" />
        <p>
          Instagram
          <span>@ong.recanto</span>
        </p>
      </ContactCard>

      <ContactCard
        href="https://www.facebook.com/recantodosanimaisourobranco"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaFacebookSquare aria-hidden="true" />
        <p>
          Facebook
          <span>Recanto dos Animais</span>
        </p>
      </ContactCard>

      <ContactCard
        href="https://twitter.com/ongrecanto"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaTwitter aria-hidden="true" />
        <p>
          Twitter
          <span>@ongrecanto</span>
        </p>
      </ContactCard>
    </Content>
  );
};

export default Contacts;
