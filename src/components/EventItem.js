import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../constants/colors';
import { formatTime } from '../utils/dateUtils';

const EventItem = ({ event, layout, onPress }) => {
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
                },
            ]}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <View style={styles.content}>
                <Text style={styles.title} numberOfLines={1}>
                    {event.title}
                </Text>
                <Text style={styles.time}>
                    {formatTime(event.start)} - {formatTime(event.end)}
                </Text>
                {event.location && (
                    <Text style={styles.location} numberOfLines={1}>
                        {event.location}
                    </Text>
                )}
            </View>
        </TouchableOpacity>
    );
};

import { moderateScale } from '../utils/responsive';

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        backgroundColor: COLORS.event,
        borderRadius: moderateScale(12),
        borderLeftWidth: moderateScale(4),
        borderLeftColor: COLORS.primary,
        padding: moderateScale(8),
        overflow: 'hidden',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: moderateScale(1) },
        shadowOpacity: 0.05,
        shadowRadius: moderateScale(2),
        elevation: 2,
    },
    content: {
        flex: 1,
    },
    title: {
        fontSize: moderateScale(13),
        fontWeight: '700',
        color: COLORS.text,
        marginBottom: moderateScale(2),
    },
    time: {
        fontSize: moderateScale(11),
        color: COLORS.primary,
        fontWeight: '600',
    },
    location: {
        fontSize: moderateScale(11),
        color: COLORS.textSecondary,
        marginTop: moderateScale(4),
        fontStyle: 'normal',
        fontWeight: '500',
    },
});

export default EventItem;
