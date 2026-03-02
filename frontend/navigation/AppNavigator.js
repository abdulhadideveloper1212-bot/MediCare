import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';

import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import TabNavigator from './TabNavigator';
import BookAppointmentScreen from '../screens/BookAppointmentScreen';
import UpcomingScreen from '../screens/UpcomingScreen';
import HistoryScreen from '../screens/HistoryScreen';
import RecordsScreen from '../screens/RecordsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import HelpScreen from '../screens/HelpScreen';

const Stack = createStackNavigator();

const AppNavigator = ({ isAuthenticated }) => {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
                animationEnabled: true,
                cardStyle: { backgroundColor: '#F4F8FB' }
            }}
        >
            {!isAuthenticated ? (
                <>
                    <Stack.Screen name="Welcome" component={WelcomeScreen} />
                    <Stack.Screen name="Login" component={LoginScreen} />
                    <Stack.Screen name="Signup" component={SignupScreen} />
                </>
            ) : (
                <>
                    {/* Main flow starts with TabNavigator */}
                    <Stack.Screen name="MainTabs" component={TabNavigator} />

                    {/* Screens that might be opened from any tab or dashboard */}
                    <Stack.Screen name="BookAppointment" component={BookAppointmentScreen} />
                    <Stack.Screen name="Upcoming" component={UpcomingScreen} />
                    <Stack.Screen name="History" component={HistoryScreen} />
                    <Stack.Screen name="Records" component={RecordsScreen} />
                    <Stack.Screen name="Profile" component={ProfileScreen} />
                    <Stack.Screen name="Help" component={HelpScreen} />
                </>
            )}
        </Stack.Navigator>
    );
};

export default AppNavigator;
