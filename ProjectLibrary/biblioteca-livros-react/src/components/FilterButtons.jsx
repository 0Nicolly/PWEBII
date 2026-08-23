export default function FilterButtons({
  filtro,
  onChange
}) {
  const filtros = [
    'Todos',
    'Lido',
    'Lendo',
    'Quero ler'
  ];

  return (
    <div className="filters">
      {filtros.map(opcao => (
        <button
          key={opcao}
          className={
            filtro === opcao
              ? 'filtro ativo'
              : 'filtro'
          }
          onClick={() => onChange(opcao)}
        >
          {opcao}
        </button>
      ))}
    </div>
  );
}