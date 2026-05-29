import styled from "styled-components";
import {
  Search,
  Bell,
  Plus,
  Building2,
  ShoppingCart,
  Truck,
  Cloud,
  LineChart,
  Server,
} from "lucide-react";
import Sidebarr from "../components/sideBar";

// ─────────────────────────────────────────────
// TIPOS
// ─────────────────────────────────────────────

type Criticidade = "Alta" | "Média" | "Baixa";

interface Projeto {
  id: number;
  nome: string;
  descricao: string;
  icone: React.ReactNode;
  tecnologia: string;
  riscos: number;
  criticidade: Criticidade;
  ultimaAtualizacao: string;
}

// ─────────────────────────────────────────────
// DADOS MOCKADOS
// ─────────────────────────────────────────────

const projetos: Projeto[] = [
  {
    id: 1,
    nome: "Sistema Bancário",
    descricao: "Plataforma interna para operações bancárias.",
    icone: <Building2 size={28} />,
    tecnologia: "Spring Boot",
    riscos: 5,
    criticidade: "Alta",
    ultimaAtualizacao: "20/05/2026",
  },
  {
    id: 2,
    nome: "App Delivery",
    descricao: "Aplicativo de delivery para restaurantes.",
    icone: <Truck size={28} />,
    tecnologia: "React Native",
    riscos: 3,
    criticidade: "Média",
    ultimaAtualizacao: "18/05/2026",
  },
  {
    id: 3,
    nome: "E-commerce",
    descricao: "Loja virtual de produtos eletrônicos.",
    icone: <ShoppingCart size={28} />,
    tecnologia: "React",
    riscos: 3,
    criticidade: "Média",
    ultimaAtualizacao: "16/05/2026",
  },
  {
    id: 4,
    nome: "Plataforma SaaS",
    descricao: "Sistema de gestão para empresas.",
    icone: <Cloud size={28} />,
    tecnologia: "Spring Boot",
    riscos: 1,
    criticidade: "Baixa",
    ultimaAtualizacao: "10/05/2026",
  },
  {
    id: 5,
    nome: "Dashboard Analytics",
    descricao: "Dashboard de indicadores e métricas.",
    icone: <LineChart size={28} />,
    tecnologia: "Vue.js",
    riscos: 4,
    criticidade: "Alta",
    ultimaAtualizacao: "12/05/2026",
  },
  {
    id: 6,
    nome: "Infraestrutura Cloud",
    descricao: "Gerenciamento de infraestrutura na AWS.",
    icone: <Server size={28} />,
    tecnologia: "AWS",
    riscos: 2,
    criticidade: "Média",
    ultimaAtualizacao: "11/05/2026",
  },
];

// ─────────────────────────────────────────────
// CORES POR CRITICIDADE
// ─────────────────────────────────────────────

// Mapeamos cada nível de criticidade para uma cor de fundo e texto
const corCriticidade: Record<Criticidade, { bg: string; text: string }> = {
  Alta: { bg: "#FDECEA", text: "#D32F2F" },
  Média: { bg: "#FFF8E1", text: "#F57C00" },
  Baixa: { bg: "#E8F5E9", text: "#2E7D32" },
};

// Cor do ícone de acordo com o projeto (posição no array)
const coresIcone = ["#1565C0", "#2E7D32", "#F57C00", "#6A1B9A", "#C62828", "#00695C"];

// ─────────────────────────────────────────────
// COMPONENTE PRINCIPAL
// ─────────────────────────────────────────────

