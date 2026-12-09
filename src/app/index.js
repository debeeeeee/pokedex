import { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  Pressable,
  StyleSheet,
} from 'react-native';

import { router } from 'expo-router';
import PokemonCard from '../components/PokemonCard';

export default function Index() {
  const [pokemons, setPokemons] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(false);
  const [busca, setBusca] = useState('');

  async function carregarPokemons() {
    setCarregando(true);
    setErro(false);

    try {
      const resposta = await fetch(
        'https://pokeapi.co/api/v2/pokemon?limit=151'
      );

      const dados = await resposta.json();

      const lista = dados.results.map((item, indice) => ({
        id: indice + 1,
        nome: item.name,
      }));

      setPokemons(lista);
    } catch (e) {
      setErro(true);
    } finally {
      setCarregando(false);
    }
  }

  useEffect(() => {
    carregarPokemons();
  }, []);

  const textoBusca = busca.trim().toLowerCase();

  const pokemonsFiltrados = pokemons.filter((pokemon) => {
    const nomeCombina = pokemon.nome.includes(textoBusca);
    const numeroCombina = String(pokemon.id) === textoBusca;

    return nomeCombina || numeroCombina;
  });

  function abrirDetalhes(pokemon) {
    router.push({
      pathname: '/pokemon/[id]',
      params: {
        id: pokemon.id,
        nome: pokemon.nome,
      },
    });
  }

  if (carregando) {
    return (
      <View style={styles.centro}>
        <ActivityIndicator size="large" color="#E3350D" />

        <Text style={styles.mensagem}>
          Carregando Pokémon...
        </Text>
      </View>
    );
  }

  if (erro) {
    return (
      <View style={styles.centro}>
        <Text style={styles.mensagem}>
          Não foi possível carregar a lista. 😕
        </Text>

        <Pressable
          style={styles.botao}
          onPress={carregarPokemons}
        >
          <Text style={styles.textoBotao}>
            Tentar novamente
          </Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.campoBusca}
        placeholder="Buscar por nome ou número..."
        value={busca}
        onChangeText={setBusca}
      />

      <FlatList
        data={pokemonsFiltrados}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <PokemonCard
            pokemon={item}
            aoPressionar={() => abrirDetalhes(item)}
          />
        )}
        numColumns={2}
        contentContainerStyle={styles.lista}
        ListEmptyComponent={
          <Text style={styles.vazio}>
            Nenhum Pokémon encontrado 😢
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },

  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F2F2F2',
  },

  mensagem: {
    marginTop: 12,
    fontSize: 16,
    color: '#555555',
  },

  botao: {
    marginTop: 16,
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: '#E3350D',
    borderRadius: 24,
  },

  textoBotao: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },

  campoBusca: {
    margin: 12,
    marginBottom: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    fontSize: 16,
    elevation: 2,
  },

  lista: {
    padding: 6,
  },

  vazio: {
    marginTop: 40,
    textAlign: 'center',
    fontSize: 16,
    color: '#888888',
  },
});