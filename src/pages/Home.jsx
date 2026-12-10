
import axios from "axios";
import { useState, useEffect } from "react";
import { getNotes } from "../services/api";
import { Link } from "react-router-dom";

function Home() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  // Récupérer les notes
  useEffect(() => {
    getNotes()
      .then((response) => {
        setNotes(response.data);
      })
      .catch((error) => {
        console.error("Erreur API :", error);
        setError("Impossible de récupérer les notes.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Supprimer une note
  const handleDelete = async (id) => {
    const confirmation = window.confirm(
      "Es-tu sûr de vouloir supprimer cette note ?"
    );

    if (!confirmation) return;

    try {
      await axios.delete(`http://localhost:3000/notes/${id}`);

      setNotes((previousNotes) =>
        previousNotes.filter((note) => note.id !== id)
      );

      alert("Note supprimée avec succès !");
    } catch (error) {
      console.error(error);
      alert("Impossible de supprimer cette note.");
    }
  };

  // Recherche et filtrage
  const filteredNotes = notes
    .filter((note) =>
      note.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((note) =>
      selectedCategory === "" ||
      note.category === selectedCategory
    )
    .sort(
      (a, b) =>
        new Date(b.createdAt) - new Date(a.createdAt)
    );

  return (
    <div className="notes-container">

      <section className="welcome-section">
        <h1>Bienvenue sur MyNotes !</h1>

        <p>
          MyNotes est une application simple et pratique
          qui vous permet de créer, organiser, modifier
          et retrouver facilement vos notes.
        </p>

        <Link to="/notes">Ajouter une note</Link>
      </section>

      <h2>Mes notes</h2>

      <input
        type="text"
        placeholder="Rechercher une note..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
      >
        <option value="">Toutes les catégories</option>
        <option value="Formation">Formation</option>
        <option value="Travail">Travail</option>
        <option value="Personnel">Personnel</option>
        <option value="Études">Études</option>
      </select>

      {loading && <p>Chargement des notes...</p>}

      {error && <p>{error}</p>}

      {!loading && !error && notes.length === 0 && (
        <p>Aucune note disponible.</p>
      )}

      {!loading && !error && filteredNotes.length === 0 &&
        notes.length > 0 && (
          <p>Aucune note trouvée.</p>
        )}

      {!loading && !error &&
        filteredNotes.map((note) => (
          <div className="note-card" key={note.id}>
            <h2>{note.title}</h2>
            <h3>{note.category}</h3>

            <p>
              {note.content
                ? note.content.slice(0, 100) + "..."
                : "Aucun contenu disponible"}
            </p>

            <Link to={`/notes/${note.id}`}>
              Voir détails
            </Link>

            <button
              type="button"
              className="btn-delete"
              onClick={() => handleDelete(note.id)}
            >
              Supprimer
            </button>
          </div>
        ))}
    </div>
  );
}

export default Home;
