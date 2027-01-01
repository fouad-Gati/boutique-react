import { formatPrix } from "../utils/format";

const ProductCard = ({ titre, prix, image, remise, stock, onAjouter, estFavori, onFavori }) => {
  return (
    <div className="product-card">
      {remise > 10 && <span className="badge badge-promo">Promo</span>}
      {stock < 10 && <span className="badge badge-stock">Stock limité</span>}
      <img src={image} alt={titre} />
      <h3>{titre}</h3>
      <p>{formatPrix(prix)}</p>
      <button className="coeur" onClick={onFavori}>
        {estFavori ? "♥" : "♡"}
      </button>
      <button onClick={onAjouter}>Ajouter au panier</button>
    </div>
  );
};

export default ProductCard;