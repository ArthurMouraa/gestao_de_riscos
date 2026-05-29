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
  X,
  ChevronDown,
  Link,
} from "lucide-react";
import Sidebarr from "../components/sideBar";

// ─────────────────────────────────────────────
// TIPOS
// ─────────────────────────────────────────────

// Tecnologias que o usuário pode selecionar
type Tecnologia = "Spring Boot" | "React" | "PostgreSQL" | "Vue.js" | "React Native" | "AWS" | "Node.js" | "Docker";

// ─────────────────────────────────────────────
// DADOS FIXOS
// ─────────────────────────────────────────────

const tecnologiasDisponiveis: Tecnologia[] = [
  "Spring Boot",
  "React",
  "PostgreSQL",
  "Vue.js",
  "React Native",
  "AWS",
  "Node.js",
  "Docker",
];

const statusOptions = [
  "Em desenvolvimento",
  "Em produção",
  "Em homologação",
  "Pausado",
  "Cancelado",
];

const menuItems = [
  { label: "Dashboard", icon: <LayoutDashboard size={18} />, ativo: false },
  { label: "Projetos", icon: <FolderKanban size={18} />, ativo: true },
  { label: "Tecnologias", icon: <Cpu size={18} />, ativo: false },
  { label: "Riscos", icon: <ShieldAlert size={18} />, ativo: false },
  { label: "Relatórios", icon: <BarChart2 size={18} />, ativo: false },
  { label: "Configurações", icon: <Settings size={18} />, ativo: false },
];

