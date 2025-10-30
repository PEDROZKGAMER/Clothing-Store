import "./Footer.css"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebookF, faInstagram, faYoutube, faTiktok } from "@fortawesome/free-brands-svg-icons";

export default function Footer() {
  return (
    <footer className="footer">
      <section className="footer-section about">
        <h3>Clothing</h3>
        <p>Sua loja de moda com as melhores tendências e qualidade.</p>
        <p className="hours">
          Seg - Sex: 9h às 18h
          <br />
          Sáb: 9h às 14h
        </p>
      </section>

      <section className="footer-section">
        <h3>Contatos</h3>
        <ul>
          <li>
            <span className="icon">📞</span>
            <a href="tel:+5583987453621">(83) 98745-3621</a>
          </li>
          <li>
            <span className="icon">✉</span>
            <a href="mailto:clothing@gmail.com">clothing@gmail.com</a>
          </li>
          <li>
            <span className="icon">📍</span>
            <span>Rua da Moda, 123 - Centro</span>
          </li>
        </ul>
      </section>

      <section className="footer-section">
        <h3>Redes Sociais</h3>
        <ul className="social">
          <li>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
              <span className="icon"><FontAwesomeIcon icon={faYoutube}/></span> YouTube
            </a>
          </li>
          <li>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
              <span className="icon"><FontAwesomeIcon icon={faInstagram}/></span> Instagram
            </a>
          </li>
          <li>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
              <span className="icon"><FontAwesomeIcon icon={faFacebookF}/></span> Facebook
            </a>
          </li>
          <li>
            <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">
              <span className="icon"><FontAwesomeIcon icon={faTiktok}/></span> TikTok
            </a>
          </li>
        </ul>
      </section>

      <section className="footer-section">
        <h3>Suporte</h3>
        <ul className="support">
          <li>
            <a href="#support">Atendimento</a>
          </li>
          <li>
            <a href="#faq">Perguntas Frequentes</a>
          </li>
          <li>
            <a href="#docs">Política de Troca</a>
          </li>
          <li>
            <a href="#privacy">Privacidade</a>
          </li>
        </ul>
      </section>

      <div className="footer-bottom">
        <p>&copy; 2025 Clothing. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
