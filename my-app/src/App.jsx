import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import CardProduto from './components/CardProduto';

const Container = styled.div`
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
`;

const Titulo = styled.h1`
  text-align: center;
  margin-bottom: 1rem;
`;

const Formulario = styled.form`
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-bottom: 2rem;
  background-color: #f8f9fa;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
`;

const Input = styled.input`
  padding: 8px;
  border-radius: 8px;
  border: 1px solid #ccc;
`;

const TextArea = styled.textarea`
  padding: 8px;
  border-radius: 8px;
  border: 1px solid #ccc;
`;

const BotaoForm = styled.button`
  background-color: #198754;
  color: white;
  border: none;
  border-radius: 8px;
  padding: 10px;
  cursor: pointer;
  transition: opacity 0.3s;

  &:hover {
    opacity: 0.9;
  }
`;

const ListaProdutos = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
`;



function App() {

  // State para armazenar os produtos
  const [produtos, setProdutos] = useState([]);

  // State para controlar se os dados estão carregando
  const [carregando, setCarregando] = useState(true);

  // State para os campos do formulário
  const [nomeProduto, setNomeProduto] = useState('');
  const [precoProduto, setPrecoProduto] = useState('');
  const [descricaoProduto, setDescricaoProduto] = useState('');
  const [imagemProduto, setImagemProduto] = useState('');


  // Simular carregamento inicial com useEffect
  useEffect(() => {
    setTimeout(() => {
      setProdutos([
        {id: 1, nome: 'Big Muff Pi', preco: 750, descricao: 'Fuzz clássico da Electro-Harmonix, com timbre encorpado.', imagem: 'https://www.bettermusic.com.au/media/catalog/product/n/W/nWK0XnX3uZs.jpg?optimize=high&fit=bounds&height=&width='},
        {id: 2, nome: 'Ibanez Tube Screamer TS9', preco: 890, descricao: 'Overdrive quente e dinâmico, perfeito para empurrar o amp.', imagem: 'https://http2.mlstatic.com/D_NQ_NP_846537-MLB80761431760_112024-O.webp'},
        {id: 3, nome: 'Dunlop Fuzz Face', preco: 1000, descricao: 'Fuzz icônico usado por lendas como Jimi Hendrix e David Gilmour.', imagem: 'https://cdn11.bigcommerce.com/s-49c12/images/stencil/608x608/products/23074/67583/16344_1d63e4e0-cee1-41e2-9555-f74070fcd0850__20459.1716402544.JPG?c=2'}
      ]);
      setCarregando(false);
    }, 1500);
  }, []);

  // Função para adicionar novo produto
  const handleSubmit = (event) => {
    event.preventDefault();

    const novoProduto = {
      id: produtos.length + 1,
      nome: nomeProduto,
      preco: Number(precoProduto),
      descricao: descricaoProduto,
      imagem: imagemProduto
    };

    setProdutos([...produtos, novoProduto]);

    // Limpar campos do formulário
    setNomeProduto('');
    setPrecoProduto('');
    setDescricaoProduto('');
    setImagemProduto('');
  }


  if (carregando) {
    return <h2>Carregando...</h2>;
  }

  return (
    <Container>
      <Titulo>Catálogo de Produtos</Titulo>
      
      <Formulario onSubmit={handleSubmit}>
        <Input
        type="text"
        value={nomeProduto}
        onChange={e => setNomeProduto(e.target.value)}
        placeholder="Nome do Produto"
        required
        />

        <Input
        type="number"
        value={precoProduto}
        onChange={e => setPrecoProduto(e.target.value)}
        placeholder="Preço do Produto"
        min={0}
        step={0.01}
        required
        />

        <TextArea
        value={descricaoProduto}
        onChange={e => setDescricaoProduto(e.target.value)}
        placeholder="Descrição do Produto"
        rows={4}
        required
        />

        <Input
        type="text"
        value={imagemProduto}
        onChange={e => setImagemProduto(e.target.value)}
        placeholder="URL imagem"
        required
        />

        <BotaoForm type="submit">Adicionar Produto</BotaoForm>


      </Formulario>

      <ListaProdutos>
      {produtos.map(produto => (
        <CardProduto
          key={produto.id}
          nome={produto.nome}
          preco={produto.preco}
          descricao={produto.descricao}
          imagem={produto.imagem}
          />
        ))}
      </ListaProdutos>
    </Container>
  );
}

export default App;
