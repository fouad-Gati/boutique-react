import { useState } from "react";

const FormulaireContact = () => {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [envoye, setEnvoye] = useState(false);

  const gererEnvoi = (e) => {
    e.preventDefault();
    setEnvoye(true);
    setNom("");
    setEmail("");
    setMessage("");
  };

  return (
    <form className="formulaire-contact" onSubmit={gererEnvoi}>
      <input
        type="text"
        placeholder="Nom"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        required
      />
      <input
        type="email"
        placeholder="E-mail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <textarea
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={4}
        required
      />
      <button type="submit">Envoyer</button>
      {envoye && (
        <p className="confirmation">Merci, votre message est envoyé</p>
      )}
    </form>
  );
};

export default FormulaireContact;