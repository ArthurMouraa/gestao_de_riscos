import { useState } from "react";
import styled from "styled-components";
import {
  LayoutDashboard,
  FolderKanban,
  Cpu,
  ShieldAlert,
  BarChart2,
  Settings,
  Bell,
} from "lucide-react";
import Sidebarr from "../components/sideBar";

// ─────────────────────────────────────────────
// DADOS FIXOS
// ─────────────────────────────────────────────

const categorias = [
  "Framework",
  "Linguagem de Programação",
  "Banco de Dados",
  "Cloud / Infraestrutura",
  "Ferramenta DevOps",
  "Biblioteca",
  "Plataforma Mobile",
  "Segurança",
];

const menuItems = [
  { label: "Dashboard",    icon: <LayoutDashboard size={18} />, ativo: false },
  { label: "Projetos",     icon: <FolderKanban size={18} />,   ativo: false },
  { label: "Tecnologias",  icon: <Cpu size={18} />,            ativo: true  },
  { label: "Riscos",       icon: <ShieldAlert size={18} />,    ativo: false },
  { label: "Relatórios",   icon: <BarChart2 size={18} />,      ativo: false },
  { label: "Configurações",icon: <Settings size={18} />,       ativo: false },
];

// ─────────────────────────────────────────────
// COMPONENTE PRINCIPAL
// ─────────────────────────────────────────────

