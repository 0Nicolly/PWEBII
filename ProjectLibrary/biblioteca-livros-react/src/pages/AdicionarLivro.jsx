import { useState } from 'react';
import { useNavigate } from 'react-router';
import PrimaryButton from '../components/PrimaryButton';

export default function AdicionarLivro({ onAdicionar }) {
  const navigate = useNavigate();
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [nota, setNota] = useState(5);
  const [status, setStatus] =
    useState('Quero ler');

  function handleSubmit(event) {
    event.preventDefault();

    const novoLivro = {
      id: Date.now(),
      titulo,
      autor,
      nota: Number(nota),
      status
    };

    onAdicionar(novoLivro);
    navigate('/');
  }

  return (
    <main className="pagina">
      <form
        className="formulario"
        onSubmit={handleSubmit}
      >
        <h1>Adicionar livro</h1>

        <label>
          Título

          <input
            value={titulo}
            onChange={event =>
              setTitulo(event.target.value)
            }
          />
        </label>

        <label>
          Autor

          <input
            value={autor}
            onChange={event =>
              setAutor(event.target.value)
            }
          />
        </label>

        <label>
          Nota

          <select
            value={nota}
            onChange={event =>
              setNota(event.target.value)
            }
          >
            <option value="1">⭐</option>
            <option value="2">⭐⭐</option>
            <option value="3">⭐⭐⭐</option>
            <option value="4">⭐⭐⭐⭐</option>
            <option value="5">⭐⭐⭐⭐⭐</option>
          </select>
        </label>

        <label>
          Status

          <select
            value={status}
            onChange={event =>
              setStatus(event.target.value)
            }
          >
            <option>Quero ler</option>
            <option>Lendo</option>
            <option>Lido</option>
          </select>
        </label>

        <PrimaryButton type="submit">
            Salvar livro
        </PrimaryButton>
      </form>
    </main>
  );
}