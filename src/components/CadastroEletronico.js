import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  Alert,
} from "react-native";

export default function CadastroEletronico({ navigation }) {
  const [nome, setNome] = useState("");
  const [tipo, setTipo] = useState("");
  const [estado, setEstado] = useState("");
  const [descricao, setDescricao] = useState("");
  const [local, setLocal] = useState("");

  const enviar = () => {
    if (!nome || !tipo || !estado || !descricao || !local) {
      Alert.alert("Preencha todos os campos!");
      return;
    }

    Alert.alert("Informações enviadas com sucesso!");
    navigation.navigate("TelaPrincipal");
  };

  return (
    <View style={styles.container}>
      
      
      <Image 
        source={require("../imagens/logo.png")} 
        style={styles.logo} 
      />

      
      <Text style={styles.title}>Destinar Eletrônico</Text>
      <Text style={styles.subtitle}>
        Informe os dados do item para reciclagem
      </Text>

      
      <TextInput
        style={styles.input}
        placeholder="Nome do dispositivo"
        placeholderTextColor="#999"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="Tipo (Notebook, Celular, etc.)"
        placeholderTextColor="#999"
        value={tipo}
        onChangeText={setTipo}
      />

      <TextInput
        style={styles.input}
        placeholder="Estado (Funcionando, Parcial, Quebrado)"
        placeholderTextColor="#999"
        value={estado}
        onChangeText={setEstado}
      />

      <TextInput
        style={[styles.input, { height: 80 }]}
        placeholder="Descrição do item"
        placeholderTextColor="#999"
        value={descricao}
        multiline
        onChangeText={setDescricao}
      />

      <TextInput
        style={styles.input}
        placeholder="Local para coleta / envio"
        placeholderTextColor="#999"
        value={local}
        onChangeText={setLocal}
      />

      
      <TouchableOpacity style={styles.button} onPress={enviar}>
        <Text style={styles.buttonText}>Enviar</Text>
      </TouchableOpacity>

      
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.link}>Voltar</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    paddingTop: 70,
  },

  logo: {
    width: 80,
    height: 80,
    marginBottom: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#0A5135",
    marginTop: 5,
  },

  subtitle: {
    textAlign: "center",
    color: "#555",
    fontSize: 14,
    marginTop: 4,
    marginBottom: 20,
  },

  input: {
    width: "85%",
    height: 45,
    backgroundColor: "#F7F7F7",
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 12,
    fontSize: 15,
    elevation: 2,
  },

  button: {
    width: "85%",
    backgroundColor: "#0C5C46",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  link: {
    color: "#0C5C46",
    fontSize: 14,
    marginTop: 12,
    textDecorationLine: "underline",
  },
});
