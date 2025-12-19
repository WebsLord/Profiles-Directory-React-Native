// App.js

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Import screens (we will create them next).
// Ekranları içe aktar (birazdan oluşturacağız).
import ProfilesListScreen from './screens/ProfilesListScreen';
import ProfileDetailScreen from './screens/ProfileDetailScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        {/* Main list screen -> Ana liste ekranı */}
        <Stack.Screen 
          name="Profiles" 
          component={ProfilesListScreen} 
          options={{ title: 'Profiles Directory' }}
        />
        
        {/* Detail screen -> Detay ekranı */}
        <Stack.Screen 
          name="ProfileDetail" 
          component={ProfileDetailScreen} 
          options={{ title: 'Profile Details' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}