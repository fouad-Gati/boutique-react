import ProductCard from "./ProductCard";

const ProductList = ({ produits, onAjouter }) => {
  if (produits.length === 0) {
    return <p className="vide">Aucun produit</p>;
  }

  return (
    <div className="cards">
      {produits.map((produit) => (
        <ProductCard
          key={produit.id}
          titre={produit.title}
          prix={produit.price}
          image={produit.thumbnail}
          remise={produit.discountPercentage}
          stock={produit.stock}
          onAjouter={() => onAjouter(produit)}
        />
      ))}
    </div>
  );
};

export default ProductList;