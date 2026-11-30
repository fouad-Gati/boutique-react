import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Section from "./components/Section";
import ProductList from "./components/ProductList";
import produits from "./data/produits";

const App = () => {
  return (
    <>
      <Header />
      <Section titre="Nos produits">
        <ProductList produits={produits} />
      </Section>
      <Footer />
    </>
  );
};

export default App;