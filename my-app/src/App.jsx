import React, { useState, useEffect } from 'react'
import './App.jsx'
import './App.css'
import ProdutoCard from './components/ProdutoCard';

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
    <div>
      <h1>Catálogo de Produtos</h1>
      
      <form onSubmit={handleSubmit}>
        <input
        type="text"
        value={nomeProduto}
        onChange={e => setNomeProduto(e.target.value)}
        placeholder="Nome do Produto"
        />

        <input
        type="number"
        value={precoProduto}
        onChange={e => setPrecoProduto(e.target.value)}
        placeholder="Preço do Produto"
        />

        <textarea
        value={descricaoProduto}
        onChange={e => setDescricaoProduto(e.target.value)}
        placeholder="Descrição do Produto"
        />

        <input 
        type="text"
        value={imagemProduto}
        onChange={e => setImagemProduto(e.target.value)}
        placeholder="URL imagem"
        />

        <button type="submit">Adicionar Produto</button>


      </form>

      <div className='produtos-container'>
      {produtos.map(produto => (
        <ProdutoCard
          key={produto.id}
          nome={produto.nome}
          preco={produto.preco}
          descricao={produto.descricao}
          imagem={produto.imagem}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
