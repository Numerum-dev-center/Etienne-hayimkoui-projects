
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";

function NoteDetails() {
  // Récupérer l'identifiant de la note
  const { id } = useParams();

  // États de la note
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");

  // Gérer le mode affichage ou modification
  const [isEditing, setIsEditing] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Récupérer la note
  useEffect(() => {
    axios
      .get(`http://localhost:3000/notes/${id}`)
      .then((response) => {
        setTitle(response.data.title);
        setContent(response.data.content);
        setCategory(response.data.category);
      })
      .catch((error) => {
        console.error("Erreur :", error);
        setError("Impossible de récupérer cette note.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  // Modifier la note
  const handleUpdate = (e) => {
    e.preventDefault();

    axios
      .put(`http://localhost:3000/notes/${id}`, {
        title,
        content,
        category,
      })
      .then(() => {
        setIsEditing(false);
        alert("Note modifiée avec succès !");
      })
      .catch((error) => {
        console.error("Erreur de modification :", error);
        alert("Impossible de modifier cette note.");
      });
  };

  if (loading) {
    return <p>Chargement de la note...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div>
      {isEditing ? (
        // FORMULAIRE DE MODIFICATION
        <div>
          <h1>Modifier une note</h1>

          <form onSubmit={handleUpdate}>
            <input
              type="text"
              placeholder="Titre"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />

            <br />

            <textarea
              placeholder="Contenu"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
            />

            <br />

            <input
              type="text"
              placeholder="Catégorie"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            />

            <br />

            <button type="submit">
              Enregistrer les modifications
            </button>

            <button
              type="button"
              onClick={() => setIsEditing(false)}
            >
              Annuler
            </button>
          </form>
        </div>
      ) : (
        // AFFICHAGE DES DETAILS
        <div>
          <h1>{title}</h1>

          <h3>Catégorie : {category}</h3>

          <h2>Contenu de la note</h2>

          <p>{content}</p>

          <button onClick={() => setIsEditing(true)}>
            Modifier
          </button>

          <br />

          <Link to="/">
            Retour à l'accueil
          </Link>
        </div>
      )}
    </div>
  );
}

export default NoteDetails;
