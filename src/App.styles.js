import styled from 'styled-components';

export const AppContainer = styled.div`
  max-width: 960px;
  margin: 40px auto;
  padding: 0 20px;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial;
`;

export const Header = styled.h1`
  text-align: center;
  margin-bottom: 24px;
`;

export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 16px;
`;

export const Card = styled.div`
  border: 1px solid #e1e1e1;
  padding: 12px;
  border-radius: 6px;
  background: #fff;
`;