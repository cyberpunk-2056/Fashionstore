import React, { useEffect } from 'react';
import { Tabs } from 'expo-router';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold, Inter_800ExtraBold } from '@expo-google-fonts/inter';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { useBrandStore } from '../store/useBrandStore';
import { Colors, Typography } from '../constants/theme';

function TabIcon({ label, icon, focused }: { label: string; icon: string; focused: boolean }) {
  return (
    <View style={tabStyles.container}>
      <Text style={[tabStyles.icon, focused && tabStyles.iconActive]}>{icon}</Text>
      <Text style={[tabStyles.label, focused && tabStyles.labelActive]}>{label}</Text>
    </View>
  );
}

const tabStyles = StyleSheet.create({
  container: { alignItems: 'center', gap: 2 },
  icon: { fontSize: 22, opacity: 0.45 },
  iconActive: { opacity: 1 },
  label: {
    fontSize: 10,
    color: Colors.textMuted,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  labelActive: { color: Colors.accent },
});

export default function RootLayout() {
  const { hydrate, hasCompletedOnboarding, isHydrated } = useBrandStore();

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
    Inter_800ExtraBold,
  });

  useEffect(() => {
    hydrate();
  }, []);

  if (!fontsLoaded || !isHydrated) {
    return (
      <View style={{ flex: 1, backgroundColor: Colors.bg, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: Colors.accent, fontSize: 28, fontWeight: '800' }}>Fashion Finder</Text>
      </View>
    );
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <StatusBar style="light" />
        <Tabs
          screenOptions={{
            headerShown: false,
            tabBarStyle: {
              backgroundColor: Colors.bgSurface,
              borderTopColor: Colors.border,
              borderTopWidth: 1,
              height: Platform.OS === 'ios' ? 88 : 65,
              paddingBottom: Platform.OS === 'ios' ? 28 : 10,
              paddingTop: 10,
            },
            tabBarShowLabel: false,
          }}
          initialRouteName={hasCompletedOnboarding ? '(tabs)/map' : '(onboarding)/index'}
        >
          <Tabs.Screen
            name="(onboarding)/index"
            options={{
              href: hasCompletedOnboarding ? null : '/(onboarding)/index',
              tabBarStyle: { display: 'none' },
            }}
          />
          <Tabs.Screen
            name="(tabs)/map"
            options={{
              tabBarIcon: ({ focused }) => (
                <TabIcon label="Map" icon="🗺️" focused={focused} />
              ),
            }}
          />
          <Tabs.Screen
            name="(tabs)/brands"
            options={{
              tabBarIcon: ({ focused }) => (
                <TabIcon label="Brands" icon="🏷️" focused={focused} />
              ),
            }}
          />
        </Tabs>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
