import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Modal, TextInput, TouchableOpacity, Switch, Platform } from 'react-native';
import { COLORS } from '../constants/colors';
import { Ionicons } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';

const EditItemModal = ({ visible, onClose, item, onSave, onDelete, defaultType = 'task' }) => {
    const [title, setTitle] = useState('');
    const [type, setType] = useState(defaultType); // 'task' | 'event'
    const [priority, setPriority] = useState('medium'); // 'low' | 'medium' | 'high'
    const [date, setDate] = useState(new Date());
    const [startTime, setStartTime] = useState(new Date());
    const [endTime, setEndTime] = useState(new Date(new Date().getTime() + 60 * 60 * 1000));
    const [location, setLocation] = useState('');

    // Mode helpers
    const isEditing = !!item;

    useEffect(() => {
        if (item) {
            setTitle(item.title);
            setType(item.type);
            if (item.type === 'task') {
                const d = new Date(item.date);
                setDate(d);
                setStartTime(d);
                // Calculate end time based on duration for display purposes
                setEndTime(new Date(d.getTime() + (item.duration || 30) * 60000));
                setPriority(item.priority || 'medium');
            } else {
                setDate(new Date(item.start));
                setStartTime(new Date(item.start));
                setEndTime(new Date(item.end));
                setLocation(item.location || '');
            }
        } else {
            resetForm();
        }
    }, [item, visible]);

    const resetForm = () => {
        setTitle('');
        setType(defaultType); // Use prop
        setPriority('medium');
        const now = new Date();
        // Round to next hour
        now.setMinutes(0, 0, 0);
        now.setHours(now.getHours() + 1);
        setDate(now);
        setStartTime(now);
        setEndTime(new Date(now.getTime() + 60 * 60 * 1000));
        setLocation('');
    };

    const handleSave = () => {
        if (!title.trim()) return;

        // Construct common data
        const selectedDate = new Date(date);
        const start = new Date(selectedDate);
        start.setHours(startTime.getHours(), startTime.getMinutes());

        if (type === 'task') {
            // Calculate duration
            const end = new Date(selectedDate);
            end.setHours(endTime.getHours(), endTime.getMinutes());
            let duration = (end.getTime() - start.getTime()) / 60000;
            if (duration < 15) duration = 15; // Min duration

            onSave({
                ...(item || {}),
                type: 'task',
                title,
                date: start.toISOString(),
                duration: Math.round(duration),
                priority,
                isCompleted: item ? item.isCompleted : false,
            });
        } else {
            const end = new Date(selectedDate);
            end.setHours(endTime.getHours(), endTime.getMinutes());

            // Ensure end > start
            if (end <= start) {
                end.setTime(start.getTime() + 60 * 60 * 1000);
            }

            onSave({
                ...(item || {}),
                type: 'event',
                title,
                start: start.toISOString(),
                end: end.toISOString(),
                location,
            });
        }
        onClose();
    };

    const [showDatePicker, setShowDatePicker] = useState(false);
    const [showStartTimePicker, setShowStartTimePicker] = useState(false);
    const [showEndTimePicker, setShowEndTimePicker] = useState(false);

    const onDateChange = (event, selectedDate) => {
        setShowDatePicker(false);
        if (selectedDate) setDate(selectedDate);
    };

    const onStartTimeChange = (event, selectedDate) => {
        setShowStartTimePicker(false);
        if (selectedDate) {
            setStartTime(selectedDate);
            // Auto adjust end time if creating new
            if (!isEditing) {
                setEndTime(new Date(selectedDate.getTime() + 60 * 60 * 1000));
            }
        }
    };

    const onEndTimeChange = (event, selectedDate) => {
        setShowEndTimePicker(false);
        if (selectedDate) setEndTime(selectedDate);
    };

    return (
        <Modal visible={visible} animationType="slide" transparent>
            <View style={styles.modalContainer}>
                <View style={styles.modalContent}>
                    <View style={styles.header}>
                        <Text style={styles.headerTitle}>{isEditing ? 'Edit Item' : 'New Item'}</Text>
                        <TouchableOpacity onPress={onClose}>
                            <Ionicons name="close" size={24} color={COLORS.textSecondary} />
                        </TouchableOpacity>
                    </View>

                    {!isEditing && (
                        <View style={styles.typeSelector}>
                            <TouchableOpacity
                                style={[styles.typeButton, type === 'task' && styles.activeType]}
                                onPress={() => setType('task')}
                            >
                                <Text style={[styles.typeText, type === 'task' && styles.activeTypeText]}>Task</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.typeButton, type === 'event' && styles.activeType]}
                                onPress={() => setType('event')}
                            >
                                <Text style={[styles.typeText, type === 'event' && styles.activeTypeText]}>Event</Text>
                            </TouchableOpacity>
                        </View>
                    )}

                    <TextInput
                        style={styles.input}
                        placeholder="Title"
                        value={title}
                        onChangeText={setTitle}
                        autoFocus={!isEditing}
                    />

                    {/* Date Picker Trigger */}
                    <TouchableOpacity style={styles.row} onPress={() => setShowDatePicker(true)}>
                        <Ionicons name="calendar-outline" size={20} color={COLORS.textSecondary} />
                        <Text style={styles.rowText}>{date.toDateString()}</Text>
                    </TouchableOpacity>

                    <View style={styles.timeRow}>
                        <TouchableOpacity style={styles.row} onPress={() => setShowStartTimePicker(true)}>
                            <Ionicons name="time-outline" size={20} color={COLORS.textSecondary} />
                            <Text style={styles.rowText}>{startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
                        </TouchableOpacity>
                        <Ionicons name="arrow-forward" size={16} color={COLORS.textSecondary} />
                        <TouchableOpacity style={styles.row} onPress={() => setShowEndTimePicker(true)}>
                            <Text style={styles.rowText}>{endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
                        </TouchableOpacity>
                    </View>

                    {type === 'event' && (
                        <TextInput
                            style={styles.input}
                            placeholder="Location"
                            value={location}
                            onChangeText={setLocation}
                        />
                    )}

                    <View style={styles.footer}>
                        {isEditing && (
                            <TouchableOpacity onPress={() => { onDelete(item); onClose(); }} style={styles.deleteButton}>
                                <Text style={styles.deleteText}>Delete</Text>
                            </TouchableOpacity>
                        )}
                        <TouchableOpacity onPress={handleSave} style={styles.saveButton}>
                            <Text style={styles.saveText}>Save</Text>
                        </TouchableOpacity>
                    </View>

                    {/* DateTime Pickers (iOS/Android handling differs, simplistic here) */}
                    {(showDatePicker || showStartTimePicker || showEndTimePicker) && (
                        // Note: In real app, standard DateTimePicker works differently on iOS/Android (inline vs modal).
                        // We use modal logic above to show/hide.
                        null
                    )}
                    {showDatePicker && <DateTimePicker value={date} mode="date" onChange={onDateChange} />}
                    {showStartTimePicker && <DateTimePicker value={startTime} mode="time" onChange={onStartTimeChange} />}
                    {showEndTimePicker && <DateTimePicker value={endTime} mode="time" onChange={onEndTimeChange} />}

                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)', // Darker dim for better focus
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: COLORS.card,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        padding: 24,
        minHeight: 450,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 10,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: COLORS.text,
        letterSpacing: 0.5,
    },
    typeSelector: {
        flexDirection: 'row',
        marginBottom: 24,
        backgroundColor: COLORS.background,
        borderRadius: 12,
        padding: 4,
    },
    typeButton: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 8,
    },
    activeType: {
        backgroundColor: COLORS.card,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
    },
    typeText: {
        fontWeight: '600',
        color: COLORS.textSecondary,
        fontSize: 14,
    },
    activeTypeText: {
        color: COLORS.primary,
        fontWeight: '700',
    },
    input: {
        backgroundColor: COLORS.background,
        borderRadius: 12,
        padding: 16,
        fontSize: 16,
        marginBottom: 16,
        color: COLORS.text,
        borderWidth: 1,
        borderColor: 'transparent',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 12,
        marginBottom: 8,
    },
    timeRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 24,
        paddingHorizontal: 4,
    },
    rowText: {
        fontSize: 16,
        marginLeft: 12,
        color: COLORS.text,
        fontWeight: '500',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 32,
        alignItems: 'center',
    },
    saveButton: {
        backgroundColor: COLORS.primary,
        paddingVertical: 14,
        paddingHorizontal: 28,
        borderRadius: 12,
        marginLeft: 16,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
        elevation: 4,
    },
    saveText: {
        color: 'white',
        fontWeight: '700',
        fontSize: 16,
    },
    deleteButton: {
        padding: 12,
    },
    deleteText: {
        color: COLORS.danger,
        fontWeight: '600',
        fontSize: 15,
    },
    priorityContainer: {
        marginBottom: 24,
    },
    sectionLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: COLORS.textSecondary,
        marginBottom: 12,
    },
    prioritySelector: {
        flexDirection: 'row',
        gap: 12,
    },
    priorityButton: {
        flex: 1,
        paddingVertical: 12,
        alignItems: 'center',
        borderRadius: 16,
        borderWidth: 2,
        borderColor: COLORS.border,
        backgroundColor: COLORS.background,
    },
    priorityText: {
        fontSize: 14,
        fontWeight: '700',
        color: COLORS.textSecondary,
    },
    activePriorityText: {
        color: 'white',
    },
    activePriority_low: {
        backgroundColor: COLORS.success,
        borderColor: COLORS.success,
    },
    activePriority_medium: {
        backgroundColor: COLORS.warning,
        borderColor: COLORS.warning,
    },
    activePriority_high: {
        backgroundColor: COLORS.danger,
        borderColor: COLORS.danger,
    },
    input: {
        backgroundColor: COLORS.background,
        borderRadius: 20,
        padding: 18,
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 20,
        color: COLORS.text,
        borderWidth: 2,
        borderColor: 'transparent',
    }
});

export default EditItemModal;
