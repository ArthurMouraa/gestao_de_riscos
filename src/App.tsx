
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { createGlobalStyle } from 'styled-components';
import { ROTAS } from "./routes/routes"; // 1. importar
import NovoProjeto from './pages/newProject';
import Dashboard from './pages/dashboard';
import CadastrarTecnologia from './pages/newTechnology';
import CadastroRisco from './pages/newRisc';


const GlobalStyle = createGlobalStyle`
  *, *::before, *::after {
    box-sizing: border-box;
  }

  html, body {
    height: 100%;
    margin: 0;
    padding: 0;
  }

  /* Sobrescreve o #root do index.css para o dashboard ocupar tela cheia */
  #root {
    width: 100%;
    max-width: 100%;
    margin: 0;
    text-align: left;
    border-inline: none;
    min-height: 100%;
    display: block;
  }
`;

function App() {

const router = createBrowserRouter([
  { path: ROTAS.dashboard,           element: <Dashboard /> },
  { path: ROTAS.novoProjeto,         element: <NovoProjeto /> },
  { path: ROTAS.cadastrarTecnologia, element: <CadastrarTecnologia /> },
  { path: ROTAS.CadastroRisco,       element: <CadastroRisco/> }
]);
  return (
    <>
      <GlobalStyle />
      <RouterProvider router={router} />
    </>


  )
}

export default App
