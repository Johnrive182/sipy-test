import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import React, {useEffect} from 'react';
import {ActivityIndicator, StyleSheet, Text, View} from 'react-native';
import {useAuth} from '../../shared/contexts';
import {colors} from '../../shared/theme';
import type {MainTabParamList, RootParamList} from '../../shared/types';
import {LoginScreen} from '../../features/auth';
import {
  ExploreScreen,
  FavoritesScreen,
  HomeScreen,
  ProductDetailScreen,
  ProfileScreen,
} from '../../features/products';

import {Icon} from '../../shared/components';

const RootStack = createNativeStackNavigator<RootParamList>();
const MainTab = createBottomTabNavigator<MainTabParamList>();

function TabIcon({name, color}: {name: string; color: string}) {
  return <Icon name={name} size={22} color={color} />;
}

function CartScreen() {
  return (
    <View style={styles.placeholder}>
      <Icon name="cart-outline" size={48} color="rgba(255, 255, 255, 0.4)" style={{marginBottom: 12}} />
      <Text style={styles.placeholderText}>Carrito próximamente</Text>
    </View>
  );
}

function MainTabNavigator() {
  return (
    <MainTab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarStyle: {
          backgroundColor: colors.white,
          borderTopColor: colors.border,
          height: 60,
          paddingBottom: 8,
          paddingTop: 4,
        },
        tabBarLabelStyle: {fontSize: 11, fontWeight: '600'},
      }}>
      <MainTab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Inicio',
          tabBarIcon: ({color}) => <TabIcon name="home-outline" color={color} />,
        }}
      />
      <MainTab.Screen
        name="ExploreTab"
        component={ExploreScreen}
        options={{
          tabBarLabel: 'Explorar',
          tabBarIcon: ({color}) => <TabIcon name="search-outline" color={color} />,
        }}
      />
      <MainTab.Screen
        name="FavoritesTab"
        component={FavoritesScreen}
        options={{
          tabBarLabel: 'Favoritos',
          tabBarIcon: ({color, focused}) => (
            <TabIcon name={focused ? 'heart' : 'heart-outline'} color={color} />
          ),
          tabBarActiveTintColor: '#EF4444',
        }}
      />
      <MainTab.Screen
        name="CartTab"
        component={CartScreen}
        options={{
          tabBarLabel: 'Carrito',
          tabBarIcon: ({color}) => <TabIcon name="cart-outline" color={color} />,
        }}
      />
      <MainTab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Perfil',
          tabBarIcon: ({color}) => <TabIcon name="person-outline" color={color} />,
        }}
      />
    </MainTab.Navigator>
  );
}

function SplashScreen() {
  return (
    <View style={styles.splash}>
      <ActivityIndicator size="large" color={colors.white} />
    </View>
  );
}

export function AppNavigator() {
  const {isAuthenticated, isRestoringSession, restoreSession} = useAuth();

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  if (isRestoringSession) {
    return <SplashScreen />;
  }

  return (
    <NavigationContainer>
      <RootStack.Navigator screenOptions={{headerShown: false}}>
        {isAuthenticated ? (
          <>
            <RootStack.Screen name="Main" component={MainTabNavigator} />
            <RootStack.Screen
              name="ProductDetail"
              component={ProductDetailScreen}
            />
          </>
        ) : (
          <RootStack.Screen name="Login" component={LoginScreen} />
        )}
      </RootStack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  placeholderEmoji: {fontSize: 48, marginBottom: 12},
  placeholderText: {fontSize: 16, color: colors.textSecondary},
});