export default function CadastrarTecnologia() {
  const [nome, setNome]             = useState("");
  const [categoria, setCategoria]   = useState("");
  const [versao, setVersao]         = useState("");
  const [fornecedor, setFornecedor] = useState("");
  const [descricao, setDescricao]   = useState("");

  function handleSalvar() {
    console.log({ nome, categoria, versao, fornecedor, descricao });
    alert("Tecnologia salva! (ver console)");
  }

  return (
    <PageWrapper>
      {/* ── SIDEBAR ── */}
      {/* <Sidebar>
        <LogoArea>
          <ShieldAlert size={20} color="#fff" />
          <LogoTexto>Gestão de Riscos</LogoTexto>
        </LogoArea>

        <Nav>
          {menuItems.map((item) => (
            <NavItem key={item.label} $ativo={item.ativo}>
              {item.icon}
              <span>{item.label}</span>
            </NavItem>
          ))}
        </Nav>

        <UsuarioArea>
          <Avatar>J</Avatar>
          <UsuarioInfo>
            <UsuarioNome>João da Silva</UsuarioNome>
            <UsuarioCargo>Administrador</UsuarioCargo>
          </UsuarioInfo>
        </UsuarioArea>
      </Sidebar> */}
      <Sidebarr/>

      {/* ── CONTEÚDO PRINCIPAL ── */}
      <Main>
        <Header>
          <div />
          <HeaderAcoes>
            <BotaoIcone><Bell size={18} /></BotaoIcone>
            <AvatarHeader>J</AvatarHeader>
          </HeaderAcoes>
        </Header>

        <Conteudo>
          {/* Breadcrumb */}
          <Breadcrumb>
            <BreadcrumbLink>Tecnologias</BreadcrumbLink>
            <BreadcrumbSeparador>&gt;</BreadcrumbSeparador>
            <BreadcrumbAtual>Nova Tecnologia</BreadcrumbAtual>
          </Breadcrumb>

          {/* Título */}
          <TituloArea>
            <Titulo>Cadastrar Tecnologia</Titulo>
            <Subtitulo>Informe os dados da nova tecnologia.</Subtitulo>
          </TituloArea>

          {/* ── FORMULÁRIO ── */}
          <Formulario>

            {/* Linha 1: Nome + Categoria */}
            <LinhaFormulario>
              <CampoWrapper>
                <Label>Nome da Tecnologia <Obrigatorio>*</Obrigatorio></Label>
                <Input
                  type="text"
                  placeholder="Ex.: Spring Boot"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                />
              </CampoWrapper>

              <CampoWrapper>
                <Label>Categoria <Obrigatorio>*</Obrigatorio></Label>
                <Select
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                >
                  <option value="" disabled>Selecione a categoria</option>
                  {categorias.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </Select>
              </CampoWrapper>
            </LinhaFormulario>

            {/* Linha 2: Versão + Fornecedor */}
            <LinhaFormulario>
              <CampoWrapper>
                <Label>Versão</Label>
                <Input
                  type="text"
                  placeholder="Ex.: 3.2.5"
                  value={versao}
                  onChange={(e) => setVersao(e.target.value)}
                />
              </CampoWrapper>

              <CampoWrapper>
                <Label>Fornecedor / Desenvolvedor</Label>
                <Input
                  type="text"
                  placeholder="Ex.: Spring"
                  value={fornecedor}
                  onChange={(e) => setFornecedor(e.target.value)}
                />
              </CampoWrapper>
            </LinhaFormulario>

            {/* Linha 3: Descrição (largura total) */}
            <CampoWrapper>
              <Label>Descrição</Label>
              <Textarea
                placeholder="Descreva a tecnologia, suas principais características e finalidade..."
                value={descricao}
                onChange={(e) => setDescricao(e.target.value)}
                rows={5}
              />
            </CampoWrapper>

            {/* Botões */}
            <RodapeFormulario>
              <BotaoCancelar>Cancelar</BotaoCancelar>
              <BotaoSalvar onClick={handleSalvar}>Salvar Tecnologia</BotaoSalvar>
            </RodapeFormulario>

          </Formulario>
        </Conteudo>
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

/* ── SIDEBAR ── */

const Sidebar = styled.aside`
  width: 220px;
  min-width: 220px;
  background-color: #1e293b;
  display: flex;
  flex-direction: column;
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

/* ── CONTEÚDO ── */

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

const AvatarHeader = styled(Avatar)`
  width: 32px;
  height: 32px;
  font-size: 13px;
`;

const Conteudo = styled.div`
  padding: 28px;
  overflow-y: auto;
  flex: 1;
`;

const Breadcrumb = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 12px;
`;

const BreadcrumbLink = styled.span`
  font-size: 13px;
  color: #6b7280;
  cursor: pointer;
  &:hover { color: #2563eb; }
`;

const BreadcrumbSeparador = styled.span`
  font-size: 13px;
  color: #9ca3af;
`;

const BreadcrumbAtual = styled.span`
  font-size: 13px;
  color: #374151;
  font-weight: 500;
`;

const TituloArea = styled.div`
  margin-bottom: 24px;
`;

const Titulo = styled.h1`
  font-size: 22px;
  font-weight: 700;
  color: #111827;
  margin: 0 0 4px 0;
`;

const Subtitulo = styled.p`
  font-size: 13px;
  color: #6b7280;
  margin: 0;
`;

/* ── FORMULÁRIO ── */

const Formulario = styled.div`
  background-color: #ffffff;
  border-radius: 12px;
  border: 1px solid #e5e7eb;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const LinhaFormulario = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const CampoWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Label = styled.label`
  font-size: 13px;
  font-weight: 600;
  color: #374151;
`;

const Obrigatorio = styled.span`
  color: #ef4444;
`;

const Input = styled.input`
  height: 40px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 0 12px;
  font-size: 14px;
  color: #111827;
  background-color: #fff;
  outline: none;
  transition: border-color 0.2s, box-shadow 0.2s;

  &::placeholder { color: #9ca3af; }

  &:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`;

const Select = styled.select`
  height: 40px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 0 36px 0 12px;
  font-size: 14px;
  color: #111827;
  background-color: #fff;
  outline: none;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  transition: border-color 0.2s, box-shadow 0.2s;

  /* placeholder option */
  &:invalid, option[value=""] { color: #9ca3af; }

  &:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`;

const Textarea = styled.textarea`
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 14px;
  color: #111827;
  background-color: #fff;
  outline: none;
  resize: vertical;
  font-family: inherit;
  transition: border-color 0.2s, box-shadow 0.2s;

  &::placeholder { color: #9ca3af; }

  &:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`;

const RodapeFormulario = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 8px;
  border-top: 1px solid #f3f4f6;
`;

const BotaoCancelar = styled.button`
  padding: 9px 20px;
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  background-color: #fff;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover { background-color: #f9fafb; }
`;

const BotaoSalvar = styled.button`
  padding: 9px 20px;
  font-size: 14px;
  font-weight: 600;
  color: #fff;
  background-color: #2563eb;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover { background-color: #1d4ed8; }
`;