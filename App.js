import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Rede from './componentes/Fetch';
// importando o Fetch nomeada como Rede.


export default function App() {
  return (
    <View style={styles.container}>
      <Text>Nesta tela será renderizada as imagens</Text>
      <Rede/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
