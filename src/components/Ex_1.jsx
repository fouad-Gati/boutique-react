import { useState } from "react";

export default function Reservation() {
  const [form, setForm] = useState({
    personnes: 2,
    service: "midi",
    menu: "classique",
    terrasse: false,
    remarques: "",
  });

  function changer(e) {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  }

  return (
    <div>
      <h2>Réservation</h2>

      Nombre de personnes :
      <input
        type="number"
        name="personnes"
        value={form.personnes}
        onChange={changer}
      />
      <br />

      Service :
      <select name="service" value={form.service} onChange={changer}>
        <option value="midi">Midi</option>
        <option value="soir">Soir</option>
      </select>
      <br />

      <label>
        <input
          type="radio"
          name="menu"
          value="classique"
          checked={form.menu === "classique"}
          onChange={changer}
        />
        Menu classique
      </label>
      <label>
        <input
          type="radio"
          name="menu"
          value="vegetarien"
          checked={form.menu === "vegetarien"}
          onChange={changer}
        />
        Menu végétarien
      </label>
      <br />

      <label>
        <input
          type="checkbox"
          name="terrasse"
          checked={form.terrasse}
          onChange={changer}
        />
        Table en terrasse
      </label>
      <br />

      Remarques :
      <textarea name="remarques" value={form.remarques} onChange={changer} />

      <h3>Résumé de la réservation</h3>
      <p>Personnes : {form.personnes}</p>
      <p>Service : {form.service}</p>
      <p>Menu : {form.menu}</p>
      <p>Terrasse : {form.terrasse ? "Oui" : "Non"}</p>
      <p>Remarques : {form.remarques}</p>
    </div>
  );
}