import React, { useState, useContext, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Animated,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    SafeAreaView,
    TouchableWithoutFeedback,
    Keyboard
} from 'react-native';
import { User, Mail, Lock, Phone, UserPlus, Check, X } from 'lucide-react-native';
import { AuthContext } from '../context/AuthContext';
import { Colors, Spacing, BorderRadius } from '../constants/Theme';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

const SignupScreen = ({ navigation }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [phone, setPhone] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    // Animation
    const fadeAnim = useState(new Animated.Value(0))[0];
    const slideAnim = useState(new Animated.Value(30))[0];
    const checkAnim = useState(new Animated.Value(0))[0];

    const { signup } = useContext(AuthContext);

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 600,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    const getPasswordStrength = () => {
        if (password.length === 0) return 0;
        if (password.length < 6) return 0.3;
        if (password.length >= 6 && /[A-Z]/.test(password)) return 1;
        return 0.6;
    };

    const getStrengthColor = () => {
        const strength = getPasswordStrength();
        if (strength === 0.3) return '#FF4D4D';
        if (strength === 0.6) return '#FFC107';
        if (strength === 1) return '#00C9A7';
        return Colors.border;
    };

    const handleSignup = async () => {
        if (!name || !email || !password || !confirmPassword) {
            setError('Please fill in all required fields');
            return;
        }

        const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/;
        if (!emailRegex.test(email)) {
            setError('Please enter a valid email address');
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);
        setError('');
        const result = await signup({ name, email, password, phone });

        if (result.success) {
            setSuccess(true);
            setLoading(false);
            Animated.spring(checkAnim, {
                toValue: 1,
                useNativeDriver: true,
            }).start();

            setTimeout(() => {
                navigation.navigate('Login');
            }, 2000);
        } else {
            setLoading(false);
            setError(result.message);
        }
    };

    if (success) {
        return (
            <View style={styles.successContainer}>
                <Animated.View style={[
                    styles.successCircle,
                    { transform: [{ scale: checkAnim }] }
                ]}>
                    <Check color={Colors.white} size={64} strokeWidth={3} />
                </Animated.View>
                <Text style={styles.successTitle}>Account Created!</Text>
                <Text style={styles.successSubtitle}>Welcome to MediCare family.</Text>
                <Text style={styles.redirectText}>Redirecting to Login...</Text>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.keyboardView}
                >
                    <ScrollView
                        contentContainerStyle={styles.scrollContent}
                        showsVerticalScrollIndicator={false}
                    >
                        <Animated.View style={[
                            styles.content,
                            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
                        ]}>
                            <View style={styles.header}>
                                <View style={styles.logoCircle}>
                                    <UserPlus color={Colors.primary} size={32} />
                                </View>
                                <Text style={styles.title}>Join MediCare</Text>
                                <Text style={styles.subtitle}>Start your healthcare journey today</Text>
                            </View>

                            <View style={styles.formCard}>
                                <CustomInput
                                    label="Full Name"
                                    placeholder="Enter your name"
                                    icon={<User size={20} color={Colors.textSecondary} />}
                                    value={name}
                                    onChangeText={setName}
                                />

                                <CustomInput
                                    label="Email Address"
                                    placeholder="your@email.com"
                                    icon={<Mail size={20} color={Colors.textSecondary} />}
                                    value={email}
                                    onChangeText={setEmail}
                                    keyboardType="email-address"
                                />

                                <CustomInput
                                    label="Phone (Optional)"
                                    placeholder="e.g. +123 456 789"
                                    icon={<Phone size={20} color={Colors.textSecondary} />}
                                    value={phone}
                                    onChangeText={setPhone}
                                    keyboardType="phone-pad"
                                />

                                <CustomInput
                                    label="Password"
                                    placeholder="Create password"
                                    icon={<Lock size={20} color={Colors.textSecondary} />}
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry
                                />

                                {password.length > 0 && (
                                    <View style={styles.strengthContainer}>
                                        <Text style={styles.strengthLabel}>Password Strength</Text>
                                        <View style={styles.strengthBarBg}>
                                            <View style={[
                                                styles.strengthBarFill,
                                                {
                                                    width: `${getPasswordStrength() * 100}%`,
                                                    backgroundColor: getStrengthColor()
                                                }
                                            ]} />
                                        </View>
                                    </View>
                                )}

                                <CustomInput
                                    label="Confirm Password"
                                    placeholder="Repeat password"
                                    icon={<Lock size={20} color={Colors.textSecondary} />}
                                    value={confirmPassword}
                                    onChangeText={setConfirmPassword}
                                    secureTextEntry
                                />

                                {error ? <Text style={styles.errorText}>{error}</Text> : null}

                                <CustomButton
                                    title="Create Account"
                                    onPress={handleSignup}
                                    loading={loading}
                                    style={styles.signupBtn}
                                />

                                <Text style={styles.termsText}>
                                    By signing up, you agree to our{' '}
                                    <Text style={styles.termsLink}>Terms & Conditions</Text>
                                </Text>
                            </View>

                            <View style={styles.footer}>
                                <Text style={styles.footerText}>Already have an account? </Text>
                                <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                                    <Text style={styles.loginLink}>Log In</Text>
                                </TouchableOpacity>
                            </View>
                        </Animated.View>
                    </ScrollView>
                </KeyboardAvoidingView>
            </TouchableWithoutFeedback>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    keyboardView: {
        flex: 1,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: Spacing.xl,
        paddingBottom: Spacing.xl,
    },
    content: {
        flex: 1,
        paddingTop: Spacing.xl,
    },
    header: {
        alignItems: 'center',
        marginBottom: Spacing.xl,
    },
    logoCircle: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: Colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.m,
        elevation: 8,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: Spacing.s,
    },
    subtitle: {
        fontSize: 16,
        color: Colors.textSecondary,
        textAlign: 'center',
    },
    formCard: {
        backgroundColor: Colors.white,
        padding: Spacing.l,
        borderRadius: BorderRadius.l,
        elevation: 5,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 12,
    },
    signupBtn: {
        marginBottom: Spacing.m,
    },
    errorText: {
        color: Colors.error,
        textAlign: 'center',
        marginBottom: Spacing.m,
        fontWeight: '500',
    },
    strengthContainer: {
        marginBottom: Spacing.m,
        marginTop: -Spacing.m + 4,
        paddingHorizontal: Spacing.s,
    },
    strengthLabel: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginBottom: 4,
    },
    strengthBarBg: {
        height: 4,
        backgroundColor: Colors.border,
        borderRadius: 2,
        overflow: 'hidden',
    },
    strengthBarFill: {
        height: '100%',
        borderRadius: 2,
    },
    termsText: {
        textAlign: 'center',
        fontSize: 12,
        color: Colors.textSecondary,
        lineHeight: 18,
    },
    termsLink: {
        color: Colors.primary,
        fontWeight: '600',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'center',
        marginTop: Spacing.xl,
    },
    footerText: {
        color: Colors.textSecondary,
        fontSize: 16,
    },
    loginLink: {
        color: Colors.primary,
        fontWeight: 'bold',
        fontSize: 16,
    },
    successContainer: {
        flex: 1,
        backgroundColor: Colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        padding: Spacing.xl,
    },
    successCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: '#00C9A7',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.xl,
        elevation: 10,
        shadowColor: '#00C9A7',
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
    },
    successTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: Spacing.s,
    },
    successSubtitle: {
        fontSize: 18,
        color: Colors.textSecondary,
        marginBottom: Spacing.xl,
    },
    redirectText: {
        color: Colors.primary,
        fontWeight: '600',
    }
});

export default SignupScreen;
