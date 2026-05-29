import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  min-height: 100vh;
  background: #f4f6fb;
`;

export const Sidebar = styled.aside`
  width: 260px;
  background: #041538;
  color: white;
  padding: 32px 24px;

  display: flex;
  flex-direction: column;
  gap: 40px;

  nav {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  button {
    border: none;
    background: transparent;
    color: white;
    padding: 14px;
    border-radius: 12px;
    text-align: left;
    cursor: pointer;
    font-size: 16px;

    transition: 0.2s;

    &:hover {
      background: #2451ff;
    }
  }
`;

export const Content = styled.main`
  flex: 1;
  padding: 32px;
`;

export const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const SearchInput = styled.input`
  width: 320px;
  padding: 14px 18px;

  border: none;
  border-radius: 12px;

  font-size: 16px;
`;

export const TopActions = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

export const Profile = styled.img`
  width: 48px;
  height: 48px;
  border-radius: 50%;
`;

export const NewProjectButton = styled.button`
  border: none;
  background: #2451ff;
  color: white;

  padding: 14px 20px;
  border-radius: 12px;

  cursor: pointer;
  font-weight: bold;
`;

export const Title = styled.h1`
  margin: 40px 0 24px;
`;

export const ProjectsGrid = styled.div`
  display: grid;

  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));

  gap: 24px;
`;

export const Card = styled.div`
  background: white;
  border-radius: 20px;

  padding: 24px;

  display: flex;
  flex-direction: column;
  gap: 18px;

  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
`;

export const CardTitle = styled.h2`
  font-size: 24px;
`;

export const CardDescription = styled.p`
  color: #666;
  line-height: 1.5;
`;

export const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
`;

interface RiskBadgeProps {
  level: "high" | "medium";
}

export const RiskBadge = styled.div<RiskBadgeProps>`
  width: fit-content;

  padding: 8px 14px;
  border-radius: 999px;

  font-weight: bold;

  background: ${({ level }) =>
    level === "high"
      ? "#ffe2e2"
      : "#fff3cd"};

  color: ${({ level }) =>
    level === "high"
      ? "#d63031"
      : "#e1a200"};
`;