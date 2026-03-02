import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, Spacing } from '../constants/Theme';
import { useTheme } from '../context/ThemeContext';

const SectionHeader = ({ title, actionText, onActionPress }) => {
    const { colors } = useTheme();
    return (
        <View style={styles.container}>
            <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
            {onActionPress && (
                <TouchableOpacity onPress={onActionPress}>
                    <Text style={styles.actionText}>{actionText || 'See All'}</Text>
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginVertical: Spacing.m,
        paddingHorizontal: Spacing.l,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
    },
    actionText: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.primary,
    },
});

export default SectionHeader;
