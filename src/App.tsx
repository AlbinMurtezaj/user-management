import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import HomeScreen from './screens/HomeScreen';
import DetailsScreen from './screens/DetailsScreen';
import AddUserScreen from './screens/AddUserScreen';
import EditUserScreen from './screens/EditUserScreen';
import { StatusBar } from 'expo-status-bar';

const Stack = createNativeStackNavigator();

const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: '#fff' },
};

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer theme={navTheme}>
        <StatusBar style="dark" />
        <Stack.Navigator>
          <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Users' }} />
          <Stack.Screen name="Details" component={DetailsScreen} options={{ title: 'Details' }} />
          <Stack.Screen name="AddUser" component={AddUserScreen} options={{ title: 'Add User' }} />
          <Stack.Screen name="EditUser" component={EditUserScreen} options={{ title: 'Edit User' }} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
