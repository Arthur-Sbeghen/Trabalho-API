import { useContext } from "react";
import { NotasContext } from "../NotasContext";

const List = () => {
  const { notas, loading } = useContext(NotasContext);

  return (
    <div>
      <h1>Lista de Notas</h1>
      {loading ? (
        <p>Loading notas...</p>
      ) : (
        <ul>
          {notas.map((nota) => (
            <li key={nota.id}>
              <h2>{nota.titulo}</h2>
              <p>{nota.texto}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default List;
