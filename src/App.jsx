import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Section from "./components/Section";
import ProductList from "./components/ProductList";
import produits from "./data/produits";

const App = () => {
  const [panier, setPanier] = useState([]);

  const ajouterAuPanier = (produit) => {
    setPanier([...panier, produit]);
  };

  return (
    <>
      <Header nombreArticles={panier.length} />
      <Section titre="Nos produits">
        <ProductList produits={produits} onAjouter={ajouterAuPanier} />
      </Section>
      <Footer />
    </>
  );
};

export default App; 