import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View, touchableOpacity } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text>Calculadora</Text>
      <StatusBar style="auto" />

      <TextInput style={{ width: 300, height: 60, borderColor: 'gray', borderWidth: 1 }} />
     
             
      <touchableOpacity>
        <Text>7</Text>
      </touchableOpacity>
      <touchableOpacity>
        <Text>8</Text>
      </touchableOpacity>
      <touchableOpacity>
        <Text>9</Text>
      </touchableOpacity>
      <touchableOpacity>
        <Text>C</Text>
      </touchableOpacity>
      <touchableOpacity>
        <Text>4</Text>
      </touchableOpacity>
      <touchableOpacity>
        <Text>5</Text>
      </touchableOpacity>
      <touchableOpacity>
        <Text>6</Text>
      </touchableOpacity>
      <touchableOpacity>
        <Text>X</Text>
      </touchableOpacity>
      <touchableOpacity>
        <Text>1</Text>
      </touchableOpacity>
      <touchableOpacity>
        <Text>2</Text>
      </touchableOpacity>
      <touchableOpacity>
        <Text>3</Text>
      </touchableOpacity>
      <touchableOpacity>
        <Text>-</Text>
      </touchableOpacity>
      <touchableOpacity>
        <Text>0</Text>
      </touchableOpacity>
      <touchableOpacity>
        <Text>.</Text>
      </touchableOpacity>
      <touchableOpacity>
        <Text>=</Text>
      </touchableOpacity>
      <touchableOpacity>
        <Text>+</Text>
      </touchableOpacity>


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

