export default function ClassificacaoIMC({
  imc
}) {
  if (imc < 18.5) {
    return <p>Abaixo do peso</p>;
  }

  if (imc < 25) {
    return <p>Peso normal</p>;
  }

  if (imc < 30) {
    return <p>Sobrepeso</p>;
  }

  return <p>Obesidade</p>;
}