import React, { useState, useMemo } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, FONTS } from '../constants/colors';
import { useAppStore } from '../store/useAppStore';
import TaskListItem from '../components/TaskListItem';
import EditItemModal from '../components/EditItemModal';
import { Ionicons } from '@expo/vector-icons';
import { moderateScale } from '../utils/responsive';
import { isSameDay, isBefore, startOfDay } from 'date-fns';

const FILTERS = ['All', 'Today', 'Overdue', 'High Priority'];

const TasksScreen = () => {
    const tasks = useAppStore(state => state.tasks);
    const addTask = useAppStore(state => state.addTask);
    const updateTask = useAppStore(state => state.updateTask);
    const deleteTask = useAppStore(state => state.deleteTask);
    const toggleTaskCompletion = useAppStore(state => state.toggleTaskCompletion);

    const [activeFilter, setActiveFilter] = useState('All');
    const [modalVisible, setModalVisible] = useState(false);
    const [editingItem, setEditingItem] = useState(null);

    // Derived Data & Filtering
    const filteredTasks = useMemo(() => {
        const today = new Date();
        const startToday = startOfDay(today);

        let result = [...tasks];

        // Default sort: Incomplete first, then by Date
        result.sort((a, b) => {
            if (a.isCompleted === b.isCompleted) {
                return new Date(a.date) - new Date(b.date);
            }
            return a.isCompleted ? 1 : -1;
        });

        switch (activeFilter) {
            case 'Today':
                return result.filter(t => isSameDay(new Date(t.date), today));
            case 'Overdue':
                return result.filter(t => !t.isCompleted && isBefore(new Date(t.date), startToday));
            case 'High Priority':
                return result.filter(t => t.priority === 'high');
            case 'All':
            default:
                return result;
        }
    }, [tasks, activeFilter]);

    // Stats
    const stats = useMemo(() => {
        const today = new Date();
        const startToday = startOfDay(today);

        return {
            total: tasks.length,
            completed: tasks.filter(t => t.isCompleted).length,
            overdue: tasks.filter(t => !t.isCompleted && isBefore(new Date(t.date), startToday)).length,
        };
    }, [tasks]);

    // Handlers
    const handleAddNew = () => {
        setEditingItem(null);
        setModalVisible(true);
    };

    const handleEdit = (task) => {
        setEditingItem(task);
        setModalVisible(true);
    };

    const handleSave = (data) => {
        if (data.id) {
            updateTask(data.id, data);
        } else {
            addTask(data);
        }
    };

    const handleDelete = (item) => {
        deleteTask(item.id);
        setModalVisible(false);
    };

    const renderFilterTab = (filter) => (
        <TouchableOpacity
            key={filter}
            style={[
                styles.filterTab,
                activeFilter === filter && styles.activeFilterTab
            ]}
            onPress={() => setActiveFilter(filter)}
        >
            <Text style={[
                styles.filterText,
                activeFilter === filter && styles.activeFilterText
            ]}>
                {filter}
            </Text>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
            {/* Header / Stats */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Tasks</Text>
                <View style={styles.statsRow}>
                    <View style={styles.statItem}>
                        <Text style={styles.statValue}>{stats.total}</Text>
                        <Text style={styles.statLabel}>Total</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.statItem}>
                        <Text style={[styles.statValue, { color: COLORS.secondary }]}>{stats.completed}</Text>
                        <Text style={styles.statLabel}>Done</Text>
                    </View>
                    <View style={styles.divider} />
                    <View style={styles.statItem}>
                        <Text style={[styles.statValue, { color: stats.overdue > 0 ? COLORS.danger : COLORS.text }]}>
                            {stats.overdue}
                        </Text>
                        <Text style={styles.statLabel}>Overdue</Text>
                    </View>
                </View>
            </View>

            {/* Filters */}
            <View style={styles.filterContainer}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterContent}>
                    {FILTERS.map(renderFilterTab)}
                </ScrollView>
            </View>

            {/* List */}
            <FlatList
                data={filteredTasks}
                keyExtractor={item => item.id}
                renderItem={({ item }) => (
                    <TaskListItem
                        task={item}
                        onPress={() => handleEdit(item)}
                        onToggle={() => toggleTaskCompletion(item.id)}
                    />
                )}
                contentContainerStyle={styles.listContent}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Ionicons name="checkmark-done-circle-outline" size={moderateScale(64)} color={COLORS.border} />
                        <Text style={styles.emptyText}>No tasks found</Text>
                    </View>
                }
            />

            {/* FAB */}
            <TouchableOpacity style={styles.fab} onPress={handleAddNew} activeOpacity={0.8}>
                <Ionicons name="add" size={moderateScale(32)} color="white" />
            </TouchableOpacity>

            <EditItemModal
                visible={modalVisible}
                onClose={() => setModalVisible(false)}
                item={editingItem}
                onSave={handleSave}
                onDelete={handleDelete}
                // Force type to 'task' when creating from this screen if needed, 
                // but EditItemModal handles default type usually. 
                // We'll trust the modal or add a prop if we want to lock it to Task.
                defaultType="task"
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
        padding: moderateScale(20),
        backgroundColor: COLORS.card,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    headerTitle: {
        ...FONTS.h1,
        color: COLORS.text,
        marginBottom: moderateScale(16),
    },
    statsRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'flex-start',
    },
    statItem: {
        alignItems: 'flex-start', // Left align
        marginRight: moderateScale(24),
    },
    statValue: {
        fontSize: moderateScale(20),
        fontWeight: '700',
        color: COLORS.text,
    },
    statLabel: {
        fontSize: moderateScale(12),
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    divider: {
        width: 1,
        height: '80%',
        backgroundColor: COLORS.border,
        marginRight: moderateScale(24),
    },
    filterContainer: {
        paddingVertical: moderateScale(12),
    },
    filterContent: {
        paddingHorizontal: moderateScale(16),
    },
    filterTab: {
        paddingHorizontal: moderateScale(16),
        paddingVertical: moderateScale(8),
        borderRadius: moderateScale(20),
        backgroundColor: COLORS.card,
        borderWidth: 1,
        borderColor: COLORS.border,
        marginRight: moderateScale(8),
    },
    activeFilterTab: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primary,
    },
    filterText: {
        fontSize: moderateScale(14),
        fontWeight: '600',
        color: COLORS.textSecondary,
    },
    activeFilterText: {
        color: 'white',
    },
    listContent: {
        padding: moderateScale(16),
        paddingBottom: moderateScale(100), // Standard FAB space
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: moderateScale(60),
    },
    emptyText: {
        marginTop: moderateScale(16),
        fontSize: moderateScale(16),
        color: COLORS.textSecondary,
    },
    fab: {
        position: 'absolute',
        bottom: moderateScale(24),
        right: moderateScale(24),
        backgroundColor: COLORS.secondary, // Pink FAB
        width: moderateScale(64),
        height: moderateScale(64),
        borderRadius: moderateScale(32),
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 8,
        shadowColor: COLORS.secondary,
        shadowOffset: { width: 0, height: moderateScale(8) },
        shadowOpacity: 0.4,
        shadowRadius: moderateScale(12),
    },
});

export default TasksScreen;
