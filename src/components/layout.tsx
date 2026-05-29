import { type ReactNode } from "react";
import styled from "styled-components";
import { Bell } from "lucide-react";
import Sidebar from "./sideBar"
 
// ─────────────────────────────────────────────
// TIPOS
// ─────────────────────────────────────────────
 
interface LayoutProps {
  children: ReactNode; // conteúdo da página que vai dentro do layout
}
 
// ─────────────────────────────────────────────
// COMPONENTE
// ─────────────────────────────────────────────
 
export default function Layout({ children }: LayoutProps) {
  return (
    <PageWrapper>
      <Sidebar />
 
      <Main>
        {/* Header fixo no topo */}
        <Header>
          <BuscaWrapper>
            <BuscaIcone>🔍</BuscaIcone>
            <BuscaInput placeholder="Buscar projetos..." />
          </BuscaWrapper>
 
          <HeaderAcoes>
            <BotaoIcone>
              <Bell size={18} />
            </BotaoIcone>
            <Avatar>J</Avatar>
          </HeaderAcoes>
        </Header>
 
        {/* Conteúdo da página */}
        <Conteudo>{children}</Conteudo>
      </Main>
    </PageWrapper>
  );
}
 
// ─────────────────────────────────────────────
// STYLED COMPONENTS
// ─────────────────────────────────────────────
 
const PageWrapper = styled.div`
  display: flex;
  height: 100vh;
  background-color: #f3f4f6;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
`;
 
const Main = styled.main`
  flex: 1;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;
 
const Header = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 14px 28px;
  background-color: #ffffff;
  border-bottom: 1px solid #e5e7eb;
  flex-shrink: 0; /* impede que o header encolha */
`;
 
const BuscaWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  background-color: #f9fafb;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 8px 14px;
  width: 280px;
`;
 
const BuscaIcone = styled.span`
  font-size: 14px;
  color: #9ca3af;
`;
 
const BuscaInput = styled.input`
  border: none;
  background: transparent;
  outline: none;
  font-size: 14px;
  color: #374151;
  width: 100%;
 
  &::placeholder {
    color: #9ca3af;
  }
`;
 
const HeaderAcoes = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`;
 
const BotaoIcone = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: #6b7280;
  display: flex;
  align-items: center;
  padding: 6px;
  border-radius: 6px;
 
  &:hover {
    background-color: #f3f4f6;
  }
`;
 
const Avatar = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background-color: #2563eb;
  color: white;
  font-weight: 700;
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;
 
// Área de scroll — cada página coloca seu conteúdo aqui
const Conteudo = styled.div`
  flex: 1;
  overflow-y: auto;
  padding: 28px;
`;