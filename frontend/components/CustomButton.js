import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ActivityIndicator,
    Animated
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, BorderRadius, Spacing } from '../constants/Theme';

const CustomButton = ({
    title,
    onPress,
    loading = false,
    secondary = false,
    disabled = false,
    style
}) => {
    const scaleValue = new Animated.Value(1);

    const onPressIn = () => {
        Animated.spring(scaleValue, {
            toValue: 0.96,
            useNativeDriver: true,
        }).start();
    };

    const onPressOut = () => {
        Animated.spring(scaleValue, {
            toValue: 1,
            friction: 3,
            tension: 40,
            useNativeDriver: true,
        }).start();
    };

    const content = (
        <Animated.View style={[{ transform: [{ scale: scaleValue }] }]}>
            {loading ? (
                <ActivityIndicator color={secondary ? Colors.primary : Colors.white} />
            ) : (
                <Text style={[
                    styles.text,
                    secondary ? styles.textSecondary : styles.textPrimary
                ]}>
                    {title}
                </Text>
            )}
        </Animated.View>
    );

    if (secondary) {
        return (
            <TouchableOpacity
                onPress={onPress}
                onPressIn={onPressIn}
                onPressOut={onPressOut}
                disabled={disabled || loading}
                style={[styles.secondaryButton, style]}
            >
                {content}
            </TouchableOpacity>
        );
    }

    return (
        <TouchableOpacity
            onPress={onPress}
            onPressIn={onPressIn}
            onPressOut={onPressOut}
            disabled={disabled || loading}
            activeOpacity={0.8}
            style={[styles.container, style]}
        >
            <LinearGradient
                colors={[Colors.primary, Colors.secondary]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.gradient}
            >
                {content}
            </LinearGradient>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        height: 56,
        borderRadius: BorderRadius.l,
        overflow: 'hidden',
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    gradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: Spacing.m,
    },
    secondaryButton: {
        width: '100%',
        height: 56,
        borderRadius: BorderRadius.l,
        borderWidth: 1.5,
        borderColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: Spacing.m,
        backgroundColor: 'transparent',
    },
    textPrimary: {
        color: Colors.white,
        fontSize: 16,
        fontWeight: '700',
    },
    textSecondary: {
        color: Colors.primary,
        fontSize: 16,
        fontWeight: '700',
    }
});

export default CustomButton;
