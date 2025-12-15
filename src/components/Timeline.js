import React, { useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, Dimensions } from 'react-native';
import { COLORS } from '../constants/colors';
import { calculateHorizontalLayout, calculateVerticalPosition } from '../utils/layoutHelper';
import TaskItem from './TaskItem';
import EventItem from './EventItem';
import { verticalScale, moderateScale } from '../utils/responsive';

const HOUR_HEIGHT = verticalScale(60);
const HOURS = Array.from({ length: 24 }, (_, i) => i);

const Timeline = ({ items, onEditItem, onToggleTask }) => {
    const layoutItems = useMemo(() => {
        // 1. Calculate vertical pos
        const verticalItems = items.map(item => {
            let start, end;
            if (item.type === 'task') {
                start = new Date(item.date);
                end = new Date(start.getTime() + (item.duration || 30) * 60000); // Default 30 min for tasks
            } else {
                start = new Date(item.start);
                end = new Date(item.end);
            }
            const { top, height } = calculateVerticalPosition(start, end, HOUR_HEIGHT);
            return { ...item, top, height, start, end };
        });

        // 2. Calculate horizontal layout
        return calculateHorizontalLayout(verticalItems);
    }, [items]);

    return (
        <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
            <View style={styles.timelineContainer}>
                {/* Hour Lines */}
                {HOURS.map((hour) => (
                    <View key={hour} style={[styles.hourRow, { top: hour * HOUR_HEIGHT }]}>
                        <Text style={styles.hourText}>
                            {hour.toString().padStart(2, '0')}:00
                        </Text>
                        <View style={styles.hourLine} />
                    </View>
                ))}

                {/* Items */}
                {layoutItems.map((item) => (
                    item.type === 'task' ? (
                        <TaskItem
                            key={item.id}
                            task={item}
                            layout={item.layout ? { ...item.layout, top: item.top, height: item.height } : { top: item.top, height: item.height, left: 50, width: '80%' }}
                            onPress={() => onEditItem(item)}
                            onToggle={() => onToggleTask(item.id)}
                        />
                    ) : (
                        <EventItem
                            key={item.id}
                            event={item}
                            layout={item.layout ? { ...item.layout, top: item.top, height: item.height } : { top: item.top, height: item.height, left: 50, width: '80%' }}
                            onPress={() => onEditItem(item)}
                        />
                    )
                ))}
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    contentContainer: {
        height: 24 * HOUR_HEIGHT + 20,
        paddingBottom: moderateScale(30),
    },
    timelineContainer: {
        flex: 1,
        position: 'relative',
        height: 24 * HOUR_HEIGHT,
    },
    hourRow: {
        position: 'absolute',
        left: 0,
        right: 0,
        height: HOUR_HEIGHT,
        flexDirection: 'row',
        alignItems: 'top',
    },
    hourText: {
        width: moderateScale(50),
        textAlign: 'center',
        fontSize: moderateScale(11),
        color: COLORS.textSecondary,
        fontWeight: '500',
        transform: [{ translateY: verticalScale(-8) }],
    },
    hourLine: {
        flex: 1,
        height: 1,
        backgroundColor: COLORS.border,
        opacity: 0.5,
    },
});

export default Timeline;
