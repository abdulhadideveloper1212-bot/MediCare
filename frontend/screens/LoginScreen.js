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
import { Mail, Lock, LogIn, ChevronRight, Apple } from 'lucide-react-native';
import { AuthContext } from '../context/AuthContext';
import { Colors, Spacing, BorderRadius } from '../constants/Theme';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import { LinearGradient } from 'expo-linear-gradient';

const LoginScreen = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    // Animation
    const fadeAnim = useState(new Animated.Value(0))[0];
    const slideAnim = useState(new Animated.Value(30))[0];

    const { login } = useContext(AuthContext);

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

    const handleLogin = async () => {
        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }

        const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,})+$/;
        if (!emailRegex.test(email)) {
            setError('Please enter a valid email address');
            return;
        }

        setLoading(true);
        setError('');
        const result = await login(email, password);
        setLoading(false);

        if (!result.success) {
            setError(result.message);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.keyboardView}
                >
                    <ScrollView contentContainerStyle={styles.scrollContent}>
                        <Animated.View style={[
                            styles.content,
                            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
                        ]}>
                            <View style={styles.header}>
                                <View style={styles.logoCircle}>
                                    <LogIn color={Colors.primary} size={32} />
                                </View>
                                <Text style={styles.title}>Welcome Back</Text>
                                <Text style={styles.subtitle}>Log in to your MediCare account</Text>
                            </View>

                            <View style={styles.formCard}>
                                <CustomInput
                                    label="Email Address"
                                    placeholder="your@email.com"
                                    icon={<Mail size={20} color={Colors.textSecondary} />}
                                    value={email}
                                    onChangeText={setEmail}
                                    keyboardType="email-address"
                                />

                                <CustomInput
                                    label="Password"
                                    placeholder="Your password"
                                    icon={<Lock size={20} color={Colors.textSecondary} />}
                                    value={password}
                                    onChangeText={setPassword}
                                    secureTextEntry
                                />

                                {error ? <Text style={styles.errorText}>{error}</Text> : null}

                                <TouchableOpacity style={styles.forgotPassword}>
                                    <Text style={styles.forgotText}>Forgot Password?</Text>
                                </TouchableOpacity>

                                <CustomButton
                                    title="Login"
                                    onPress={handleLogin}
                                    loading={loading}
                                    style={styles.loginBtn}
                                />

                                <View style={styles.dividerContainer}>
                                    <View style={styles.divider} />
                                    <Text style={styles.orText}>OR</Text>
                                    <View style={styles.divider} />
                                </View>

                                <View style={styles.socialContainer}>
                                    <TouchableOpacity style={styles.socialButton}>
                                        <View style={styles.socialIconBox}>
                                            <Text style={styles.socialG}>G</Text>
                                        </View>
                                        <Text style={styles.socialText}>Google</Text>
                                    </TouchableOpacity>
                                    <TouchableOpacity style={[styles.socialButton, styles.appleButton]}>
                                        <Apple size={20} color={Colors.white} />
                                        <Text style={[styles.socialText, { color: Colors.white }]}>Apple</Text>
                                    </TouchableOpacity>
                                </View>
                            </View>

                            <View style={styles.footer}>
                                <Text style={styles.footerText}>New to MediCare? </Text>
                                <TouchableOpacity onPress={() => navigation.navigate('Signup')}>
                                    <Text style={styles.signupLink}>Sign Up</Text>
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
        paddingTop: Spacing.xl * 2,
    },
    header: {
        alignItems: 'center',
        marginBottom: Spacing.xl,
    },
    logoCircle: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: Colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.m,
        elevation: 10,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.1,
        shadowRadius: 15,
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
    forgotPassword: {
        alignSelf: 'flex-end',
        marginBottom: Spacing.l,
        marginTop: -Spacing.m,
    },
    forgotText: {
        color: Colors.primary,
        fontWeight: '600',
        fontSize: 14,
    },
    loginBtn: {
        marginBottom: Spacing.l,
    },
    errorText: {
        color: Colors.error,
        textAlign: 'center',
        marginBottom: Spacing.m,
        fontWeight: '500',
    },
    dividerContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: Spacing.l,
    },
    divider: {
        flex: 1,
        height: 1,
        backgroundColor: Colors.border,
    },
    orText: {
        paddingHorizontal: Spacing.m,
        color: Colors.textSecondary,
        fontSize: 14,
        fontWeight: '600',
    },
    socialContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    socialButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        width: '48%',
        height: 50,
        borderRadius: BorderRadius.m,
        borderWidth: 1.5,
        borderColor: Colors.border,
        backgroundColor: Colors.white,
    },
    appleButton: {
        backgroundColor: Colors.textPrimary,
        borderColor: Colors.textPrimary,
    },
    socialIconBox: {
        width: 24,
        height: 24,
        borderRadius: 12,
        backgroundColor: '#DB4437',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: Spacing.s,
    },
    socialG: {
        color: Colors.white,
        fontWeight: 'bold',
        fontSize: 14,
    },
    socialText: {
        fontWeight: '600',
        fontSize: 14,
        color: Colors.textPrimary,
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
    signupLink: {
        color: Colors.primary,
        fontWeight: 'bold',
        fontSize: 16,
    }
});

export default LoginScreen;
