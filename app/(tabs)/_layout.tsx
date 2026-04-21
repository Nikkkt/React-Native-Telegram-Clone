import '../../global.css';

import { Ionicons } from '@expo/vector-icons';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { withLayoutContext } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Animated, Text, TouchableOpacity, View } from 'react-native';

const MaterialTopTabs = createMaterialTopTabNavigator();
const SwipeTabs = withLayoutContext(MaterialTopTabs.Navigator);

// Our custom bouncy icon component (Super fast version!)
function AnimatedTabIcon({ iconName, focused, color }: { iconName: any, focused: boolean, color: string }) {
  const scale = useRef(new Animated.Value(focused ? 1 : 0.5)).current;
  const opacity = useRef(new Animated.Value(focused ? 1 : 0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(scale, {
        toValue: focused ? 1 : 0.5,
        friction: 5,
        tension: 250,
        useNativeDriver: true
      }),
      Animated.timing(opacity, {
        toValue: focused ? 1 : 0,
        duration: 50,
        useNativeDriver: true
      })
    ]).start();
  }, [focused]);

  return (
    <View className="w-16 h-8 items-center justify-center">
      <Animated.View
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(42, 171, 238, 0.2)',
          borderRadius: 999,
          opacity: opacity,
          transform: [{ scale: scale }]
        }}
      />
      <Ionicons name={iconName} size={24} color={color} />
    </View>
  );
}

export default function TabLayout() {
  return (
    <SwipeTabs
      tabBarPosition="bottom"
      screenOptions={{
        swipeEnabled: true,
      }}
      tabBar={({ state, navigation }) => (
        <View className="flex-row bg-[#1c1c1d] h-[70px] pb-2 items-center" style={{ elevation: 10 }}>
          {state.routes.map((route, index) => {
            const focused = state.index === index;
            const color = focused ? '#2AABEE' : '#8e8e93';

            let iconName: any = "help";
            let label = "";

            // Map both the icon AND the text label
            if (route.name === 'index') { iconName = focused ? "chatbubbles" : "chatbubbles-outline"; label = "Chats"; }
            if (route.name === 'contacts') { iconName = focused ? "people" : "people-outline"; label = "Contacts"; }
            if (route.name === 'settings') { iconName = focused ? "settings" : "settings-outline"; label = "Settings"; }
            if (route.name === 'profile') { iconName = focused ? "person" : "person-outline"; label = "Profile"; }

            const onPress = () => {
              const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
              if (!focused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            };

            return (
              <TouchableOpacity key={route.key} onPress={onPress} className="flex-1 items-center justify-center pt-1">
                <AnimatedTabIcon iconName={iconName} focused={focused} color={color} />
                <Text style={{ color: color, fontSize: 11, fontWeight: '500', marginTop: 4 }}>
                  {label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    >
      <SwipeTabs.Screen name="index" />
      <SwipeTabs.Screen name="contacts" />
      <SwipeTabs.Screen name="settings" />
      <SwipeTabs.Screen name="profile" />
    </SwipeTabs>
  );
}