import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import './styles.css';
import { AppRoute } from './route/AppRoute';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppRoute/>
    </BrowserRouter>
  );
};

export default App;
