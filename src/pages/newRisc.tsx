
import Sidebarr from "../components/sideBar";
import {
  Container,
  Sidebar,
  Main,
  Header,
  Breadcrumb,
  Title,
  Subtitle,
  FormContainer,
  FormGrid,
  InputGroup,
  Label,
  Input,
  Select,
  TextArea,
  RiskLevel,
  MatrixContainer,
  Matrix,
  MatrixCell,
  InfoBox,
  Buttons,
  CancelButton,
  SaveButton,
} from "../styles/risc";

export default function CadastroRisco() {
  return (
    <Container>
      {/* SIDEBAR */}
      {/* <Sidebar>
        <h2>Gestão de Riscos</h2>

        <nav>
          <button>Dashboard</button>
          <button>Projetos</button>
          <button>Tecnologias</button>

          <button className="active">
            Riscos
          </button>

          <button>Relatórios</button>
          <button>Configurações</button>
        </nav>

        <div className="profile">
          <img
            src="https://i.pravatar.cc/100"
            alt="user"
          />

          <div>
            <strong>João da Silva</strong>
            <span>Administrador</span>
          </div>
        </div>
      </Sidebar> */}
      <Sidebarr/>

      {/* CONTEÚDO */}
      <Main>
        <Header>
          <div>
            <Breadcrumb>
              Riscos &gt; Novo Risco
            </Breadcrumb>

            <Title>Cadastrar Risco</Title>

            <Subtitle>
              Preencha as informações para registrar
              um novo risco.
            </Subtitle>
          </div>
        </Header>

        <FormContainer>
          {/* FORM */}
          <div>
            <FormGrid>
              <InputGroup>
                <Label>Projeto *</Label>

                <Select>
                  <option>
                    Selecione o projeto
                  </option>
                </Select>
              </InputGroup>

              <InputGroup>
                <Label>Nome do Risco *</Label>

                <Input placeholder="Ex: Falha de autenticação" />
              </InputGroup>
            </FormGrid>

            <InputGroup>
              <Label>Descrição</Label>

              <TextArea placeholder="Descreva o risco, suas causas e possíveis consequências..." />
            </InputGroup>

            <FormGrid>
              <InputGroup>
                <Label>Categoria *</Label>

                <Select>
                  <option>
                    Selecione a categoria
                  </option>
                </Select>
              </InputGroup>

              <InputGroup>
                <Label>Impacto *</Label>

                <Select>
                  <option>Alto</option>
                  <option>Médio</option>
                  <option>Baixo</option>
                </Select>
              </InputGroup>

              <InputGroup>
                <Label>Probabilidade *</Label>

                <Select>
                  <option>Média</option>
                  <option>Alta</option>
                  <option>Baixa</option>
                </Select>
              </InputGroup>
            </FormGrid>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "180px 1fr",
                gap: "16px",
                marginTop: "20px",
              }}
            >
              <InputGroup>
                <Label>
                  Nível de Risco Calculado
                </Label>

                <RiskLevel>
                  ⚠️ ALTO
                </RiskLevel>
              </InputGroup>

              <InputGroup>
                <Label>
                  Plano de Mitigação
                </Label>

                <TextArea placeholder="Descreva as ações para mitigar ou eliminar este risco..." />
              </InputGroup>
            </div>

            <Buttons>
              <CancelButton>
                Cancelar
              </CancelButton>

              <SaveButton>
                Salvar Risco
              </SaveButton>
            </Buttons>
          </div>

          {/* MATRIZ */}
          <div>
            <MatrixContainer>
              <h3>Matriz de Risco</h3>

              <Matrix>
                <div></div>
                <div>Baixo</div>
                <div>Médio</div>
                <div>Alto</div>

                <div>Alta</div>
                <MatrixCell color="#facc15" />
                <MatrixCell color="#fb923c" />
                <MatrixCell color="#ef4444" />

                <div>Média</div>
                <MatrixCell color="#86efac" />
                <MatrixCell color="#facc15" />
                <MatrixCell color="#fb923c" />

                <div>Baixa</div>
                <MatrixCell color="#4ade80" />
                <MatrixCell color="#86efac" />
                <MatrixCell color="#facc15" />
              </Matrix>

              <InfoBox>
                <strong>
                  Sobre o nível de risco
                </strong>

                <p>
                  O nível do risco é calculado com
                  base na combinação de Impacto +
                  Probabilidade definida.
                </p>
              </InfoBox>
            </MatrixContainer>
          </div>
        </FormContainer>
      </Main>
    </Container>
  );
}