
import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Notes() {
  // Les états du formulaire
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");

  // Initialiser la navigation
  const navigate = useNavigate();

  // Fonction d'ajout d'une note
  const handleSubmit = async (e) => {
    e.preventDefault();

    const nouvelleNote = {
      title,
      content,
      category,
    };

    try {
      await axios.post(
        "http://localhost:3000/notes",
        nouvelleNote
      );

      alert("Note ajoutée avec succès !");

      // Vider le formulaire
      setTitle("");
      setContent("");
      setCategory("");

      // Retourner à la liste des notes
      navigate("/");

    } catch (error) {
      console.error("Erreur lors de l'ajout :", error);
    }
  };

  return (
    <div>
      <h1>Ajouter une note</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Titre</label>
          <input
            type="text"
            placeholder="Titre de la note"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Contenu</label>
          <textarea
            placeholder="Contenu de la note"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Catégorie</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          >
            <option value="">Choisir une catégorie</option>
            <option value="Travail">Travail</option>
            <option value="Personnel">Personnel</option>
            <option value="Études">Études</option>
          </select>
        </div>

        <button type="submit">Ajouter la note</button>
        <br />

        <Link to="/">Retour à l'accueil</Link>
      </form>
    </div>
  );
}

export default Notes;