export default function Dashboard() {
  return (
    <PageWrapper>
      {/* ── SIDEBAR ── */}
      <Sidebarr/>
      {/* ── CONTEÚDO PRINCIPAL ── */}
      <Main>
        {/* Cabeçalho com busca e notificações */}
        <Header>
          <BuscaWrapper>
            <Search size={16} color="#9CA3AF" />
            <BuscaInput placeholder="Buscar projetos..." />
          </BuscaWrapper>

          <HeaderAcoes>
            <BotaoIcone>
              <Bell size={18} />
            </BotaoIcone>
            <AvatarHeader>J</AvatarHeader>
          </HeaderAcoes>
        </Header>

        {/* Título + botão de novo projeto */}
        <TituloArea>
          <TituloPagina>Meus Projetos</TituloPagina>
          <BotaoNovoProjeto>
            <Plus size={16} />
            Novo Projeto
          </BotaoNovoProjeto>
        </TituloArea>

        {/* Grid de cards */}
        <Grid>
          {projetos.map((projeto, index) => (
            <Card key={projeto.id}>
              {/* Cabeçalho do card: ícone + nome + descrição */}
              <CardTopo>
                <IconeWrapper style={{ color: coresIcone[index % coresIcone.length] }}>
                  {projeto.icone}
                </IconeWrapper>
                <CardTexto>
                  <CardNome>{projeto.nome}</CardNome>
                  <CardDescricao>{projeto.descricao}</CardDescricao>
                </CardTexto>
              </CardTopo>

              {/* Linha de tecnologia */}
              <CardInfo>
                <InfoLabel>Tecnologia</InfoLabel>
                <TecnologiaBadge>{projeto.tecnologia}</TecnologiaBadge>
              </CardInfo>

              {/* Linha de riscos */}
              <CardInfo>
                <InfoLabel>Riscos</InfoLabel>
                <InfoValor>{projeto.riscos}</InfoValor>
              </CardInfo>

              {/* Linha de criticidade */}
              <CardInfo>
                <InfoLabel>Criticidade</InfoLabel>
                <CriticidadeBadge
                  style={{
                    backgroundColor: corCriticidade[projeto.criticidade].bg,
                    color: corCriticidade[projeto.criticidade].text,
                  }}
                >
                  {projeto.criticidade}
                </CriticidadeBadge>
              </CardInfo>

              {/* Data de atualização */}
              <CardRodape>Última atualização: {projeto.ultimaAtualizacao}</CardRodape>
            </Card>
          ))}
        </Grid>
      </Main>
    </PageWrapper>
  );
}

// ─────────────────────────────────────────────
// STYLED COMPONENTS
// ─────────────────────────────────────────────

/* Layout geral: sidebar fixa + conteúdo ocupando o restante */
const PageWrapper = styled.div`
  border: 2px solid red;
  display: flex;
  height: 100vh;
  width: 100vg;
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
  padding: 0;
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

// $ativo usa o prefixo $ para evitar que o atributo chegue ao DOM (padrão styled-components v6)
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

const AvatarHeader = styled(Avatar)`
  width: 32px;
  height: 32px;
  font-size: 13px;
`;

/* ── ÁREA DE TÍTULO ── */

const TituloArea = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 24px 28px 16px;
`;

const TituloPagina = styled.h1`
  font-size: 22px;
  font-weight: 700;
  color: #111827;
  margin: 0;
`;

const BotaoNovoProjeto = styled.button`
  display: flex;
  align-items: center;
  gap: 6px;
  background-color: #2563eb;
  color: white;
  font-size: 14px;
  font-weight: 600;
  padding: 9px 18px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;

  &:hover {
    background-color: #1d4ed8;
  }
`;

/* ── GRID DE CARDS ── */

const Grid = styled.div`
  display: grid;
  /* 3 colunas que se ajustam ao espaço disponível */
  grid-template-columns: repeat(3, 1fr);
  gap: 18px;
  padding: 0 28px 28px;
  overflow-y: auto;

  /* Em telas menores, reduz para 2 ou 1 coluna */
  @media (max-width: 1100px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 700px) {
    grid-template-columns: 1fr;
  }
`;

const Card = styled.div`
  background-color: #ffffff;
  border-radius: 12px;
  padding: 18px;
  border: 1px solid #e5e7eb;
  display: flex;
  flex-direction: column;
  gap: 10px;
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  }
`;

const CardTopo = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 12px;
`;

const IconeWrapper = styled.div`
  flex-shrink: 0;
  margin-top: 2px;
`;

const CardTexto = styled.div`
  display: flex;
  flex-direction: column;
`;

const CardNome = styled.h2`
  font-size: 15px;
  font-weight: 700;
  color: #111827;
  margin: 0 0 3px 0;
`;

const CardDescricao = styled.p`
  font-size: 12px;
  color: #6b7280;
  margin: 0;
  line-height: 1.4;
`;

/* Linha de informação dentro do card */
const CardInfo = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const InfoLabel = styled.span`
  font-size: 13px;
  color: #6b7280;
`;

const InfoValor = styled.span`
  font-size: 13px;
  font-weight: 600;
  color: #111827;
`;

/* Badge de tecnologia (ex: "Spring Boot") */
const TecnologiaBadge = styled.span`
  font-size: 12px;
  font-weight: 600;
  color: #2563eb;
  background-color: #eff6ff;
  padding: 3px 10px;
  border-radius: 20px;
`;

/* Badge de criticidade com cor dinâmica via style inline */
const CriticidadeBadge = styled.span`
  font-size: 12px;
  font-weight: 600;
  padding: 3px 10px;
  border-radius: 20px;
`;

const CardRodape = styled.span`
  font-size: 11px;
  color: #9ca3af;
  padding-top: 4px;
  border-top: 1px solid #f3f4f6;
`;