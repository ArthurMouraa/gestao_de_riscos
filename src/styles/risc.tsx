// styles.ts

import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f5f7fb;
`;

export const Sidebar = styled.aside`
  width: 240px;
  background: #03163d;
  color: white;

  padding: 24px;

  display: flex;
  flex-direction: column;
  justify-content: space-between;

  h2 {
    font-size: 20px;
    margin-bottom: 40px;
  }

  nav {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  button {
    background: transparent;
    border: none;
    color: white;

    padding: 14px;
    border-radius: 10px;

    text-align: left;
    cursor: pointer;

    transition: 0.2s;
  }

  button:hover,
  .active {
    background: #2563eb;
  }

  .profile {
    display: flex;
    align-items: center;
    gap: 12px;

    margin-top: 40px;

    img {
      width: 45px;
      height: 45px;
      border-radius: 50%;
    }

    span {
      font-size: 12px;
      opacity: 0.7;
    }
  }
`;

export const Main = styled.main`
  flex: 1;
  padding: 32px;
`;

export const Header = styled.div`
  margin-bottom: 24px;
`;

export const Breadcrumb = styled.span`
  color: #64748b;
  font-size: 14px;
`;

export const Title = styled.h1`
  font-size: 32px;
  margin-top: 10px;
`;

export const Subtitle = styled.p`
  color: #64748b;
  margin-top: 8px;
`;

export const FormContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 24px;
`;

export const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;

  margin-bottom: 16px;
`;

export const InputGroup = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Label = styled.label`
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
`;

export const Input = styled.input`
  height: 48px;

  border: 1px solid #dbe2ea;
  border-radius: 10px;

  padding: 0 14px;
`;

export const Select = styled.select`
  height: 48px;

  border: 1px solid #dbe2ea;
  border-radius: 10px;

  padding: 0 14px;
`;

export const TextArea = styled.textarea`
  min-height: 120px;

  border: 1px solid #dbe2ea;
  border-radius: 10px;

  padding: 14px;

  resize: none;
`;

export const RiskLevel = styled.div`
  height: 50px;

  border-radius: 12px;

  background: #fee2e2;
  color: #dc2626;

  display: flex;
  align-items: center;
  justify-content: center;

  font-weight: bold;
`;

export const MatrixContainer = styled.div`
  background: white;

  padding: 20px;
  border-radius: 20px;

  h3 {
    margin-bottom: 20px;
  }
`;

export const Matrix = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);

  gap: 6px;
  text-align: center;

  font-size: 12px;
  margin-bottom: 20px;
`;

interface MatrixCellProps {
  color: string;
}

export const MatrixCell = styled.div<MatrixCellProps>`
  height: 45px;
  border-radius: 6px;
  background: ${({ color }) => color};
`;

export const InfoBox = styled.div`
  background: #eff6ff;

  border-radius: 12px;
  padding: 14px;

  p {
    font-size: 13px;
    margin-top: 8px;
    color: #475569;
    line-height: 1.5;
  }
`;

export const Buttons = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 14px;

  margin-top: 24px;
`;

export const CancelButton = styled.button`
  height: 45px;

  padding: 0 20px;

  border: 1px solid #dbe2ea;
  background: white;

  border-radius: 10px;

  cursor: pointer;
`;

export const SaveButton = styled.button`
  height: 45px;

  padding: 0 20px;

  border: none;
  background: #2563eb;
  color: white;

  border-radius: 10px;

  cursor: pointer;
`;