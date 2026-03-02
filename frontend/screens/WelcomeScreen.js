import React, { useEffect, useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Animated,
    Dimensions,
    SafeAreaView,
    StatusBar
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Stethoscope } from 'lucide-react-native';
import { Colors, Spacing, BorderRadius } from '../constants/Theme';
import CustomButton from '../components/CustomButton';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
    const fadeAnim = useState(new Animated.Value(0))[0];
    const slideAnim = useState(new Animated.Value(50))[0];

    useEffect(() => {
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 1000,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 800,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />
            <LinearGradient
                colors={[Colors.background, Colors.white]}
                style={styles.gradient}
            >
                <Animated.View style={[
                    styles.topContainer,
                    { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
                ]}>
                    <View style={styles.illustrationWrapper}>
                        <LinearGradient
                            colors={[Colors.secondary, Colors.primary]}
                            style={styles.illustrationCircle}
                        >
                            <Stethoscope size={width * 0.3} color={Colors.white} />
                        </LinearGradient>
                        <View style={styles.blob1} />
                        <View style={styles.blob2} />
                    </View>
                </Animated.View>

                <Animated.View style={[
                    styles.bottomContainer,
                    { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
                ]}>
                    <Text style={styles.appName}>MediCare</Text>
                    <Text style={styles.tagline}>Your Health. Our Priority.</Text>
                    <Text style={styles.description}>
                        Smart healthcare management for you and your family. Book appointments and manage records seamlessly.
                    </Text>

                    <View style={styles.buttonContainer}>
                        <CustomButton
                            title="Get Started"
                            onPress={() => navigation.navigate('Signup')}
                            style={styles.primaryButton}
                        />
                        <CustomButton
                            title="Login"
                            secondary
                            onPress={() => navigation.navigate('Login')}
                        />
                    </View>
                </Animated.View>
            </LinearGradient>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    gradient: {
        flex: 1,
        paddingHorizontal: Spacing.xl,
    },
    topContainer: {
        flex: 1.2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    illustrationWrapper: {
        position: 'relative',
        justifyContent: 'center',
        alignItems: 'center',
    },
    illustrationCircle: {
        width: width * 0.55,
        height: width * 0.55,
        borderRadius: (width * 0.55) / 2,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 10,
        shadowColor: Colors.primary,
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 15,
        zIndex: 2,
    },
    blob1: {
        position: 'absolute',
        width: 150,
        height: 150,
        borderRadius: 75,
        backgroundColor: Colors.secondary,
        opacity: 0.1,
        top: -20,
        left: -30,
        zIndex: 1,
    },
    blob2: {
        position: 'absolute',
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: Colors.accent,
        opacity: 0.1,
        bottom: -10,
        right: -20,
        zIndex: 1,
    },
    bottomContainer: {
        flex: 1,
        justifyContent: 'flex-start',
        alignItems: 'center',
    },
    appName: {
        fontSize: 36,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: Spacing.s,
    },
    tagline: {
        fontSize: 20,
        fontWeight: '600',
        color: Colors.primary,
        marginBottom: Spacing.m,
    },
    description: {
        fontSize: 16,
        color: Colors.textSecondary,
        textAlign: 'center',
        lineHeight: 24,
        marginBottom: Spacing.xl,
    },
    buttonContainer: {
        width: '100%',
        marginTop: 'auto',
        marginBottom: Spacing.xl,
    },
    primaryButton: {
        marginBottom: Spacing.m,
    },
});

export default WelcomeScreen;
