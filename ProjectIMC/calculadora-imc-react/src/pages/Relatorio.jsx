import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';

export default function Relatorio() {
  const navigate = useNavigate();

  const [dados, setDados] = useState(null);

  useEffect(() => {
    const dadosSalvos =
      sessionStorage.getItem('dadosIMC');

    if (dadosSalvos) {
      setDados(JSON.parse(dadosSalvos));
    }
  }, []);

  if (!dados) {
    return (
      <main className="pagina">
        <section className="card">
          <h1>Relatório</h1>

          <p>
            Nenhum cálculo foi realizado.
          </p>

          <button
            className="botao botao-primario"
            onClick={() => navigate('/')}
          >
            Voltar
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="pagina">
      <section className="relatorio">
        <p className="subtitulo">
          Relatório
        </p>

        <h1>Resultado do IMC</h1>

        <div className="dados">
          <div>
            <span>Nome</span>
            <strong>{dados.nome || 'Não informado'}</strong>
          </div>

          <div>
            <span>Peso</span>
            <strong>{dados.peso} kg</strong>
          </div>

          <div>
            <span>Altura</span>
            <strong>{dados.altura} m</strong>
          </div>

          <div>
            <span>IMC</span>
            <strong>{dados.imc}</strong>
          </div>
        </div>

        <button
          className="botao botao-secundario"
          onClick={() => navigate(-1)}
        >
          Voltar
        </button>
      </section>
    </main>
  );
}