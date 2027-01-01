import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Section from "./components/Section";
import ProductList from "./components/ProductList";
import Panier from "./components/Panier";
import CategoryFilter from "./components/CategoryFilter";
import BarreRecherche from "./components/BarreRecherche";
import FormulaireContact from "./components/FormulaireContact";
import FormulaireCommande from "./components/FormulaireCommande";
import produits, { categories } from "./data/produits";

const App = () => {
  const [panier, setPanier] = useState([]);
  const [favoris, setFavoris] = useState([]);
  const [categorie, setCategorie] = useState("tous");
  const [recherche, setRecherche] = useState("");

  const ajouterAuPanier = (produit) => {
    if (panier.some((p) => p.id === produit.id)) return;
    setPanier([...panier, produit]);
  };

  const supprimerDuPanier = (id) => {
    setPanier(panier.filter((p) => p.id !== id));
  };

  const viderPanier = () => {
    setPanier([]);
  };

  const basculerFavori = (id) => {
    setFavoris(
      favoris.includes(id) ? favoris.filter((f) => f !== id) : [...favoris, id]
    );
  };

  const texte = recherche.trim().toLowerCase();
  const produitsAffiches = produits.filter((p) => {
    const matchCategorie = categorie === "tous" || p.category === categorie;
    const matchRecherche = p.title.toLowerCase().includes(texte);
    return matchCategorie && matchRecherche;
  });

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
        <BarreRecherche valeur={recherche} onChanger={setRecherche} />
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

      <Section titre="Passer la commande">
        <FormulaireCommande articles={panier} onViderPanier={viderPanier} />
      </Section>

      <Section titre="Contactez-nous">
        <FormulaireContact />
      </Section>

      <Footer />
    </>
  );
};

export default App;