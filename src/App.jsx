import { useState } from "react";
import "./App.css";

function App() {
  // --- 1. ZONA DE LÓGICA (Aquí van todos tus estados) ---

  // Estado para los Likes
  const [likes, setLikes] = useState(0);

  // Estados para el Comentario
  const [borrador, setBorrador] = useState("");
  const [comentarioPublicado, setComentarioPublicado] = useState("");

  // Funciones de acción
  const darLike = () => setLikes(likes + 1);

  const enviarComentario = () => {
    setComentarioPublicado(borrador);
    setBorrador("");
  };

  // --- 2. ZONA DE RENDERIZADO (Lo que se ve) ---
  return (
    // LÍNEA 1: El "Padre Único". Todo lo que sigue está dentro de este div.
    <div className="container">
      {/* LÍNEA 2: Un título normal de HTML */}
      <h1>Mi Post de Instagram 📸</h1>

      {/* LÍNEA 3: Un div para agrupar la zona de likes y darle estilo propio */}
      <div className="seccion-likes">
        {/* LÍNEA 4: El botón. 
          onClick={darLike} le dice: "Cuando me pulsen, busca la función darLike de arriba" */}
        <button onClick={darLike}>❤️ Dar Like</button>

        {/* LÍNEA 5: Un texto que muestra la variable.
          Al poner {likes} entre llaves, React pinta el número que hay en la memoria. */}
        <span> Tienes {likes} likes</span>
      </div>

      {/* LÍNEA 6: Una línea horizontal decorativa */}
      <hr />

      {/* LÍNEA 7: Empezamos la zona de comentarios */}
      <div className="seccion-comentarios">
        {/* LÍNEA 8: El Input (La caja de texto).
          value={borrador} -> El texto que se ve es lo que haya en la variable 'borrador'.
          onChange={...} -> Cada vez que escribes, actualiza esa variable. */}
        <input
          type="text"
          placeholder="Escribe algo..."
          value={borrador}
          onChange={(e) => setBorrador(e.target.value)}
        />

        {/* LÍNEA 9: Botón de publicar. Llama a la función enviarComentario. */}
        <button onClick={enviarComentario}>Publicar</button>

        {/* LÍNEA 10: Muestra el resultado final.
          Solo se verá texto aquí cuando la variable 'comentarioPublicado' tenga algo. */}
        <p>
          <strong>Último comentario:</strong> {comentarioPublicado}
        </p>
      </div>
    </div> // CIERRE DEL PADRE ÚNICO
  );
}

export default App;
