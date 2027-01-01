import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Section from "./components/Section";
import ProductList from "./components/ProductList";
import Panier from "./components/Panier";
import produits from "./data/produits";

const App = () => {
  const [panier, setPanier] = useState([]);
  const [favoris, setFavoris] = useState([]);

  const ajouterAuPanier = (produit) => {
    if (panier.some((p) => p.id === produit.id)) return;
    setPanier([...panier, produit]);
  };

  const supprimerDuPanier = (id) => {
    setPanier(panier.filter((p) => p.id !== id));
  };

  const basculerFavori = (id) => {
    setFavoris(
      favoris.includes(id) ? favoris.filter((f) => f !== id) : [...favoris, id]
    );
  };

  return (
    <>
      <Header nombreArticles={panier.length} />
      <Section titre="Nos produits">
        <ProductList
          produits={produits}
          onAjouter={ajouterAuPanier}
          favoris={favoris}
          onFavori={basculerFavori}
        />
      </Section>
      <Section titre="Mon panier">
        <Panier articles={panier} onSupprimer={supprimerDuPanier} />
      </Section>
      <Footer />
    </>
  );
};

export default App;