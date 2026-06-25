import { StatusBar } from 'expo-status-bar';
import { TextComponent } from 'react-native';
import { StyleSheet, Text, TextInput, View, TouchableOpacity } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 30, color: 'white', fontWeight: 'bold' }}>Calculadora Simples</Text>
      <View style={{ flexDirection: 'row', marginTop: 20 }}>
      </View>

      <StatusBar style="auto" />

      <View style={{ flexDirection: 'row', marginTop: 20 }}>
        <TextInput style={{ width: 300, height: 100, borderColor: 'white', borderWidth: 5, backgroundColor: 'white', borderRadius: 10, textAlign: 'center', fontSize: 50, fontWeight: 'bold' }} />
      </View>

      <View style={{ flexDirection: 'row', color: 'white', marginTop: 50, flexWrap: 'wrap', width: 300, justifyContent: 'space-between' }}>
        <touchableOpacity style={{ backgroundColor: 'white', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 40, fontWeight: 'bold', color: 'black', textAlign: 'center', alignItems: 'center' }}>7</Text>
        </touchableOpacity>
        <touchableOpacity style={{ backgroundColor: 'white', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 40, fontWeight: 'bold', color: 'black', textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>8</Text>
        </touchableOpacity>
        <touchableOpacity style={{ backgroundColor: 'white', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 40, fontWeight: 'bold', color: 'black', textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>9</Text>
        </touchableOpacity>
        <touchableOpacity style={{ backgroundColor: 'red', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 40, fontWeight: 'bold', color: 'black', textAlign: 'center',  alignItems: 'center', justifyContent: 'center' }}>C</Text>
        </touchableOpacity>
      </View>

      <View style={{ flexDirection: 'row', marginTop: 20, flexWrap: 'wrap', width: 300, justifyContent: 'space-between' }}>
        <touchableOpacity style={{ backgroundColor: 'white', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 40, fontWeight: 'bold', color: 'black', textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>4</Text>
        </touchableOpacity>
        <touchableOpacity style={{ backgroundColor: 'white', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 40, fontWeight: 'bold', color: 'black', textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>5</Text>
        </touchableOpacity>
        <touchableOpacity style={{ backgroundColor: 'white', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 40, fontWeight: 'bold', color: 'black', textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>6</Text>
        </touchableOpacity>
        <touchableOpacity style={{ backgroundColor: 'white', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 40, fontWeight: 'bold', color: 'black', textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>X</Text>
        </touchableOpacity>

        <View style={{ flexDirection: 'row', marginTop: 20, flexWrap: 'wrap', width: 300, justifyContent: 'space-between' }}></View>
        <touchableOpacity style={{ backgroundColor: 'white', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 40, fontWeight: 'bold', color: 'black', textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>1</Text>
        </touchableOpacity>
        <touchableOpacity style={{ backgroundColor: 'white', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 40, fontWeight: 'bold', color: 'black', textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>2</Text>
        </touchableOpacity>
        <touchableOpacity style={{ backgroundColor: 'white', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 40, fontWeight: 'bold', color: 'black', textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>3</Text>
        </touchableOpacity>
        <touchableOpacity style={{ backgroundColor: 'white', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 40, fontWeight: 'bold', color: 'black', textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>-</Text>
        </touchableOpacity>

        <View style={{ flexDirection: 'row', marginTop: 20, flexWrap: 'wrap', width: 300, justifyContent: 'space-between' }}></View>
        <touchableOpacity style={{ backgroundColor: 'white', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 40, fontWeight: 'bold', color: 'black', textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>0</Text>
        </touchableOpacity>
        <touchableOpacity style={{ backgroundColor: 'white', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 40, fontWeight: 'bold', color: 'black', textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>.</Text>
        </touchableOpacity>
        <touchableOpacity style={{ backgroundColor: 'white', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 40, fontWeight: 'bold', color: 'black', textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>=</Text>
        </touchableOpacity>
        <touchableOpacity style={{ backgroundColor: 'white', width: 60, height: 60, borderRadius: 30, justifyContent: 'center', alignItems: 'center' }}>
          <Text style={{ fontSize: 40, fontWeight: 'bold', color: 'black', textAlign: 'center', alignItems: 'center', justifyContent: 'center' }}>+</Text>
        </touchableOpacity>

      </View>
    </View >
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#153575',
    alignItems: 'center',
    justifyContent: 'center',
  },
});



