import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { View, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../constants/colors';
import { moderateScale, verticalScale } from '../utils/responsive';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Screens
import PlanningScreen from '../screens/PlanningScreen';
import TasksScreen from '../screens/TasksScreen';
import StatsScreen from '../screens/StatsScreen';
import FocusScreen from '../screens/FocusScreen';
import SettingsScreen from '../screens/SettingsScreen';

const Tab = createBottomTabNavigator();

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerShown: false,
                    tabBarShowLabel: false, // Cleaner look
                    tabBarIcon: ({ focused, color, size }) => {
                        let iconName;

                        if (route.name === 'Planning') {
                            iconName = focused ? 'calendar' : 'calendar-outline';
                        } else if (route.name === 'Tasks') {
                            iconName = focused ? 'list' : 'list-outline';
                        } else if (route.name === 'Stats') {
                            iconName = focused ? 'bar-chart' : 'bar-chart-outline';
                        } else if (route.name === 'Focus') {
                            iconName = focused ? 'hourglass' : 'hourglass-outline';
                        } else if (route.name === 'Settings') {
                            iconName = focused ? 'settings' : 'settings-outline';
                        }

                        // Standard Icon Return
                        return <Ionicons name={iconName} size={size} color={color} />;
                    },
                    tabBarActiveTintColor: COLORS.primary,
                    tabBarInactiveTintColor: COLORS.textSecondary,
                    tabBarStyle: {
                        backgroundColor: COLORS.card,
                        borderTopColor: COLORS.border,
                        borderTopWidth: 1,
                        elevation: 8,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: -2 },
                        shadowOpacity: 0.1,
                        shadowRadius: 4,
                        paddingTop: 8, // Space for icons
                        height: Platform.OS === 'ios' ? 85 : 60, // Standard heights
                        paddingBottom: Platform.OS === 'ios' ? 25 : 8,
                    },
                })}
            >
                <Tab.Screen name="Planning" component={PlanningScreen} />
                <Tab.Screen name="Tasks" component={TasksScreen} />
                <Tab.Screen name="Stats" component={StatsScreen} />
                <Tab.Screen name="Focus" component={FocusScreen} />
                <Tab.Screen name="Settings" component={SettingsScreen} />
            </Tab.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
