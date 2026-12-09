import { useState, useCallback } from 'react';

import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

import { router, useFocusEffect } from 'expo-router';

import PokemonCard from '../components/PokemonCard';
import { carregarFavoritos } from '../storage/favoritos';

export default function Favoritos() {
  const [favoritos, setFavoritos] = useState([]);

  useFocusEffect(
    useCallback(() => {
      async function carregar() {
        const lista = await carregarFavoritos();

        setFavoritos(lista);
      }

      carregar();
    }, [])
  );

  function abrirDetalhes(pokemon) {
    router.push({
      pathname: '/pokemon/[id]',
      params: {
        id: pokemon.id,
        nome: pokemon.nome,
      },
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.contador}>
        Você favoritou {favoritos.length} de 151 Pokémon
      </Text>

      <FlatList
        data={favoritos}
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
            Você ainda não favoritou nenhum Pokémon.
            {'\n'}
            Toque na ⭐ na tela de detalhes!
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

  contador: {
    textAlign: 'center',
    marginTop: 12,
    fontSize: 15,
    color: '#555555',
  },

  lista: {
    padding: 6,
  },

  vazio: {
    marginTop: 40,
    textAlign: 'center',
    fontSize: 16,
    color: '#888888',
    lineHeight: 24,
  },
});