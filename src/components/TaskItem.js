import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../constants/colors';
import { formatTime } from '../utils/dateUtils';
import { Ionicons } from '@expo/vector-icons';

const TaskItem = ({ task, layout, onPress, onToggle }) => {
    const { top, height, width, left } = layout;

    return (
        <TouchableOpacity
            style={[
                styles.container,
                {
                    top,
                    height,
                    width,
                    left,
                    backgroundColor: task.isCompleted ? '#E0E0E0' : COLORS.task,
                },
            ]}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <View style={styles.row}>
                <TouchableOpacity onPress={onToggle} style={styles.checkbox}>
                    <Ionicons
                        name={task.isCompleted ? "checkbox" : "square-outline"}
                        size={20}
                        color={task.isCompleted ? COLORS.textSecondary : COLORS.secondary}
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
                    <Text style={styles.time}>
                        {formatTime(task.date)}
                    </Text>
                </View>
            </View>
        </TouchableOpacity>
    );
};

import { moderateScale } from '../utils/responsive';

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        borderRadius: moderateScale(12),
        borderLeftWidth: moderateScale(4),
        borderLeftColor: COLORS.secondary,
        padding: moderateScale(10),
        overflow: 'hidden',
        justifyContent: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: moderateScale(2) },
        shadowOpacity: 0.1,
        shadowRadius: moderateScale(3),
        elevation: 3,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    checkbox: {
        marginRight: moderateScale(10),
    },
    content: {
        flex: 1,
    },
    title: {
        fontSize: moderateScale(14),
        fontWeight: '600',
        color: COLORS.text,
        marginBottom: moderateScale(2),
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: COLORS.textSecondary,
        opacity: 0.7,
    },
    time: {
        fontSize: moderateScale(11),
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
});

export default TaskItem;
