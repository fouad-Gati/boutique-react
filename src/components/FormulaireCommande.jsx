import { useState } from "react";

const genererNumeroCommande = () =>
  `CMD-${String(Date.now()).slice(-6)}`;

const FormulaireCommande = ({ articles, onViderPanier }) => {
  const [nomComplet, setNomComplet] = useState("");
  const [telephone, setTelephone] = useState("");
  const [adresse, setAdresse] = useState("");
  const [ville, setVille] = useState("Khenchela");
  const [commandeConfirmee, setCommandeConfirmee] = useState(null);

  const nombreArticles = articles.reduce(
    (somme, item) => somme + Number(item.quantite ?? item.quantity ?? 1),
    0
  );

  const total = articles.reduce(
    (somme, item) =>
      somme +
      Number(item.price || 0) * Number(item.quantite ?? item.quantity ?? 1),
    0
  );

  const validerCommande = (e) => {
    e.preventDefault();
    if (articles.length === 0) return;

    setCommandeConfirmee({
      numero: genererNumeroCommande(),
      client: nomComplet.trim(),
      ville: ville.trim(),
      nombreArticles,
      total: total.toFixed(2),
    });

    onViderPanier();
    setNomComplet("");
    setTelephone("");
    setAdresse("");
  };

  return (
    <div className="commande-box">
      <div className="commande-resume">
        <p>
          <strong>Articles :</strong> {nombreArticles}
        </p>
        <p>
          <strong>Total :</strong> {total.toFixed(2)} €
        </p>
      </div>

      <form className="formulaire-commande" onSubmit={validerCommande}>
        <input
          type="text"
          placeholder="Nom complet"
          value={nomComplet}
          onChange={(e) => setNomComplet(e.target.value)}
          required
        />
        <input
          type="tel"
          placeholder="Téléphone"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Adresse de livraison"
          value={adresse}
          onChange={(e) => setAdresse(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Ville"
          value={ville}
          onChange={(e) => setVille(e.target.value)}
          required
        />
        <button type="submit" disabled={articles.length === 0}>
          Confirmer la commande
        </button>
      </form>

      {commandeConfirmee && (
        <p className="confirmation">
          Commande {commandeConfirmee.numero} confirmée pour{" "}
          {commandeConfirmee.client} ({commandeConfirmee.ville}) —{" "}
          {commandeConfirmee.nombreArticles} article(s), Total :{" "}
          {commandeConfirmee.total} €.
        </p>
      )}
    </div>
  );
};

export default FormulaireCommande;