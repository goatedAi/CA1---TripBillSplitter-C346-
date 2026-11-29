import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Home from './Home.js';
import AddTrip from './AddTrip.js';
import Add from './Add.js';
import Edit from './Edit.js';
import Summary from './Summary.js';
import Members from './Members.js';

const Stack = createNativeStackNavigator();

const Navigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#1C2333' },
          headerTintColor: 'white',
          headerTitleStyle: { fontWeight: 'bold' },
        }}>
        <Stack.Screen name="Home" component={Home} options={{ title: 'Trip Bill Splitter' }} />
        <Stack.Screen name="AddTrip" component={AddTrip} options={{ title: 'Add Trip' }} />
        <Stack.Screen name="Add" component={Add} options={{ title: 'Add Expense' }} />
        <Stack.Screen name="Edit" component={Edit} options={{ title: 'Edit Expense' }} />
        <Stack.Screen name="Summary" component={Summary} options={{ title: 'Settle Up' }} />
        <Stack.Screen name="Members" component={Members} options={{ title: 'Members', headerBackVisible: false }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
