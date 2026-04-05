import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },

  title: {
    fontSize: 24,
    color: '#FFFFFF',
    marginBottom: 20,
    fontWeight: 'bold',
  },

  text: {
    fontSize: 18,
    color: '#CCCCCC',
    marginBottom: 10,
  },

  button: {
    backgroundColor: '#ec8712',
    padding: 15,
    marginVertical: 10,
    borderRadius: 10,
    width: '80%',
    alignItems: 'center',
  },

  backButton: {
    backgroundColor: '#ec8712',
    padding: 15,
    marginVertical: 10,
    borderRadius: 10,
    width: '40%',
    alignItems: 'center',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
  },

  background: {
    flex: 1,
    width: '100%',
    height: '100%',
  },
  
  image: {
    width: 200,
    height: 150,
    marginTop: 20,
    marginBottom: 20,
    borderRadius: 10,
  },
});