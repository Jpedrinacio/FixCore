import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import { MaterialCommunityIcons, Feather } from "@expo/vector-icons";

export default function TelaPrincipal({ navigation }) {
  return (
    <View style={styles.container}>

      <Image
        source={require("../imagens/logo.png")}
        style={styles.logo}
      />

      <Text style={styles.title}>FixCore</Text>

      <Text style={styles.subtitle}>
        Transformando eletrônicos{'\n'}descartados em novas oportunidades
      </Text>

      
      <View style={styles.grid}>

        
        <TouchableOpacity 
          style={styles.card}
          onPress={() => navigation.navigate('CadastroEletronico')}
        >
          <MaterialCommunityIcons name="recycle" size={34} color="#068F8F" />
          <Text style={styles.cardLabel}>Reutilizar</Text>
        </TouchableOpacity>

       
        <TouchableOpacity 
          style={styles.card}
          onPress={() => navigation.navigate('CadastroEletronico')}
        >
          <Feather name="tool" size={34} color="#068F8F" />
          <Text style={styles.cardLabel}>Restaurar</Text>
        </TouchableOpacity>

        
        <TouchableOpacity 
          style={styles.card}
          onPress={() => navigation.navigate('CadastroEletronico')}
        >
          <Feather name="globe" size={34} color="#068F8F" />
          <Text style={styles.cardLabel}>Sustentabilidade</Text>
        </TouchableOpacity>

        
        <TouchableOpacity 
          style={styles.card}
          onPress={() => navigation.navigate('CadastroEletronico')}
        >
          <MaterialCommunityIcons name="package-variant" size={34} color="#068F8F" />
          <Text style={styles.cardLabel}>Doe ou Troque</Text>
        </TouchableOpacity>

      </View>

      
      <TouchableOpacity 
        style={styles.mainButton}
        onPress={() => navigation.navigate('CadastroEletronico')}
      >
        <Text style={styles.mainButtonText}>Quero Contribuir</Text>
      </TouchableOpacity>

      
      <View style={styles.footer}>
        <Text style={styles.footerLink}>Sobre</Text>
        <Text style={styles.footerLink}>Contato</Text>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.footerLink}>Minha conta</Text>
        </TouchableOpacity>
      </View>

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
    fontSize: 32,
    fontWeight: "bold",
    color: "#0A5135",
    marginTop: 5,
  },

  subtitle: {
    textAlign: "center",
    color: "#555",
    fontSize: 14,
    marginTop: 4,
    marginBottom: 30,
  },

  grid: {
    width: "85%",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "47%",
    height: 110,
    backgroundColor: "#F7F7F7",
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },

  cardLabel: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "500",
    color: "#333",
  },

  mainButton: {
    marginTop: 10,
    width: "85%",
    backgroundColor: "#0C5C46",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
  },

  mainButtonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },

  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "85%",
    position: "absolute",
    bottom: 30,
  },

  footerLink: {
    fontSize: 14,
    color: "#555",
  },
});
