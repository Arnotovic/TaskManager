import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, FONTS } from '../constants/colors';
import Timeline from '../components/Timeline';
import { useAppStore } from '../store/useAppStore';
import { formatDate } from '../utils/dateUtils';
import { Ionicons } from '@expo/vector-icons';
import { addDays, subDays } from 'date-fns';
import EditItemModal from '../components/EditItemModal';
import { registerForPushNotificationsAsync } from '../services/NotificationService';
import DailySummary from '../components/DailySummary';

const PlanningScreen = () => {
    const [currentDate, setCurrentDate] = useState(new Date());

    // Store
    const getItemsForDate = useAppStore(state => state.getItemsForDate);
    const toggleTaskCompletion = useAppStore(state => state.toggleTaskCompletion);
    const addTask = useAppStore(state => state.addTask);
    const updateTask = useAppStore(state => state.updateTask);
    const deleteTask = useAppStore(state => state.deleteTask);

    const addEvent = useAppStore(state => state.addEvent);
    const updateEvent = useAppStore(state => state.updateEvent);
    const deleteEvent = useAppStore(state => state.deleteEvent);

    const rescheduleOverdueTasks = useAppStore(state => state.rescheduleOverdueTasks);

    const items = getItemsForDate(currentDate);

    useEffect(() => {
        rescheduleOverdueTasks();
        registerForPushNotificationsAsync();
    }, []);

    const handlePrevDay = () => setCurrentDate(subDays(currentDate, 1));
    const handleNextDay = () => setCurrentDate(addDays(currentDate, 1));

    // Modal State
    const [modalVisible, setModalVisible] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    const handleEditItem = (item) => {
        setEditingItem(item);
        setModalVisible(true);
    };

    const handleAdd = () => {
        setEditingItem(null);
        setModalVisible(true);
    };

    const handleSaveItem = (data) => {
        if (data.type === 'task') {
            if (data.id) {
                updateTask(data.id, data);
            } else {
                addTask(data);
            }
        } else {
            if (data.id) {
                updateEvent(data.id, data);
            } else {
                addEvent(data);
            }
        }
    };

    const handleDeleteItem = (item) => {
        if (item.type === 'task') {
            deleteTask(item.id);
        } else {
            deleteEvent(item.id);
        }
        setModalVisible(false);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            <View style={styles.header}>
                <TouchableOpacity onPress={handlePrevDay} style={styles.navButton}>
                    <Ionicons name="chevron-back" size={24} color={COLORS.primary} />
                </TouchableOpacity>

                <View style={styles.dateContainer}>
                    <Text style={styles.dateText}>{formatDate(currentDate)}</Text>
                </View>

                <TouchableOpacity onPress={handleNextDay} style={styles.navButton}>
                    <Ionicons name="chevron-forward" size={24} color={COLORS.primary} />
                </TouchableOpacity>
            </View>

            <DailySummary items={items} />

            <Timeline
                items={items}
                onEditItem={handleEditItem}
                onToggleTask={toggleTaskCompletion}
            />

            <TouchableOpacity style={styles.fab} onPress={handleAdd} activeOpacity={0.8}>
                <Ionicons name="add" size={32} color="white" />
            </TouchableOpacity>

            <EditItemModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                item={editingItem}
                onSave={handleSaveItem}
                onDelete={handleDeleteItem}
            />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        backgroundColor: COLORS.card,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
        // Modern shadow
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 5,
        elevation: 3,
        zIndex: 10,
    },
    navButton: {
        padding: 8,
        borderRadius: 20,
        backgroundColor: COLORS.background,
    },
    dateContainer: {
        alignItems: 'center',
    },
    dateText: {
        fontSize: 18,
        fontWeight: '700',
        color: COLORS.text,
        letterSpacing: 0.5,
    },
    fab: {
        position: 'absolute',
        bottom: 24,
        right: 24,
        backgroundColor: COLORS.primary,
        width: 56,
        height: 56,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        // Stronger shadow for FAB
        elevation: 6,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
    },
});

export default PlanningScreen;
