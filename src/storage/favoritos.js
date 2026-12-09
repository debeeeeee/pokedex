import AsyncStorage from '@react-native-async-storage/async-storage';

const CHAVE = 'pokedex:favoritos';

export async function carregarFavoritos() {
  const texto = await AsyncStorage.getItem(CHAVE);

  if (texto === null) {
    return [];
  }

  return JSON.parse(texto);
}

export async function salvarFavoritos(lista) {
  const texto = JSON.stringify(lista);

  await AsyncStorage.setItem(CHAVE, texto);
}