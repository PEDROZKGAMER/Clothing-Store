import "../Styles/homepage.css";
import calca from "../assets/calca_cargo.png";
import { Link } from "react-router-dom";
import boas_vindas_img from "../assets/moça_modelo.png"
import Header from "@/Components/Header";
import Footer from "@/Components/Footer";

export default function Home() {
  const Produtos = [
  { Nome: "Calça Refresh Cargo - Chumbo - P", Preco: "59.99", Imgproduto: calca, avaliacao: "⭐⭐⭐⭐ 5.0", desconto: "50%" },
  { Nome: "Camiseta de time", Preco: "65.99", Imgproduto: "https://img.irroba.com.br/fit-in/1000x1000/filters:fill(transparent):quality(80)/agroshow/catalog/produtos/camisas-country/texas-original/5-4.png", avaliacao: "⭐⭐⭐ 4.0", desconto: "20%" },
  { Nome: "Camiseta Oversized Preta", Preco: "49.99", Imgproduto: "https://keepdream.cdn.magazord.com.br/img/2024/12/produto/1208/camiseta-oversized-preta-limited.jpg", avaliacao: "⭐⭐⭐⭐⭐ 5.0", desconto: "15%" },
  { Nome: "Jaqueta Jeans Clássica", Preco: "129.90", Imgproduto: "https://grupoalenice.cdn.magazord.com.br/img/2025/03/produto/45808/01-jaqueta-jeans-classica-menino-charpey.jpeg?ims=fit-in/475x650/filters:fill(white)", avaliacao: "⭐⭐⭐⭐ 4.8", desconto: "30%" },
  { Nome: "Tênis Casual Branco", Preco: "189.99", Imgproduto: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500", avaliacao: "⭐⭐⭐⭐⭐ 5.0", desconto: "40%" },
  { Nome: "Vestido Floral Curto", Preco: "79.90", Imgproduto: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500", avaliacao: "⭐⭐⭐⭐ 4.7", desconto: "10%" },
  { Nome: "Camisa Social Azul", Preco: "89.99", Imgproduto: "https://images.unsplash.com/photo-1520975918318-3f9c8f1e0c26?w=500", avaliacao: "⭐⭐⭐⭐⭐ 4.9", desconto: "25%" },
  { Nome: "Saia Midi Preta", Preco: "69.90", Imgproduto: "https://images.unsplash.com/photo-1520962918287-7448c2878f65?w=500", avaliacao: "⭐⭐⭐⭐ 4.6", desconto: "50%" },
  { Nome: "Casaco de Moletom Cinza", Preco: "99.90", Imgproduto: "https://images.unsplash.com/photo-1556909212-63c6b7d3a2f3?w=500", avaliacao: "⭐⭐⭐⭐⭐ 5.0", desconto: "35%" },
  { Nome: "Short Jeans Feminino", Preco: "59.90", Imgproduto: "https://images.unsplash.com/photo-1520975431160-6c0aeb12b2e8?w=500", avaliacao: "⭐⭐⭐⭐ 4.8", desconto: "20%" },
  { Nome: "Bermuda Masculina Cargo", Preco: "74.99", Imgproduto: "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=500", avaliacao: "⭐⭐⭐⭐ 4.9", desconto: "45%" },
  { Nome: "Blusa Cropped Branca", Preco: "39.99", Imgproduto: "https://images.unsplash.com/photo-1592878849125-b8b1a3eeb6b9?w=500", avaliacao: "⭐⭐⭐⭐ 4.8", desconto: "25%" },
  { Nome: "Camisa Polo Masculina", Preco: "79.99", Imgproduto: "https://images.unsplash.com/photo-1620799140408-edc6dcb6c0d2?w=500", avaliacao: "⭐⭐⭐⭐⭐ 5.0", desconto: "30%" },
  { Nome: "Casaco Feminino Bege", Preco: "149.99", Imgproduto: "https://images.unsplash.com/photo-1520975869016-4ca4365c4b1f?w=500", avaliacao: "⭐⭐⭐⭐ 4.8", desconto: "50%" },
  { Nome: "Tênis Esportivo Preto", Preco: "199.90", Imgproduto: "https://images.unsplash.com/photo-1589187155478-3a7215f17c12?w=500", avaliacao: "⭐⭐⭐⭐⭐ 5.0", desconto: "70%" },
  { Nome: "Vestido Longo Vermelho", Preco: "129.99", Imgproduto: "https://images.unsplash.com/photo-1542060748-10c28b62716f?w=500", avaliacao: "⭐⭐⭐⭐ 4.7", desconto: "35%" },
  { Nome: "Boné Street Preto", Preco: "39.90", Imgproduto: "https://images.unsplash.com/photo-1516478177764-9fe5bd7e9717?w=500", avaliacao: "⭐⭐⭐⭐⭐ 5.0", desconto: "15%" }
];


  return (
    <>
    <Header/>
      <main className="homepage">
      <section className="boas_vindas">
  <div className="texto">
    <h2>🛍️ Seja bem-vindo à nossa loja!</h2>
    <p>Encontre os melhores looks com o melhor preço 💸</p>
    <button className="botao_loja">Ver ofertas</button>
  </div>

  <img src={boas_vindas_img} alt="Imagem de boas-vindas" />
</section>


      <div className="cards_produtos">
        {Produtos.map((item, index) => (
          <section className="card" key={index}>
            <img className="img_produto" src={item.Imgproduto} alt={item.Nome} />
            <h2>{item.Nome}</h2>
            <p className="avaliacao">{item.avaliacao}</p>
            <p>R$ {item.Preco}</p>
            <h3>{item.desconto}</h3>
            <Link className="comprar_btn" to={"/comprar"}>🛒</Link>
          </section>
        ))}
      </div>
    </main>
    <Footer/>
    </>
  );
}