// ─────────────────────────────────────────────
// COMPONENTE PRINCIPAL
// ─────────────────────────────────────────────
export default function NovoProjeto() {
  // Estado do formulário
  const [nomeProjeto, setNomeProjeto] = useState("");
  const [descricao, setDescricao] = useState("");
  const [status, setStatus] = useState("Em desenvolvimento");
  const [dataInicio, setDataInicio] = useState("2025-05-20");
  const [dataTermino, setDataTermino] = useState("");

  // Tecnologias selecionadas (começa com 3 como no layout)
  const [tecnologiasSelecionadas, setTecnologiasSelecionadas] = useState<Tecnologia[]>([
    "Spring Boot",
    "React",
    "PostgreSQL",
  ]);

  // Controla se o dropdown de tecnologias está aberto
  const [dropdownAberto, setDropdownAberto] = useState(false);

  // Adiciona uma tecnologia se ainda não estiver selecionada
  function adicionarTecnologia(tec: Tecnologia) {
    if (!tecnologiasSelecionadas.includes(tec)) {
      setTecnologiasSelecionadas([...tecnologiasSelecionadas, tec]);
    }
    setDropdownAberto(false);
  }

  // Remove uma tecnologia da lista
  function removerTecnologia(tec: Tecnologia) {
    setTecnologiasSelecionadas(tecnologiasSelecionadas.filter((t) => t !== tec));
  }

  function handleSalvar() {
    // Aqui você conectaria com sua API
    console.log({ nomeProjeto, descricao, status, dataInicio, dataTermino, tecnologiasSelecionadas });
    alert("Projeto salvo! (ver console)");
  }

  return (
    <PageWrapper>
      <Sidebarr/>
      {/* ── CONTEÚDO PRINCIPAL ── */}
      <Main>
        {/* Cabeçalho com notificações */}
        <Header>
          <div /> {/* espaço vazio à esquerda */}
          <HeaderAcoes>
            <BotaoIcone>
              <Bell size={18} />
            </BotaoIcone>
            <AvatarHeader>J</AvatarHeader>
          </HeaderAcoes>
        </Header>

        <Conteudo>
          {/* Breadcrumb: Projetos > Novo Projeto */}
          <Breadcrumb>
            <BreadcrumbLink>Projetos</BreadcrumbLink>
            <BreadcrumbSeparator>&gt;</BreadcrumbSeparator>
            <Link><BreadcrumbAtual>Novo Projeto</BreadcrumbAtual></Link>
          </Breadcrumb>

          {/* Título e subtítulo */}
          <TituloArea>
            <Titulo>Novo Projeto</Titulo>
            <Subtitulo>Preencha as informações para criar um novo projeto.</Subtitulo>
          </TituloArea>

          {/* ── FORMULÁRIO ── */}
          <Formulario>
            {/* Linha 1: Nome + Descrição */}
            <LinhaFormulario>
              <CampoWrapper>
                <Label>
                  Nome do Projeto <Obrigatorio>*</Obrigatorio>
                </Label>
                <Input
                  type="text"
                  placeholder="Ex: Sistema de Vendas"
                  value={nomeProjeto}
                  onChange={(e) => setNomeProjeto(e.target.value)}
                />
              </CampoWrapper>

              <CampoWrapper>
                <Label>Descrição</Label>
                <Textarea
                  placeholder="Descreva o objetivo e o escopo do projeto..."
                  value={descricao}
                  onChange={(e) => setDescricao(e.target.value)}
                  rows={3}
                />
              </CampoWrapper>
            </LinhaFormulario>

            {/* Linha 2: Tecnologias + Status */}
            <LinhaFormulario>
              {/* Campo de tecnologias com dropdown e badges */}
              <CampoWrapper>
                <Label>Tecnologias</Label>

                {/* Área clicável que abre o dropdown */}
                <DropdownWrapper>
                  <DropdownTrigger onClick={() => setDropdownAberto(!dropdownAberto)}>
                    <span>Selecione uma ou mais tecnologias</span>
                    <ChevronDown size={16} color="#9CA3AF" />
                  </DropdownTrigger>

                  {/* Lista de opções */}
                  {dropdownAberto && (
                    <DropdownLista>
                      {tecnologiasDisponiveis.map((tec) => (
                        <DropdownItem
                          key={tec}
                          onClick={() => adicionarTecnologia(tec)}
                          $selecionado={tecnologiasSelecionadas.includes(tec)}
                        >
                          {tec}
                          {tecnologiasSelecionadas.includes(tec) && " ✓"}
                        </DropdownItem>
                      ))}
                    </DropdownLista>
                  )}
                </DropdownWrapper>

                {/* Badges das tecnologias selecionadas */}
                {tecnologiasSelecionadas.length > 0 && (
                  <BadgesArea>
                    {tecnologiasSelecionadas.map((tec) => (
                      <Badge key={tec}>
                        {tec}
                        <BotaoRemoverBadge onClick={() => removerTecnologia(tec)}>
                          <X size={12} />
                        </BotaoRemoverBadge>
                      </Badge>
                    ))}
                  </BadgesArea>
                )}
              </CampoWrapper>

              <CampoWrapper>
                <Label>Status</Label>
                <Select value={status} onChange={(e) => setStatus(e.target.value)}>
                  {statusOptions.map((op) => (
                    <option key={op} value={op}>
                      {op}
                    </option>
                  ))}
                </Select>
              </CampoWrapper>
            </LinhaFormulario>

            {/* Linha 3: Data de Início + Data de Término */}
            <LinhaFormulario>
              <CampoWrapper>
                <Label>Data de Início</Label>
                <Input
                  type="date"
                  value={dataInicio}
                  onChange={(e) => setDataInicio(e.target.value)}
                />
              </CampoWrapper>

              <CampoWrapper>
                <Label>Data Prevista de Término</Label>
                <Input
                  type="date"
                  value={dataTermino}
                  onChange={(e) => setDataTermino(e.target.value)}
                />
              </CampoWrapper>
            </LinhaFormulario>

            {/* Botões de ação */}
            <RodapeFormulario>
              <BotaoCancelar>Cancelar</BotaoCancelar>
              <BotaoSalvar onClick={handleSalvar}>Salvar Projeto</BotaoSalvar>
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

/* ── SIDEBAR (igual ao Dashboard) ── */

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

/* ── CONTEÚDO PRINCIPAL ── */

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

/* ── ÁREA DE CONTEÚDO ── */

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

  &:hover {
    color: #2563eb;
  }
`;

const BreadcrumbSeparator = styled.span`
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

/* Linha com dois campos lado a lado */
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
  transition: border-color 0.2s;

  &::placeholder {
    color: #9ca3af;
  }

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
  transition: border-color 0.2s;

  &::placeholder {
    color: #9ca3af;
  }

  &:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`;

const Select = styled.select`
  height: 40px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 0 12px;
  font-size: 14px;
  color: #111827;
  background-color: #fff;
  outline: none;
  cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239CA3AF' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 12px center;
  padding-right: 36px;
  transition: border-color 0.2s;

  &:focus {
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`;

/* ── DROPDOWN DE TECNOLOGIAS ── */

const DropdownWrapper = styled.div`
  position: relative;
`;

const DropdownTrigger = styled.div`
  height: 40px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  padding: 0 12px;
  font-size: 14px;
  color: #9ca3af;
  background-color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: space-between;
  user-select: none;

  &:hover {
    border-color: #9ca3af;
  }
`;

const DropdownLista = styled.ul`
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  background-color: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  list-style: none;
  margin: 0;
  padding: 4px 0;
  z-index: 100;
  max-height: 200px;
  overflow-y: auto;
`;

const DropdownItem = styled.li<{ $selecionado: boolean }>`
  padding: 9px 14px;
  font-size: 14px;
  cursor: pointer;
  color: ${({ $selecionado }) => ($selecionado ? "#2563EB" : "#374151")};
  font-weight: ${({ $selecionado }) => ($selecionado ? "600" : "400")};
  background-color: ${({ $selecionado }) => ($selecionado ? "#EFF6FF" : "transparent")};

  &:hover {
    background-color: #f3f4f6;
  }
`;

/* Área das badges de tecnologia selecionadas */
const BadgesArea = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 4px;
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background-color: #eff6ff;
  color: #2563eb;
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 20px;
`;

const BotaoRemoverBadge = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: #2563eb;
  display: flex;
  align-items: center;
  padding: 0;

  &:hover {
    color: #1d4ed8;
  }
`;

/* ── RODAPÉ DO FORMULÁRIO ── */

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

  &:hover {
    background-color: #f9fafb;
  }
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

  &:hover {
    background-color: #1d4ed8;
  }
`;