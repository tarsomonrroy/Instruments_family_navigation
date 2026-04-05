import { View, Text, TouchableOpacity, ImageBackground } from 'react-native';
import styles from '../styles/styles';

export default function HomeScreen({ navigation }) {
  return (
    <ImageBackground
      source={require('../../assets/home.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <Text style={styles.title}>Famílias de Instrumentos</Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Cordas')}
        >
          <Text style={styles.buttonText}>Cordas</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Sopro')}
        >
          <Text style={styles.buttonText}>Sopro</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Percussao')}
        >
          <Text style={styles.buttonText}>Percussão</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}