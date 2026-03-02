import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    ActivityIndicator,
    SafeAreaView,
    StatusBar,
    TouchableOpacity,
    Animated
} from 'react-native';
import api from '../services/api';
import { Colors, Spacing, BorderRadius, Shadows } from '../constants/Theme';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import { Calendar, Clock, User, AlertCircle, XCircle } from 'lucide-react-native';
import Toast from 'react-native-toast-message';

const UpcomingScreen = ({ navigation }) => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const response = await api.get('/appointments/upcoming');
            setAppointments(response.data);
        } catch (error) {
            console.error('Error fetching appointments', error);
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = (id) => {
        Toast.show({
            type: 'info',
            text1: 'Cancellation Requested',
            text2: 'This feature will be available in the next update.'
        });
    };

    const renderAppointment = ({ item, index }) => {
        const itemAnim = new Animated.Value(0);
        Animated.timing(itemAnim, {
            toValue: 1,
            duration: 400,
            delay: index * 100,
            useNativeDriver: true,
        }).start();

        return (
            <Animated.View style={{ opacity: itemAnim, transform: [{ translateY: itemAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
                <Card style={styles.apptCard}>
                    <View style={styles.cardTop}>
                        <View style={styles.docInfo}>
                            <View style={styles.avatar}>
                                <User color={Colors.primary} size={24} />
                            </View>
                            <View>
                                <Text style={styles.docName}>{item.doctorName}</Text>
                                <Text style={styles.docSpecialty}>General Practitioner</Text>
                            </View>
                        </View>
                        <View style={styles.statusBadge}>
                            <Text style={styles.statusText}>Confirmed</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.cardBottom}>
                        <View style={styles.infoRow}>
                            <View style={styles.iconCircle}>
                                <Calendar size={14} color={Colors.primary} />
                            </View>
                            <Text style={styles.infoText}>{new Date(item.date).toLocaleDateString()}</Text>
                        </View>
                        <View style={styles.infoRow}>
                            <View style={styles.iconCircle}>
                                <Clock size={14} color={Colors.primary} />
                            </View>
                            <Text style={styles.infoText}>{item.time}</Text>
                        </View>

                        <TouchableOpacity style={styles.cancelBtn} onPress={() => handleCancel(item._id)}>
                            <XCircle size={18} color={Colors.error} />
                        </TouchableOpacity>
                    </View>
                </Card>
            </Animated.View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <ScreenHeader
                title="Upcoming"
                showBack={true}
                subtitle="Your scheduled appointments"
            />

            <View style={styles.content}>
                {loading ? (
                    <View style={styles.center}>
                        <ActivityIndicator size="large" color={Colors.primary} />
                    </View>
                ) : (
                    <FlatList
                        data={appointments}
                        renderItem={renderAppointment}
                        keyExtractor={item => item._id}
                        contentContainerStyle={styles.list}
                        showsVerticalScrollIndicator={false}
                        ListEmptyComponent={
                            <View style={styles.emptyState}>
                                <AlertCircle size={60} color={Colors.lightGray} strokeWidth={1} />
                                <Text style={styles.emptyText}>No upcoming appointments fund.</Text>
                                <TouchableOpacity
                                    style={styles.bookNow}
                                    onPress={() => navigation.navigate('BookAppointment')}
                                >
                                    <Text style={styles.bookNowText}>Book an Appointment</Text>
                                </TouchableOpacity>
                            </View>
                        }
                    />
                )}
            </View>
            <Toast />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    content: {
        flex: 1,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    list: {
        padding: Spacing.l,
    },
    apptCard: {
        padding: Spacing.m,
        marginBottom: Spacing.m,
    },
    cardTop: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.m,
    },
    docInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatar: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#F0F7FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.m,
    },
    docName: {
        fontSize: 16,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    docSpecialty: {
        fontSize: 12,
        color: Colors.textSecondary,
    },
    statusBadge: {
        backgroundColor: '#E8F5E9',
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 20,
    },
    statusText: {
        color: Colors.success,
        fontSize: 11,
        fontWeight: '700',
    },
    divider: {
        height: 1,
        backgroundColor: '#F3F4F6',
        marginVertical: Spacing.s,
    },
    cardBottom: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: Spacing.s,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    iconCircle: {
        width: 28,
        height: 28,
        borderRadius: 14,
        backgroundColor: '#F0F7FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 8,
    },
    infoText: {
        fontSize: 13,
        color: Colors.textPrimary,
        fontWeight: '600',
    },
    cancelBtn: {
        padding: 5,
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 100,
    },
    emptyText: {
        fontSize: 16,
        color: Colors.textSecondary,
        marginTop: Spacing.m,
        marginBottom: Spacing.xl,
    },
    bookNow: {
        backgroundColor: Colors.primary,
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: BorderRadius.m,
        ...Shadows.soft,
    },
    bookNowText: {
        color: Colors.white,
        fontWeight: 'bold',
    }
});

export default UpcomingScreen;
