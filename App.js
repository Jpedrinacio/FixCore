import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Login from './src/components/Login';
import Cadastro from './src/components/Cadastro';
import TelaPrincipal from './src/components/TelaPrincipal';
import CadastroEletronico from './src/components/CadastroEletronico';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        
        <Stack.Screen name="Login" component={Login} />
        <Stack.Screen name="Cadastro" component={Cadastro} />
        <Stack.Screen name="TelaPrincipal" component={TelaPrincipal} />
        <Stack.Screen name="CadastroEletronico" component={CadastroEletronico} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
