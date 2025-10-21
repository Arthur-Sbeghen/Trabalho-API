import { useContext } from "react";
import { NotasContext } from "../NotasContext";
import axios from "axios";

const Add = () => {
    const { fetchNotas } = useContext(NotasContext);
    const handleSubmit = (e) => {
        e.preventDefault();
        axios.post('http://localhost:8082/notas', {
            titulo: e.target.titulo.value,
            texto: e.target.texto.value
        }).then(() => {
            e.target.reset();
        }).catch((error) => {
            alert('Erro ao adicionar nota');
        }).finally(() => {
            fetchNotas();
        })
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="titulo" name="titulo" />
            <input type="text" placeholder="texto" name="texto" />
            <button type="submit">Adicionar</button>
        </form>
    )
}

export default Add