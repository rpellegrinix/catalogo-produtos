import React, { useState } from 'react'
import styled from "styled-components"

const Card = styled.div`
  background-color: #f8f9fa;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  padding: 1.5rem;
  text-align: center;
  max-width: 250px;
  transition: transform 0.3s ease;

  &:hover {
    transform: translateY(-5px);
  }

  @media (max-width: 768px) {
    max-width: 200px;
    padding: 1rem;
  }

  @media (max-width: 480px) {
    max-width: 100%;
    padding: 0.8rem;
  }
`;

const Imagem = styled.img`
  width: 100%;
  height: 180px;
  object-fit: contain;
  border-radius: 8px;

  @media (max-width: 768px) {
    height: 150px;
  }

  @media (max-width: 480px) {
    height: 120px;
  }
`;

const NomeProduto = styled.h2`
  font-size: 1.2rem;
  color: #333;
  margin-top: 10px;

  @media (max-width: 768px) {
    font-size: 1rem;
  }

  @media (max-width: 480px) {
    font-size: 0.95rem;
  }
`;

const Preco = styled.p`
  font-size: 1rem;
  color: #555;
  font-weight: bold;

  @media (max-width: 768px) {
    font-size: 0.9rem;
  }
`;

const Descricao = styled.p`
  font-size: 0.9rem;
  color: #666;
  margin: 10px 0;

  @media (max-width: 768px) {
    font-size: 0.85rem;
  }

  @media (max-width: 480px) {
    font-size: 0.8rem;
  }
`;

const Botao = styled.button`
  margin-top: 10px;
  padding: 8px 12px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background-color: ${({ adicionado }) => (adicionado ? "#198754" : "#6c757d")};
  color: white;
  transition: background-color 0.3s;

  &:hover {
  opacity: 0.9;
  transform:sacale(1.03);
  }

  @media (max-width: 768px) {
  padding: 6px 10px;
  font-size: 0.9rem;
  }

  @media (max-width: 480px) {
  width: 100%;
  font-size: 0.85rem;
  }
`;

//Componente
function CardProduto ({nome, preco, descricao, imagem }) {
  const [adicionado, setAdicionado] = useState(false);
  const precoFormatado = preco.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
  const textoAlt = imagem ? `Foto do ${nome}` : "Imagem não disponível";

  const handleClick = () => {
    setAdicionado(!adicionado);
  };

  return (
  <Card>
    <Imagem src={imagem} alt={textoAlt} loading="lazy" />
    <NomeProduto>{nome}</NomeProduto>
    <Preco>{precoFormatado}</Preco>
    <Descricao>{descricao}</Descricao>
    <Botao adicionado={adicionado} onClick={handleClick}>
      {adicionado ? "Adicionado!" : "Adicionar ao carrinho"}
    </Botao>    
  </Card>  
  );
}

export default CardProduto;