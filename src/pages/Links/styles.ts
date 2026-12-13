import styled from 'styled-components';
import theme from '../../utils/theme';

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  flex: 1;
  width: 100%;
  align-items: center;
  margin: 1rem 0 4rem;
  padding: 0 1.5rem;

  @media (min-width: ${theme.breakpoints.tablet}) {
    padding: 0 2rem;
  }
`;
