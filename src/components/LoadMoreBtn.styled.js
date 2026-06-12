import styled from "styled-components";

export const Button = styled.button`
  display: block;
  margin: 30px auto;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  background-color: #4f46e5;
  color: white;
  font-family: "Exo 2", sans-serif;
  font-size: 15px;
  cursor: pointer;
  transition: background-color 0.2s ease;

  &:hover {
    background-color: #4338ca;
  }
`;
