export default function BookCard({
  livro,
  onClick
}) {
  return (
    <article
      className="book-card"
      onClick={onClick}
    >
      <div className="book-cover">
        📖
      </div>

      <div className="book-info">
        <h2>{livro.titulo}</h2>

        <p>{livro.autor}</p>

        <div className="rating">
          {'⭐'.repeat(livro.nota)}
        </div>

        <span className="status">
          {livro.status}
        </span>
      </div>
    </article>
  );
}