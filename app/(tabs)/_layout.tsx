import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import { Tabs } from 'expo-router';
import { Colors } from '@/constants/theme';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: Colors.forgeOrange,
        tabBarInactiveTintColor: Colors.steelLight,
        tabBarStyle: {
          backgroundColor: Colors.charcoalDeep,
          borderTopColor: Colors.glassBorder,
        },
      }}>
      <Tabs.Screen
        name="home"
        options={{
          title: 'Group',
          tabBarIcon: ({ color }) => <FontAwesome5 name="users" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: 'Map',
          tabBarIcon: ({ color }) => <FontAwesome5 name="map-marked-alt" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="itinerary"
        options={{
          title: 'The Path',
          tabBarIcon: ({ color }) => <FontAwesome5 name="route" size={20} color={color} />,
        }}
      />
      <Tabs.Screen
        name="games"
        options={{
          title: 'Games',
          tabBarIcon: ({ color }) => <FontAwesome5 name="dice" size={20} color={color} />,
        }}
      />
    </Tabs>
  );
}
