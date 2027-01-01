import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Section from "./components/Section";
import ProductList from "./components/ProductList";
import Panier from "./components/Panier";
import CategoryFilter from "./components/CategoryFilter";
import produits, { categories } from "./data/produits";

const App = () => {
  const [panier, setPanier] = useState([]);
  const [favoris, setFavoris] = useState([]);
  const [categorie, setCategorie] = useState("tous");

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

  const produitsAffiches =
    categorie === "tous"
      ? produits
      : produits.filter((p) => p.category === categorie);

  return (
    <>
      <Header nombreArticles={panier.length} />

      <Section titre="Catégories">
        <CategoryFilter
          categories={categories}
          active={categorie}
          onChoisir={setCategorie}
        />
      </Section>

      <Section titre="Nos produits">
        <ProductList
          produits={produitsAffiches}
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