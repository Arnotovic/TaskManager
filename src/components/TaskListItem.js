import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../constants/colors';
import { formatTime, formatDate } from '../utils/dateUtils';
import { Ionicons } from '@expo/vector-icons';
import { moderateScale } from '../utils/responsive';

const TaskListItem = ({ task, onPress, onToggle }) => {
    return (
        <TouchableOpacity
            style={[
                styles.container,
                {
                    backgroundColor: task.isCompleted ? '#F3F4F6' : COLORS.task,
                    opacity: task.isCompleted ? 0.8 : 1,
                },
            ]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <View style={styles.row}>
                <TouchableOpacity onPress={onToggle} style={styles.checkbox} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
                    <Ionicons
                        name={task.isCompleted ? "checkmark-circle" : "ellipse-outline"} // Bubbly icons
                        size={moderateScale(24)}
                        color={task.isCompleted ? COLORS.success : COLORS.primary}
                    />
                </TouchableOpacity>

                <View style={styles.content}>
                    <Text
                        style={[
                            styles.title,
                            task.isCompleted && styles.completedText
                        ]}
                        numberOfLines={1}
                    >
                        {task.title}
                    </Text>
                    <View style={styles.metaContainer}>
                        <View style={styles.dateContainer}>
                            <Ionicons name="calendar-outline" size={moderateScale(12)} color={COLORS.textSecondary} />
                            <Text style={styles.metaText}>
                                {formatDate(new Date(task.date))} • {formatTime(task.date)}
                            </Text>
                        </View>
                        {task.priority === 'high' && (
                            <View style={styles.badge}>
                                <Text style={styles.badgeText}>High Priority</Text>
                            </View>
                        )}
                    </View>
                </View>

                <Ionicons name="chevron-forward" size={moderateScale(20)} color={COLORS.border} />
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        marginBottom: moderateScale(16),
        borderRadius: moderateScale(24), // Ultra rounded
        padding: moderateScale(18),
        backgroundColor: COLORS.card,
        // Playful Shadow
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: moderateScale(4) },
        shadowOpacity: 0.08,
        shadowRadius: moderateScale(12),
        elevation: 4,
        borderWidth: 1,
        borderColor: COLORS.border,
        transform: [{ scale: 1 }], // Prep for tap animation
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkbox: {
        marginRight: moderateScale(14),
        width: moderateScale(28),
        height: moderateScale(28),
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: moderateScale(14),
        backgroundColor: COLORS.background,
    },
    content: {
        flex: 1,
        marginRight: moderateScale(8),
    },
    title: {
        fontSize: moderateScale(16),
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: moderateScale(6),
        letterSpacing: -0.3,
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: COLORS.textSecondary,
        opacity: 0.6,
    },
    metaContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        flexWrap: 'wrap',
    },
    dateContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: moderateScale(12),
        backgroundColor: COLORS.background,
        paddingHorizontal: moderateScale(8),
        paddingVertical: moderateScale(4),
        borderRadius: moderateScale(12),
    },
    metaText: {
        fontSize: moderateScale(11),
        color: COLORS.textSecondary,
        marginLeft: moderateScale(4),
        fontWeight: '600',
    },
    badge: {
        backgroundColor: '#FFE5EC', // Soft Pink
        paddingHorizontal: moderateScale(10),
        paddingVertical: moderateScale(4),
        borderRadius: moderateScale(12),
        borderWidth: 1,
        borderColor: '#FDA4AF',
    },
    badgeText: {
        fontSize: moderateScale(11),
        color: COLORS.danger, // Bright Red/Pink
        fontWeight: '700',
    },
});

export default TaskListItem;
