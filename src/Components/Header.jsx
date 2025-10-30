import "./Header.css";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header>
      <h2 className="logo_tipoH">Clothing</h2>

      <nav className="Navegacao">
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/shop">Shop</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to={"/contact"}>Contact</Link>
          </li>
        </ul>
      </nav>

      <form className="barra_pesquisa">
        <input type="text" placeholder="O que deseja ver?"/>
        <button>🔍</button>
      </form>

      <Link className="carrinhocompras" to={"/carrinho_compras"}>🛒</Link>
    </header>
  );
}
