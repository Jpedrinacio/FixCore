import React, { useState, useCallback } from 'react';
import {
  Alert,
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  Image,
  TextInput,
} from 'react-native';


const Login = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const enviar = useCallback(() => {
    if (!email || !senha) {
      Alert.alert('Preencha todos os campos do formulário!');
      return;
    }

    
    Alert.alert('Login realizado com sucesso!');
  }, [email, senha]);

  return (
    <View style={styles.container}>

      <Image source={require('../imagens/logo.png')} style={styles.logo} />

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        placeholderTextColor="#999"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        placeholderTextColor="#999"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('TelaPrincipal')}>
        <Text style={styles.buttonText}>Entrar</Text>
      </TouchableOpacity>

      <View style={styles.linksContainer}>
        <TouchableOpacity>
          <Text style={styles.link}>Esqueci minha senha</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}>
          <Text style={styles.link}>Criar conta</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footerText}>
        Transformando eletrônicos descartados em novas oportunidades
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logo: {
    width: 300,
    height: 300,
    resizeMode: 'contain',
    marginBottom: 20,
  },
  input: {
    width: 300,
    height: 45,
    backgroundColor: '#f2f2f2',
    borderRadius: 5,
    paddingHorizontal: 10,
    marginBottom: 12,
    fontSize: 16,
  },
  button: {
    width: 100,
    height: 45,
    backgroundColor: '#004d40',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  linksContainer: {
    marginTop: 10,
    alignItems: 'center',
  },
  link: {
    color: '#004d40',
    fontSize: 14,
    marginTop: 5,
    textDecorationLine: 'underline',
  },
  footerText: {
    textAlign: 'center',
    fontSize: 13,
    color: '#555',
    marginTop: 30,
    paddingHorizontal: 20,
  },
});

export default Login;
