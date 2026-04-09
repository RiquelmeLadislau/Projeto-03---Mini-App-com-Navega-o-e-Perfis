import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import Home from "../pages/Home";
import Perfil from "../pages/Perfil";
import Config from "../pages/config";

const Tab = createBottomTabNavigator();

export default function TabsNavigator({ route }) {
  const { user } = route.params;

  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: "#1E293B",
          borderTopWidth: 0,
        },
        tabBarActiveTintColor: "#38BDF8",
        tabBarInactiveTintColor: "#94A3B8",
      }}
    >
      <Tab.Screen name="Home" component={Home} initialParams={{ user }} />
      <Tab.Screen name="Perfil" component={Perfil} initialParams={{ user }} />
      <Tab.Screen name="Config" component={Config} initialParams={{ user }} />
    </Tab.Navigator>
  );
}