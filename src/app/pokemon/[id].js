import { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  ActivityIndicator,
  Pressable,
  StyleSheet,
} from 'react-native';

import { Stack, useLocalSearchParams } from 'expo-router';

import {
  formatarNumero,
  formatarNome,
  urlArte,
} from '../../utils/formatar';

import tipos from '../../utils/tipos';
import { carregarFavoritos, salvarFavoritos } from '../../storage/favoritos';
const nomesStats = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defesa',
  'special-attack': 'Atq. Esp.',
  'special-defense': 'Def. Esp.',
  speed: 'Velocidade',
};

export default function Detalhes() {
  const { id, nome } = useLocalSearchParams();

  const [detalhes, setDetalhes] = useState(null);
  const [erro, setErro] = useState(false);
  const [ehFavorito, setEhFavorito] = useState(false);
  useEffect(() => {
    async function carregarDetalhes() {
      try {
        const resposta = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${id}`
        );

        const dados = await resposta.json();

        setDetalhes(dados);
      } catch (e) {
        setErro(true);
      }
    }

    carregarDetalhes();
  }, [id]);
  useEffect(() => {
async function verificarFavorito() {
const lista = await carregarFavoritos();
const encontrado = lista.some((pokemon) => pokemon.id === Number(id));
setEhFavorito(encontrado);
}
verificarFavorito();
}, [id]);
useEffect(() => {
  async function verificarFavorito() {
    const lista = await carregarFavoritos();

    const encontrado = lista.some(
      (pokemon) => pokemon.id === Number(id)
    );

    setEhFavorito(encontrado);
  }

  verificarFavorito();
}, [id]);

async function alternarFavorito() {
  const lista = await carregarFavoritos();

  let novaLista;

  if (ehFavorito) {
    novaLista = lista.filter(
      (pokemon) => pokemon.id !== Number(id)
    );
  } else {
    novaLista = [
      ...lista,
      { id: Number(id), nome: nome },
    ];
  }

  await salvarFavoritos(novaLista);

  setEhFavorito(!ehFavorito);
}
  if (erro) {
    return (
      <View style={styles.centro}>
        <Stack.Screen
          options={{ title: formatarNome(nome) }}
        />

        <Text>
          Não foi possível carregar os detalhes. 😕
        </Text>
      </View>
    );
  }

  if (detalhes === null) {
    return (
      <View style={styles.centro}>
        <Stack.Screen
          options={{ title: formatarNome(nome) }}
        />

        <ActivityIndicator
          size="large"
          color="#E3350D"
        />
      </View>
    );
  }

  const tipoPrincipal = detalhes.types[0].type.name;
  const corFundo = tipos[tipoPrincipal].cor;

  const alturaMetros = detalhes.height / 10;
  const pesoKg = detalhes.weight / 10;

  return (
    <ScrollView style={{ backgroundColor: corFundo }}>
      <Stack.Screen
        options={{
          title: formatarNome(nome),
          headerStyle: {
            backgroundColor: corFundo,
          },
        }}
      />

      <View style={styles.topo}>
        <Image
          source={{ uri: urlArte(id) }}
          style={styles.imagem}
        />
      </View>

      <View style={styles.painel}>
        <Text style={styles.numero}>
          {formatarNumero(id)}
        </Text>

        <Text style={styles.nome}>
          {formatarNome(nome)}
        </Text>
<Pressable
  style={[
    styles.botaoFavorito,
    ehFavorito && { backgroundColor: corFundo },
  ]}
  onPress={alternarFavorito}
>
  <Text
    style={[
      styles.textoFavorito,
      ehFavorito && { color: '#FFFFFF' },
    ]}
  >
    {ehFavorito ? '★ Favorito' : '☆ Favoritar'}
  </Text>
</Pressable>
        <View style={styles.linhaTipos}>
          {detalhes.types.map((item) => (
            <Text
              key={item.type.name}
              style={[
                styles.etiqueta,
                {
                  backgroundColor: tipos[item.type.name].cor,
                },
              ]}
            >
              {tipos[item.type.name].nome}
            </Text>
          ))}
        </View>

        <View style={styles.linhaMedidas}>
          <View style={styles.medida}>
            <Text style={styles.valorMedida}>
              {alturaMetros.toFixed(1)} m
            </Text>

            <Text style={styles.rotuloMedida}>
              Altura
            </Text>
          </View>

          <View style={styles.medida}>
            <Text style={styles.valorMedida}>
              {pesoKg.toFixed(1)} kg
            </Text>

            <Text style={styles.rotuloMedida}>
              Peso
            </Text>
          </View>
        </View>

        <Text style={styles.titulo}>
          Atributos
        </Text>

        {detalhes.stats.map((item) => (
          <View
            key={item.stat.name}
            style={styles.linhaStat}
          >
            <Text style={styles.nomeStat}>
              {nomesStats[item.stat.name]}
            </Text>

            <Text style={styles.valorStat}>
              {item.base_stat}
            </Text>

            <View style={styles.barraFundo}>
              <View
                style={[
                  styles.barra,
                  {
                    width: `${(item.base_stat / 255) * 100}%`,
                    backgroundColor: corFundo,
                  },
                ]}
              />
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centro: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },

  topo: {
    alignItems: 'center',
    paddingTop: 16,
  },

  imagem: {
    width: 220,
    height: 220,
  },

  painel: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    padding: 24,
    marginTop: -24,
    minHeight: 500,
  },

  numero: {
    fontSize: 16,
    color: '#888888',
    textAlign: 'center',
  },

  nome: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#333333',
    textAlign: 'center',
  },
botaoFavorito: {
  alignSelf: 'center',
  marginTop: 12,
  paddingHorizontal: 20,
  paddingVertical: 8,
  borderRadius: 20,
  borderWidth: 2,
  borderColor: '#DDDDDD',
},

textoFavorito: {
  fontSize: 16,
  fontWeight: 'bold',
  color: '#555555',
},
  linhaTipos: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 12,
  },

  etiqueta: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    paddingHorizontal: 14,
    paddingVertical: 4,
    borderRadius: 12,
    marginHorizontal: 4,
    overflow: 'hidden',
  },

  linhaMedidas: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 12,
  },

  medida: {
    alignItems: 'center',
  },

  valorMedida: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
  },

  rotuloMedida: {
    fontSize: 13,
    color: '#888888',
  },

  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 8,
    color: '#333333',
  },

  linhaStat: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 4,
  },

  nomeStat: {
    width: 90,
    color: '#555555',
  },

  valorStat: {
    width: 36,
    fontWeight: 'bold',
    textAlign: 'right',
    marginRight: 8,
    color: '#333333',
  },

  barraFundo: {
    flex: 1,
    height: 8,
    backgroundColor: '#EEEEEE',
    borderRadius: 4,
  },

  barra: {
    height: 8,
    borderRadius: 4,
  },
});