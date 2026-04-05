import { View, Text, TouchableOpacity, ImageBackground, Image } from 'react-native';
import styles from '../styles/styles';

export default function TelaPercussao({ navigation }) {
  return (
    <ImageBackground
      source={require('../../assets/percussion.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <Text style={styles.title}>Instrumentos de Percussão</Text>

        <Text style={styles.text}>• Bateria</Text>
        <Text style={styles.text}>• Tambor</Text>
        <Text style={styles.text}>• Pandeiro</Text>
        <Text style={styles.text}>• Berimbau</Text>
        <Text style={styles.text}>• Marimba</Text>

        <Image
          source={require('../../assets/percuss.png')}
          style={styles.image}
        />

        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.buttonText}>Voltar</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}