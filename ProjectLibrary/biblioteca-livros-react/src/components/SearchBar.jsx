export default function SearchBar({
  value,
  onChange
}) {
  return (
    <input
      className="search"
      type="text"
      value={value}
      onChange={event =>
        onChange(event.target.value)
      }
      placeholder="Pesquisar livro..."
    />
  );
}