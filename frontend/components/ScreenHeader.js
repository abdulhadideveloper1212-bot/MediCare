import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Bell, ChevronLeft } from 'lucide-react-native';
import { Colors, Spacing, BorderRadius } from '../constants/Theme';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../context/ThemeContext';

const ScreenHeader = ({ title, showBack = false, showProfile = false, subtitle, onNotificationPress }) => {
    const navigation = useNavigation();
    const { colors } = useTheme();

    return (
        <View style={[styles.header, { backgroundColor: colors.background }]}>
            <View style={styles.left}>
                {showBack ? (
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                        style={styles.backButton}
                    >
                        <ChevronLeft color={colors.textPrimary} size={28} />
                    </TouchableOpacity>
                ) : null}
                <View>
                    <Text style={[styles.title, { color: colors.textPrimary }]}>{title}</Text>
                    {subtitle ? <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{subtitle}</Text> : null}
                </View>
            </View>

            <View style={styles.right}>
                {onNotificationPress && (
                    <TouchableOpacity
                        onPress={onNotificationPress}
                        style={[styles.iconButton, { backgroundColor: colors.cardBackground }]}
                    >
                        <Bell color={colors.textPrimary} size={24} />
                        <View style={styles.badge} />
                    </TouchableOpacity>
                )}
                {showProfile && (
                    <TouchableOpacity
                        onPress={() => navigation.navigate('Profile')}
                        style={styles.profileContainer}
                    >
                        <View style={[styles.avatarPlaceholder, { borderColor: colors.cardBackground }]}>
                            <Text style={styles.avatarText}>{title?.[0] || 'U'}</Text>
                        </View>
                    </TouchableOpacity>
                )}
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: Spacing.l,
        paddingTop: Spacing.m,
        paddingBottom: Spacing.s,
    },
    left: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    backButton: {
        marginRight: Spacing.m,
        padding: Spacing.xs,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    subtitle: {
        fontSize: 14,
        marginTop: 2,
    },
    right: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconButton: {
        padding: Spacing.s,
        borderRadius: BorderRadius.m,
        marginRight: Spacing.s,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    badge: {
        position: 'absolute',
        top: 8,
        right: 8,
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: Colors.error,
        borderWidth: 2,
        borderColor: Colors.white,
    },
    profileContainer: {
        marginLeft: Spacing.s,
    },
    avatarPlaceholder: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: Colors.secondary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 2,
    },
    avatarText: {
        color: Colors.white,
        fontWeight: 'bold',
        fontSize: 18,
    }
});

export default ScreenHeader;
