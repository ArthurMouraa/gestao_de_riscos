import styled from "styled-components";
import { useNavigate, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FolderKanban,
  Cpu,
  ShieldAlert,
  BarChart2,
  Settings,
} from "lucide-react";
 
// ─────────────────────────────────────────────
// ROTAS DO MENU
// Para adicionar um item novo, basta incluir aqui.
// ─────────────────────────────────────────────
 
// const menuItems = [
//   { label: "Dashboard",     icon: <LayoutDashboard size={18} />, rota: "/" },
//   { label: "Projetos",      icon: <FolderKanban size={18} />,   rota: "/NovoProjeto" },
//   { label: "Tecnologias",   icon: <Cpu size={18} />,            rota: "/CadastrarTecnologia" },
//   { label: "Riscos",        icon: <ShieldAlert size={18} />,    rota: "/riscos" },
//   { label: "Relatórios",    icon: <BarChart2 size={18} />,      rota: "/relatorios" },
//   { label: "Configurações", icon: <Settings size={18} />,       rota: "/configuracoes" },
// ];

// const menuItems = [
//   {
//     label: "Dashboard",
//     icon: <LayoutDashboard size={18} />,
//     rota: "/",
//   },

//   {
//     label: "Projetos",
//     icon: <FolderKanban size={18} />,
//     rota: "/newProject",
//   },

//   {
//     label: "Tecnologias",
//     icon: <Cpu size={18} />,
//     rota: "/technologies",
//   },

//   {
//     label: "Riscos",
//     icon: <ShieldAlert size={18} />,
//     rota: "/riscos",
//   },

//   {
//     label: "Relatórios",
//     icon: <BarChart2 size={18} />,
//     rota: "/relatorios",
//   },

//   {
//     label: "Configurações",
//     icon: <Settings size={18} />,
//     rota: "/configuracoes",
//   },
// ];

// const menuItems = [
//   {
//     label: "Dashboard",
//     icon: <LayoutDashboard size={18} />,
//     rota: "/",
//   },

//   {
//     label: "Projetos",
//     icon: <FolderKanban size={18} />,
//     rota: "/NovoProjeto",
//   },

//   {
//     label: "Tecnologias",
//     icon: <Cpu size={18} />,
//     rota: "/cadastrar-tecnologia",
//   },

//   {
//     label: "Riscos",
//     icon: <ShieldAlert size={18} />,
//     rota: "/riscos",
//   },

//   {
//     label: "Relatórios",
//     icon: <BarChart2 size={18} />,
//     rota: "/relatorios",
//   },

//   {
//     label: "Configurações",
//     icon: <Settings size={18} />,
//     rota: "/configuracoes",
//   },
// ];
 
// ─────────────────────────────────────────────
// COMPONENTE
// ─────────────────────────────────────────────
 
import { ROTAS } from "../routes/routes"; // 1. importar

const menuItems = [
  { label: "Meus Projetos",     icon: <LayoutDashboard size={18} />, rota: ROTAS.dashboard },
  { label: "Novo Projeto",  icon: <FolderKanban size={18} />,   rota: ROTAS.novoProjeto },
  { label: "Nova Tecnologia",   icon: <Cpu size={18} />,            rota: ROTAS.cadastrarTecnologia },
  { label: "Novo Risco",        icon: <ShieldAlert size={18} />,    rota: ROTAS.CadastroRisco },
  { label: "Relatórios",    icon: <BarChart2 size={18} />,      rota: "/relatorios" },
  { label: "Configurações", icon: <Settings size={18} />,       rota: "/configuracoes" },
];

// const menuItems = [
//   {
//     label: "Dashboard",
//     icon: <LayoutDashboard size={18} />,
//     rota: "/",
//   },

//   {
//     label: "Projetos",
//     icon: <FolderKanban size={18} />,
//     rota: "/novo-projeto",
//   },

//   {
//     label: "Tecnologias",
//     icon: <Cpu size={18} />,
//     rota: "/cadastrar-tecnologia",
//   },
// ];

export default function Sidebarr() {
  const navigate = useNavigate();
  const location = useLocation(); // pega a rota atual para destacar o item ativo
 
  return (
    <SidebarWrapper>
      {/* Logo */}
      <LogoArea>
        <ShieldAlert size={20} color="#fff" />
        <LogoTexto>Gestão de Riscos</LogoTexto>
      </LogoArea>
 
      {/* Itens de navegação */}
      <Nav>
        {menuItems.map((item) => {
          const ativo =
            item.rota === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(item.rota);
 
          return (
            <NavItem
              key={item.label}
              $ativo={ativo}
              onClick={() => navigate(item.rota)}
            >
              {item.icon}
              <span>{item.label}</span>
            </NavItem>
          );
        })}
      </Nav>

 
      {/* Usuário */}
      <UsuarioArea>
        <Avatar>J</Avatar>
        <UsuarioInfo>
          <UsuarioNome>João da Silva</UsuarioNome>
          <UsuarioCargo>Administrador</UsuarioCargo>
        </UsuarioInfo>
      </UsuarioArea>
    </SidebarWrapper>
  );
}
 
// ─────────────────────────────────────────────
// STYLED COMPONENTS
// ─────────────────────────────────────────────
 
const SidebarWrapper = styled.aside`
  width: 220px;
  min-width: 220px;
  background-color: #1e293b;
  display: flex;
  flex-direction: column;
  height: 100vh;
`;
 
const LogoArea = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 20px 16px;
  border-bottom: 1px solid #334155;
`;
 
const LogoTexto = styled.span`
  font-size: 13px;
  font-weight: 700;
  color: #ffffff;
  line-height: 1.3;
`;
 
const Nav = styled.nav`
  display: flex;
  flex-direction: column;
  padding: 12px 0;
  flex: 1;
`;
 
const NavItem = styled.button<{ $ativo: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 20px;
  font-size: 14px;
  font-weight: ${({ $ativo }) => ($ativo ? "600" : "400")};
  color: ${({ $ativo }) => ($ativo ? "#ffffff" : "#94A3B8")};
  background-color: ${({ $ativo }) => ($ativo ? "#2563EB" : "transparent")};
  border: none;
  cursor: pointer;
  text-align: left;
  transition: background 0.2s, color 0.2s;
  border-radius: 6px;
  margin: 2px 8px;
 
  &:hover {
    background-color: ${({ $ativo }) => ($ativo ? "#2563EB" : "#334155")};
    color: #ffffff;
  }
`;
 
const UsuarioArea = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px;
  border-top: 1px solid #334155;
`;
 
const Avatar = styled.div`
  width: 34px;
  height: 34px;
  border-radius: 50%;
  background-color: #2563eb;
  color: white;
  font-weight: 700;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`;
 
const UsuarioInfo = styled.div`
  display: flex;
  flex-direction: column;
`;
 
const UsuarioNome = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
`;
 
const UsuarioCargo = styled.span`
  font-size: 11px;
  color: #94a3b8;
`;