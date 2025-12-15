import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS } from '../constants/colors';

const DailySummary = ({ items }) => {
    const { totalHours, loadLevel, loadColor } = useMemo(() => {
        let totalMinutes = 0;

        items.forEach(item => {
            if (item.type === 'task') {
                totalMinutes += (item.duration || 30);
            } else {
                const start = new Date(item.start);
                const end = new Date(item.end);
                const diff = (end - start) / 60000; // minutes
                if (diff > 0) totalMinutes += diff;
            }
        });

        const hours = Math.round((totalMinutes / 60) * 10) / 10; // 1 decimal

        let level = 'Light';
        let color = COLORS.success;

        if (hours >= 4 && hours < 7) {
            level = 'Medium';
            color = '#F59E0B'; // Amber
        } else if (hours >= 7) {
            level = 'Heavy';
            color = COLORS.danger;
        }

        return { totalHours: hours, loadLevel: level, loadColor: color };
    }, [items]);

    return (
        <View style={styles.container}>
            <View style={styles.infoRow}>
                <Text style={styles.label}>Daily Load</Text>
                <Text style={[styles.value, { color: loadColor }]}>
                    {totalHours}h • {loadLevel}
                </Text>
            </View>
            <View style={styles.progressBarBg}>
                <View
                    style={[
                        styles.progressBarFill,
                        {
                            backgroundColor: loadColor,
                            width: `${Math.min((totalHours / 8) * 100, 100)}%`
                        }
                    ]}
                />
            </View>
        </View>
    );
};

import { moderateScale, verticalScale } from '../utils/responsive';

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: moderateScale(16),
        paddingBottom: moderateScale(12),
        backgroundColor: COLORS.card,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.border,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: moderateScale(6),
    },
    label: {
        ...FONTS.caption,
        color: COLORS.textSecondary,
        fontWeight: '600',
    },
    value: {
        ...FONTS.caption,
        fontWeight: '700',
    },
    progressBarBg: {
        height: verticalScale(6),
        backgroundColor: COLORS.background,
        borderRadius: moderateScale(3),
        overflow: 'hidden',
    },
    progressBarFill: {
        height: '100%',
        borderRadius: moderateScale(3),
    },
});

export default DailySummary;
