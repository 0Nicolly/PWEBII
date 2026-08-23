import { useNavigate, useParams } from 'react-router';

export default function DetalhesLivro({
  livros
}) {
  const { id } = useParams();

  const navigate = useNavigate();

  const livro = livros.find(
    livro => livro.id === Number(id)
  );

  if (!livro) {
    return (
      <main className="pagina">
        <h1>Livro não encontrado</h1>
      </main>
    );
  }

  return (
    <main className="pagina">
      <article className="detalhes">
        <div className="book-cover grande">
          📖
        </div>

        <h1>{livro.titulo}</h1>

        <h2>{livro.autor}</h2>

        <p>
          Nota: {'⭐'.repeat(livro.nota)}
        </p>

        <p>
          Status: {livro.status}
        </p>

        <button
          onClick={() => navigate(-1)}
        >
          Voltar
        </button>
      </article>
    </main>
  );
}