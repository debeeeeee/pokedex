export function formatarNumero(id) {
  return '#' + String(id).padStart(3, '0');
}

export function formatarNome(nome) {
  return nome.charAt(0).toUpperCase() + nome.slice(1);
}

export function urlImagem(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`;
}

export function urlArte(id) {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}