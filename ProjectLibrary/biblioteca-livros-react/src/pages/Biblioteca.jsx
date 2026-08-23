import { useState } from 'react';

import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';
import FilterButtons from '../components/FilterButtons';
import { useNavigate } from 'react-router';
import PrimaryButton from '../components/PrimaryButton';

export default function Biblioteca({ livros }) {
  const navigate = useNavigate();

  const [pesquisa, setPesquisa] =
    useState('');

  const [filtro, setFiltro] =
    useState('Todos');

  const livrosFiltrados =
    livros.filter(livro => {
      const correspondePesquisa =
        livro.titulo
          .toLowerCase()
          .includes(pesquisa.toLowerCase());

      const correspondeFiltro =
        filtro === 'Todos' ||
        livro.status === filtro;

      return (
        correspondePesquisa &&
        correspondeFiltro
      );
    });

  return (
    <main className="pagina">
      <div className="container">
        <h1>Minha Biblioteca :D</h1>

        <SearchBar
          value={pesquisa}
          onChange={setPesquisa}
        />

        <FilterButtons
          filtro={filtro}
          onChange={setFiltro}
        />

        <PrimaryButton
            onClick={() => navigate('/adicionar')}
        >
            + Adicionar livro
        </PrimaryButton>

        <section className="books-grid">
          {livrosFiltrados.map(livro => (
            <BookCard
                key={livro.id}
                livro={livro}
                onClick={() =>
                navigate(`/livro/${livro.id}`)
                }
            />
          ))}
        </section>
      </div>
    </main>
  );
}