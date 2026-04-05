import { View, Text, TouchableOpacity, ImageBackground, Image } from 'react-native';
import styles from '../styles/styles';

export default function TelaCordas({ navigation }) {
  return (
    <ImageBackground
      source={require('../../assets/guitar.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <Text style={styles.title}>Instrumentos de Cordas</Text>

        <Text style={styles.text}>• Violão</Text>
        <Text style={styles.text}>• Guitarra</Text>
        <Text style={styles.text}>• Violino</Text>
        <Text style={styles.text}>• Alaúde</Text>
        <Text style={styles.text}>• Harpa</Text>

        <Image
          source={require('../../assets/strings.png')}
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