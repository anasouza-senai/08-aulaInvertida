import { NavigationContainer } from '@react-navigation/native';
import {Buildstrap} from 'react-native-buildstrap';
import HomeScreen from './Screens/HomeScreen';
import { enableScreens } from 'react-native-screens';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import sensorDHTScreen from './Screens/SensorDHTScreen';

enableScreens()
const Tab = createBottomTabNavigator()

export default function App() {

  return (
    <Buildstrap>
      <NavigationContainer>
     <Tab.Navigator screenOptions={{headerShown:false}}>
      <Tab.Screen name='Home' component={HomeScreen} />
      <Tab.Screen name='Sensor' component={sensorDHTScreen} />
     </Tab.Navigator>
      </NavigationContainer>
    </Buildstrap>
  );
}


