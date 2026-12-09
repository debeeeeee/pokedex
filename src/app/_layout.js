import { Text } from 'react-native';
import { Stack, Link } from 'expo-router';

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: '#E3350D',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="index"
        options={{
          title: 'Pokédex',
          headerRight: () => (
            <Link href="/favoritos">
              <Text
                style={{
                  color: '#FFFFFF',
                  fontSize: 16,
                }}
              >
                ⭐ Favoritos
              </Text>
            </Link>
          ),
        }}
      />

      <Stack.Screen
        name="pokemon/[id]"
        options={{ title: 'Detalhes' }}
      />

      <Stack.Screen
        name="favoritos"
        options={{ title: 'Meus Favoritos' }}
      />
    </Stack>
  );
}