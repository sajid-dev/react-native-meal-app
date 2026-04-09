import CategoryScreen from '@/screens/CategoryScreen';
import MealDetailScreen from '@/screens/MealDetailScreen';
import MealsOverviewScreen from '@/screens/MealsOverviewScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import FavoratesScreen from '../screens/FavoratesScreen';

import { Provider } from 'react-redux';
import store from '../store/redux/store';

import { createDrawerNavigator } from '@react-navigation/drawer';

const Drawer = createDrawerNavigator();
const Stack = createNativeStackNavigator();

const DrawerNavigator = () => {
  return (
    <Drawer.Navigator screenOptions={{
      headerStyle: { backgroundColor: '#351401' },
      headerTintColor: 'white',
      drawerContentStyle: { backgroundColor: '#351401' },
      drawerInactiveTintColor: 'white',
      drawerActiveTintColor: '#351401',
      drawerActiveBackgroundColor: '#e4baa1',
    }}>
      <Drawer.Screen name="MealsCategories" component={CategoryScreen} options={{ title: 'All Categories' }} />
      <Drawer.Screen name="Favorites" component={FavoratesScreen} options={{ title: 'Favorites' }} />
    </Drawer.Navigator>
  );
}


export default function RootLayout() {
  return (
    <>
      <StatusBar style='light' />
      <Provider store={store}>
        <Stack.Navigator screenOptions={{
          headerStyle: { backgroundColor: '#351401' },
          headerTintColor: 'white',
          contentStyle: { backgroundColor: '#3f2f25' },
        }}>
          <Stack.Screen name="MealsCategories" component={DrawerNavigator} options={{ headerShown: false }} />
          <Stack.Screen name="MealsOverview" component={MealsOverviewScreen} options={{ title: "Available Meals" }} />
          <Stack.Screen name="MealDetails" component={MealDetailScreen} options={{ title: "Meal Details" }} />
        </Stack.Navigator>
      </Provider>
    </>
  );
}
