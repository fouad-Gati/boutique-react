import { useState } from "react";

export default function FormulaireComplet() {
  const [form, setForm] = useState({ nom: "", email: "", message: "" });
  const [confirmation, setConfirmation] = useState("");

  function changer(e) {
    console.log(e);
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function envoyer(e) {
    
    e.preventDefault();


    setConfirmation("Merci " + form.nom);


    setForm({ nom: "", email: "", message: "" });
  }

  return (
    <form onSubmit={envoyer}>


                Nom : <input name="nom" value={form.nom} onChange={changer} /><br/>
 Email : <input name="email" value={form.email} onChange={changer} /><br/>



      Message : <textarea name="message" value={form.message} onChange={changer} />


      <button type="submit">Envoyer</button>


      <p>{confirmation}</p>


    </form>
  );
}