import React, { useContext, useEffect, useState, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Animated,
    RefreshControl,
    ActivityIndicator,
    StatusBar,
    SafeAreaView,
    Platform
} from 'react-native';
import {
    Calendar,
    Clock,
    FileText,
    MoreHorizontal,
    Plus,
    Activity,
    CalendarCheck,
    Bell,
    User
} from 'lucide-react-native';
import { AuthContext } from '../context/AuthContext';
import { Colors, Spacing, BorderRadius, Shadows } from '../constants/Theme';
import api from '../services/api';
import { LinearGradient } from 'expo-linear-gradient';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';
import ScreenHeader from '../components/ScreenHeader';
import { useTheme } from '../context/ThemeContext';

const HomeScreen = ({ navigation }) => {
    const { user } = useContext(AuthContext);
    const { colors, isDarkMode } = useTheme();
    const [upcoming, setUpcoming] = useState([]);
    const [stats, setStats] = useState({ appointments: 0, records: 0 });
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(20)).current;

    const fetchData = async () => {
        try {
            const [apptsRes, recordsRes] = await Promise.all([
                api.get('/appointments/upcoming'),
                api.get('/records')
            ]);
            setUpcoming(apptsRes.data);
            setStats({
                appointments: apptsRes.data.length,
                records: recordsRes.data.length
            });
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        fetchData();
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
            })
        ]).start();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        fetchData();
    };

    const HealthCard = ({ title, value, icon, colors, onPress }) => (
        <TouchableOpacity
            style={styles.healthCard}
            onPress={onPress}
            activeOpacity={0.9}
        >
            <LinearGradient
                colors={colors}
                style={styles.healthCardGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                <View style={styles.healthCardIcon}>{icon}</View>
                <Text style={styles.healthCardValue}>{value}</Text>
                <Text style={styles.healthCardTitle}>{title}</Text>
            </LinearGradient>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
            <ScreenHeader
                title={`Hi, ${user?.name?.split(' ')[0] || 'User'} 👋`}
                subtitle="How are you feeling today?"
                showProfile={true}
                onNotificationPress={() => { }}
            />

            <ScrollView
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={Colors.primary} />
                }
                contentContainerStyle={styles.scrollContent}
            >
                <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
                    {/* Health Insights */}
                    <SectionHeader title="Health Insights" />
                    <ScrollView
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.statsContainer}
                    >
                        <HealthCard
                            title="Appointments"
                            value={stats.appointments}
                            icon={<Calendar color={Colors.white} size={20} />}
                            colors={['#2E86DE', '#54A0FF']}
                            onPress={() => navigation.navigate('Appointments')}
                        />
                        <HealthCard
                            title="Medical Records"
                            value={stats.stats || stats.records}
                            icon={<FileText color={Colors.white} size={20} />}
                            colors={['#00C9A7', '#48D1CC']}
                            onPress={() => navigation.navigate('Records')}
                        />
                        <HealthCard
                            title="Hydration"
                            value="80%"
                            icon={<Activity color={Colors.white} size={20} />}
                            colors={['#FF9F43', '#FFBD69']}
                            onPress={() => { }}
                        />
                    </ScrollView>

                    {/* Upcoming Appointment */}
                    <SectionHeader
                        title="Upcoming Appointment"
                        actionText="View All"
                        onActionPress={() => navigation.navigate('Appointments')}
                    />
                    <View style={styles.section}>
                        {loading ? (
                            <ActivityIndicator color={Colors.primary} />
                        ) : upcoming.length > 0 ? (
                            <Card style={styles.appointmentCard}>
                                <View style={styles.apptHeader}>
                                    <View style={styles.docInfo}>
                                        <View style={styles.docAvatar}>
                                            <User color={Colors.primary} size={24} />
                                        </View>
                                        <View>
                                            <Text style={styles.docName}>{upcoming[0].doctorName}</Text>
                                            <Text style={styles.docSpecialty}>General Specialist</Text>
                                        </View>
                                    </View>
                                    <View style={styles.statusBadge}>
                                        <Text style={styles.statusText}>Confirmed</Text>
                                    </View>
                                </View>
                                <View style={styles.apptFooter}>
                                    <View style={styles.infoRow}>
                                        <Calendar size={16} color={Colors.textSecondary} />
                                        <Text style={styles.infoText}>{new Date(upcoming[0].date).toLocaleDateString()}</Text>
                                    </View>
                                    <View style={styles.infoRow}>
                                        <Clock size={16} color={Colors.textSecondary} />
                                        <Text style={styles.infoText}>{upcoming[0].time}</Text>
                                    </View>
                                </View>
                            </Card>
                        ) : (
                            <Card style={styles.emptyCard}>
                                <CalendarCheck size={40} color={Colors.lightGray} strokeWidth={1} />
                                <Text style={styles.emptyText}>No upcoming appointments</Text>
                                <TouchableOpacity onPress={() => navigation.navigate('BookAppointment')}>
                                    <Text style={styles.bookNowText}>Book Now</Text>
                                </TouchableOpacity>
                            </Card>
                        )}
                    </View>

                    {/* Quick Actions */}
                    <SectionHeader title="Quick Actions" />
                    <View style={styles.actionsGrid}>
                        <TouchableOpacity
                            style={styles.actionItem}
                            onPress={() => navigation.navigate('BookAppointment')}
                        >
                            <View style={[styles.actionIcon, { backgroundColor: '#E3F2FD' }]}>
                                <Plus color={Colors.primary} size={24} />
                            </View>
                            <Text style={styles.actionLabel}>Book</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={styles.actionItem}
                            onPress={() => navigation.navigate('Records')}
                        >
                            <View style={[styles.actionIcon, { backgroundColor: '#E0F2F1' }]}>
                                <FileText color={Colors.accent} size={24} />
                            </View>
                            <Text style={styles.actionLabel}>Upload</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.actionItem} onPress={() => navigation.navigate('Help')}>
                            <View style={[styles.actionIcon, { backgroundColor: '#FFF3E0' }]}>
                                <MoreHorizontal color="#FF9F43" size={24} />
                            </View>
                            <Text style={styles.actionLabel}>Help</Text>
                        </TouchableOpacity>
                    </View>
                </Animated.View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    scrollContent: {
        paddingBottom: 120, // Space for floating tab bar
    },
    statsContainer: {
        paddingLeft: Spacing.l,
        paddingBottom: Spacing.s,
    },
    healthCard: {
        width: 150,
        height: 160,
        marginRight: Spacing.m,
        borderRadius: BorderRadius.l,
        overflow: 'hidden',
        ...Shadows.soft,
    },
    healthCardGradient: {
        flex: 1,
        padding: Spacing.m,
        justifyContent: 'space-between',
    },
    healthCardIcon: {
        width: 36,
        height: 36,
        borderRadius: 10,
        backgroundColor: 'rgba(255,255,255,0.2)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    healthCardValue: {
        color: Colors.white,
        fontSize: 28,
        fontWeight: 'bold',
    },
    healthCardTitle: {
        color: Colors.white,
        fontSize: 14,
        fontWeight: '600',
        opacity: 0.9,
    },
    section: {
        paddingHorizontal: Spacing.l,
    },
    appointmentCard: {
        padding: Spacing.m,
        backgroundColor: Colors.white,
        borderLeftWidth: 4,
        borderLeftColor: Colors.primary,
    },
    apptHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: Spacing.m,
    },
    docInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    docAvatar: {
        width: 50,
        height: 50,
        borderRadius: 25,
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
    apptFooter: {
        flexDirection: 'row',
        borderTopWidth: 1,
        borderTopColor: '#F5F5F5',
        paddingTop: Spacing.m,
        justifyContent: 'space-between',
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    infoText: {
        marginLeft: 6,
        fontSize: 13,
        color: Colors.textSecondary,
        fontWeight: '600',
    },
    emptyCard: {
        alignItems: 'center',
        padding: Spacing.xl,
        borderStyle: 'dashed',
        borderWidth: 1.5,
        borderColor: Colors.lightGray,
        backgroundColor: 'transparent',
    },
    emptyText: {
        color: Colors.textSecondary,
        marginTop: Spacing.m,
        fontSize: 14,
    },
    bookNowText: {
        color: Colors.primary,
        fontWeight: 'bold',
        marginTop: Spacing.s,
    },
    actionsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: Spacing.l,
    },
    actionItem: {
        alignItems: 'center',
        width: '30%',
    },
    actionIcon: {
        width: 60,
        height: 60,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 8,
        ...Shadows.soft,
    },
    actionLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.textPrimary,
    }
});

export default HomeScreen;
