import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, StyleSheet, Text, Platform } from 'react-native';
import { Home, Calendar, FileText, User } from 'lucide-react-native';
import { Colors, Shadows } from '../constants/Theme';
import { useTheme } from '../context/ThemeContext';

import HomeScreen from '../screens/HomeScreen';
import BookAppointmentScreen from '../screens/BookAppointmentScreen';
import RecordsScreen from '../screens/RecordsScreen';
import ProfileScreen from '../screens/ProfileScreen';

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
    const { colors, isDarkMode } = useTheme();

    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,
                tabBarShowLabel: true,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.textSecondary,
                tabBarStyle: [
                    styles.tabBar,
                    { backgroundColor: colors.cardBackground }
                ],
                tabBarLabelStyle: styles.tabBarLabel,
                tabBarIcon: ({ focused, color, size }) => {
                    let IconComponent;
                    if (route.name === 'Dashboard') IconComponent = Home;
                    else if (route.name === 'Appointments') IconComponent = Calendar;
                    else if (route.name === 'Records') IconComponent = FileText;
                    else if (route.name === 'Profile') IconComponent = User;

                    return (
                        <View style={[
                            styles.iconContainer,
                            focused && styles.activeIconContainer
                        ]}>
                            <IconComponent
                                size={focused ? 24 : 22}
                                color={color}
                                strokeWidth={focused ? 2.5 : 2}
                            />
                        </View>
                    );
                },
            })}
        >
            <Tab.Screen name="Dashboard" component={HomeScreen} />
            <Tab.Screen name="Appointments" component={BookAppointmentScreen} />
            <Tab.Screen name="Records" component={RecordsScreen} />
            <Tab.Screen name="Profile" component={ProfileScreen} />
        </Tab.Navigator>
    );
};

const styles = StyleSheet.create({
    tabBar: {
        position: 'absolute',
        bottom: 20,
        left: 20,
        right: 20,
        height: 70,
        borderRadius: 25,
        borderTopWidth: 0,
        ...Shadows.medium,
        paddingBottom: Platform.OS === 'ios' ? 20 : 10,
        paddingTop: 10,
    },
    tabBarLabel: {
        fontSize: 12,
        fontWeight: '600',
        marginBottom: 5,
    },
    iconContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        top: Platform.OS === 'ios' ? 10 : 0,
    },
    activeIconContainer: {
        // Option for active highlight background
    }
});

export default TabNavigator;
