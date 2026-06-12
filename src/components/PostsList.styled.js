import styled from "styled-components";

export const List = styled.ul`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  padding: 20px;
  margin: 0;
  list-style: none;
  max-width: 950px;
  margin-left: auto;
  margin-right: auto;
`;

export const Item = styled.li`
  background-color: #fff;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
  display: flex;
  flex-direction: column;
  font-family: "Exo 2", sans-serif;
  font-size: 15px;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-4px);
  }
`;

export const Image = styled.img`
  width: 100%;
  height: 180px;
  object-fit: cover;
  display: block;
`;

export const Title = styled.h2`
  margin: 0;
  padding: 16px;
  font-size: 16px;
  font-weight: 500;
  text-align: center;
`;
