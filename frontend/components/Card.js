import React from 'react';
import { View, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import { Colors, BorderRadius, Shadows } from '../constants/Theme';
import { useTheme } from '../context/ThemeContext';

const Card = ({ children, style, onPress, animated = true }) => {
    const { colors } = useTheme();
    const scaleValue = new Animated.Value(1);

    const onPressIn = () => {
        if (onPress) {
            Animated.spring(scaleValue, {
                toValue: 0.98,
                useNativeDriver: true,
            }).start();
        }
    };

    const onPressOut = () => {
        if (onPress) {
            Animated.spring(scaleValue, {
                toValue: 1,
                friction: 3,
                tension: 40,
                useNativeDriver: true,
            }).start();
        }
    };

    const Container = onPress ? TouchableOpacity : View;
    const AnimatedWrapper = animated ? Animated.View : View;

    return (
        <Container
            onPress={onPress}
            onPressIn={onPressIn}
            onPressOut={onPressOut}
            activeOpacity={0.9}
            style={[
                styles.card,
                Shadows.soft,
                { backgroundColor: colors.cardBackground },
                style
            ]}
        >
            <AnimatedWrapper style={animated ? { transform: [{ scale: scaleValue }], flex: 1 } : { flex: 1 }}>
                {children}
            </AnimatedWrapper>
        </Container>
    );
};

const styles = StyleSheet.create({
    card: {
        borderRadius: BorderRadius.l,
        padding: 16,
        marginVertical: 8,
    },
});

export default Card;
