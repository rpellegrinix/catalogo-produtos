function ProdutoCard ({nome, preco, descricao, imagem }) {
  const precoFormatado = `R$ ${preco},00`;
  const textoAlt = imagem ? `Foto do ${nome}` : "Imagem não disponível";

  return (
  <div className="produto-card">
    <h2>{nome}</h2>
    <h3>{precoFormatado}</h3>
    <p>{descricao}</p>
    <img src={imagem} alt={textoAlt}/>
  </div>
  );
}

export default ProdutoCard;