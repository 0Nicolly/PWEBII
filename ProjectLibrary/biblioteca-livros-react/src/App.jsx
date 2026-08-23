import { Routes, Route} from 'react-router';
import { useEffect, useState } from 'react';
import Biblioteca from './pages/Biblioteca';
import AdicionarLivro from './pages/AdicionarLivro';
import DetalhesLivro from './pages/DetalhesLivro';

export default function App() {

  const [livros, setLivros] = useState(() => {
  const livrosSalvos =
    localStorage.getItem('livros');

  if (livrosSalvos) {
    return JSON.parse(livrosSalvos);
  }

  return [
    {
      id: 1,
      titulo: 'O Hobbit',
      autor: 'J. R. R. Tolkien',
      nota: 5,
      status: 'Lido'
    },

    {
      id: 2,
      titulo: '1984',
      autor: 'George Orwell',
      nota: 4,
      status: 'Quero ler'
    },

    {
      id: 3,
      titulo: 'Dom Casmurro',
      autor: 'Machado de Assis',
      nota: 5,
      status: 'Lendo'
    }
  ]
});

  useEffect(() => {
    localStorage.setItem(
      'livros',
      JSON.stringify(livros)
    );
  }, [livros]);

  function adicionarLivro(novoLivro) {
    setLivros(livrosAtuais => [
      ...livrosAtuais,
      novoLivro
    ]);
  }

  return (
    <Routes>
      <Route
        path="/"
        element={
          <Biblioteca
            livros={livros}
          />
        }
      />

      <Route
        path="/adicionar"
        element={
          <AdicionarLivro
            onAdicionar={adicionarLivro}
          />
        }
      />

      <Route
        path="/livro/:id"
        element={
          <DetalhesLivro
            livros={livros}
          />
        }
      />
    </Routes>
  );
}