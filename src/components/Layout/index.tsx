import React from 'react';

import Header from './Header';
import ContentBody from './ContentBody';
import Footer from './Footer';

interface ILayout {
  eyebrow: string;
  title: string;
  lead?: React.ReactNode;
}

const Layout: React.FC<React.PropsWithChildren<ILayout>> = ({
  eyebrow,
  title,
  lead,
  children,
}) => {
  return (
    <>
      <Header eyebrow={eyebrow} title={title} lead={lead} />
      <ContentBody content={children} />
      <Footer />
    </>
  );
};

export default Layout;
