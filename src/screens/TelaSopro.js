import { View, Text, TouchableOpacity, ImageBackground, Image } from 'react-native';
import styles from '../styles/styles';

export default function TelaSopro({ navigation }) {
  return (
    <ImageBackground
      source={require('../../assets/sax.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.container}>
        <Text style={styles.title}>Instrumentos de Sopro</Text>

        <Text style={styles.text}>• Trompete</Text>
        <Text style={styles.text}>• Saxofone</Text>
        <Text style={styles.text}>• Flauta</Text>
        <Text style={styles.text}>• Fagote</Text>
        <Text style={styles.text}>• Gaita</Text>

        <Image
          source={require('../../assets/metal.png')}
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