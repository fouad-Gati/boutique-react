const Header = ({ nombreArticles }) => {
  return (
    <header className="header">
      <h1>Ma Boutique</h1>
      <nav>
        <a href="#accueil">Accueil</a>
        <a href="#produits">Produits</a>
        <a href="#panier">Panier ({nombreArticles})</a>
      </nav>
    </header>
  );
};

export default Header;