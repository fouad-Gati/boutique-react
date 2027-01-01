import { formatPrix } from "../utils/format";

const Panier = ({ articles, onSupprimer }) => {
  if (articles.length === 0) {
    return <p>Votre panier est vide</p>;
  }

  const total = articles.reduce((somme, a) => somme + a.price, 0);

  return (
    <div className="panier">
      <ul>
        {articles.map((a) => (
          <li key={a.id}>
            <span>{a.title}</span>
            <span>{formatPrix(a.price)}</span>
            <button type="button" onClick={() => onSupprimer(a.id)}>
              Supprimer
            </button>
          </li>
        ))}
      </ul>
      <p>
        <strong>Total : {formatPrix(total)}</strong>
      </p>
    </div>
  );
};

export default Panier;