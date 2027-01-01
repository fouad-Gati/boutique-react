const CategoryFilter = ({ categories, active, onChoisir }) => {
  return (
    <div className="filtre">
      {["tous", ...categories].map((c) => (
        <button
          key={c}
          type="button"
          className={c === active ? "actif" : ""}
          onClick={() => onChoisir(c)}
        >
          {c === "tous" ? "Tous" : c}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;