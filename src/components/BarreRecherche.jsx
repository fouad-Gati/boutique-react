const BarreRecherche = ({ valeur, onChanger }) => {
  return (
    <div className="recherche">
      <input
        type="search"
        value={valeur}
        onChange={(e) => onChanger(e.target.value)}
        placeholder="Rechercher un produit..."
        aria-label="Rechercher un produit"
      />
    </div>
  );
};

export default BarreRecherche;