// App.js
import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import cadastroTela from "./screens/cadastroTela";
import loginTela from "./screens/loginTela";
import sairTela from "./screens/sairTela";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Cadastro">
        <Stack.Screen name="Cadastro" component={cadastroTela} options={{ headerShown: false }}/>
        <Stack.Screen name="Login" component={loginTela} options={{ headerShown: false }}/>
        <Stack.Screen name="Sair" component={sairTela} options={{ headerShown: false }}/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
