import React, { ReactNode } from 'react';

import { Container, Content } from './styles';

interface IContent {
  content: ReactNode;
}

const ContentBody: React.FC<IContent> = ({ content }) => {
  return (
    <Container>
      <Content>{content}</Content>
    </Container>
  );
};

export default ContentBody;
