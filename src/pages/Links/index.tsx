import React, { useEffect } from 'react';
import Contacts from '../../components/Contacts';
import Layout from '../../components/Layout';
import { Content } from './styles';

const Links: React.FC = () => {
  useEffect(() => {
    document.title = 'Links — ONG Recanto dos Animais';
  }, []);

  return (
    <Layout
      eyebrow="Contatos"
      title="Fale com a gente"
      lead="Dúvidas, denúncias, adoção ou voluntariado: escolha o canal que preferir."
    >
      <Content>
        <Contacts />
      </Content>
    </Layout>
  );
};

export default Links;
