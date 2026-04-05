import { createNativeStackNavigator } from '@react-navigation/native-stack';

import HomeScreen from '../screens/HomeScreen';
import TelaCordas from '../screens/TelaCordas';
import TelaSopro from '../screens/TelaSopro';
import TelaPercussao from '../screens/TelaPercussao';

const Stack = createNativeStackNavigator();

export default function StackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#000', // fundo preto
        },
        headerTintColor: '#fff', // cor do texto e seta
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen name="Home" component={HomeScreen} options={{ title: '🎵 Instrumentos' }} />
      <Stack.Screen name="Cordas" component={TelaCordas} options={{ title: '🎻 Instrumentos de Corda' }} />
      <Stack.Screen name="Sopro" component={TelaSopro} options={{ title: '🎷 Instrumentos de Sopro' }} />
      <Stack.Screen name="Percussao" component={TelaPercussao} options={{ title: '🥁 Instrumentos de Percussão' }} />
    </Stack.Navigator>
  );
}