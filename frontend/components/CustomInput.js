import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    TextInput,
    Text,
    StyleSheet,
    TouchableOpacity,
    Animated,
    TouchableWithoutFeedback,
    Platform
} from 'react-native';
import { Eye, EyeOff } from 'lucide-react-native';
import { Colors, Spacing, BorderRadius } from '../constants/Theme';
import { useTheme } from '../context/ThemeContext';

const CustomInput = ({
    label,
    placeholder,
    value,
    onChangeText,
    secureTextEntry = false,
    icon,
    error,
    keyboardType = 'default',
    autoCapitalize = 'none',
}) => {
    const { colors } = useTheme();
    const [isFocused, setIsFocused] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const labelAnim = useRef(new Animated.Value(value ? 1 : 0)).current;
    const inputRef = useRef(null);

    useEffect(() => {
        Animated.timing(labelAnim, {
            toValue: (isFocused || value) ? 1 : 0,
            duration: 200,
            useNativeDriver: false,
        }).start();
    }, [value, isFocused]);

    const handleFocus = () => setIsFocused(true);
    const handleBlur = () => setIsFocused(false);

    const labelStyle = {
        position: 'absolute',
        left: icon ? 48 : 16,
        top: labelAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [18, -12],
        }),
        fontSize: labelAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [16, 12],
        }),
        color: error ? Colors.error : (isFocused ? Colors.primary : colors.textSecondary),
        backgroundColor: colors.cardBackground,
        paddingHorizontal: 4,
        zIndex: 10,
    };

    return (
        <View style={styles.container}>
            <TouchableWithoutFeedback onPress={() => inputRef.current?.focus()}>
                <Animated.Text
                    style={labelStyle}
                    pointerEvents="none"
                >
                    {label || placeholder}
                </Animated.Text>
            </TouchableWithoutFeedback>

            <View style={[
                styles.inputContainer,
                {
                    backgroundColor: colors.cardBackground,
                    borderColor: error ? Colors.error : (isFocused ? Colors.primary : colors.border)
                },
                isFocused && styles.inputFocused,
            ]}>
                {icon && (
                    <View style={styles.iconContainer}>
                        {icon}
                    </View>
                )}

                <TextInput
                    ref={inputRef}
                    style={[styles.input, { color: colors.textPrimary }]}
                    placeholder={isFocused ? '' : (value ? '' : placeholder)}
                    value={value}
                    onChangeText={onChangeText}
                    secureTextEntry={secureTextEntry && !showPassword}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    keyboardType={keyboardType}
                    autoCapitalize={autoCapitalize}
                    autoCorrect={false}
                    placeholderTextColor={colors.textSecondary}
                    selectionColor={Colors.primary}
                />

                {secureTextEntry && (
                    <TouchableOpacity
                        onPress={() => setShowPassword(!showPassword)}
                        style={styles.eyeIcon}
                        activeOpacity={0.7}
                    >
                        {showPassword ? (
                            <EyeOff size={20} color={colors.textSecondary} />
                        ) : (
                            <Eye size={20} color={colors.textSecondary} />
                        )}
                    </TouchableOpacity>
                )}
            </View>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%',
        marginBottom: Spacing.l,
        position: 'relative',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        height: 56,
        borderWidth: 1.5,
        borderRadius: BorderRadius.m,
        paddingHorizontal: Spacing.m,
        zIndex: 1,
    },
    inputFocused: {
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
    },
    iconContainer: {
        marginRight: Spacing.s,
        width: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    input: {
        flex: 1,
        height: '100%',
        fontSize: 16,
        paddingTop: Platform.OS === 'android' ? 2 : 0,
    },
    eyeIcon: {
        padding: Spacing.s,
        marginLeft: Spacing.xs,
    },
    errorText: {
        color: Colors.error,
        fontSize: 12,
        marginTop: 4,
        marginLeft: Spacing.s,
    },
});

export default CustomInput;
