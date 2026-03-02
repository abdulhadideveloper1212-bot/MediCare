import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    ActivityIndicator,
    SafeAreaView,
    StatusBar,
    Animated
} from 'react-native';
import api from '../services/api';
import { Colors, Spacing, BorderRadius, Shadows } from '../constants/Theme';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import { Calendar, Clock, User, CheckCircle2, History } from 'lucide-react-native';

const HistoryScreen = () => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchHistory();
    }, []);

    const fetchHistory = async () => {
        try {
            const response = await api.get('/appointments/history');
            setAppointments(response.data);
        } catch (error) {
            console.error('Error fetching history', error);
        } finally {
            setLoading(false);
        }
    };

    const renderHistoryItem = ({ item, index }) => {
        const itemAnim = new Animated.Value(0);
        Animated.timing(itemAnim, {
            toValue: 1,
            duration: 400,
            delay: index * 50,
            useNativeDriver: true,
        }).start();

        return (
            <Animated.View style={{ opacity: itemAnim, transform: [{ scale: itemAnim.interpolate({ inputRange: [0, 1], outputRange: [0.95, 1] }) }] }}>
                <Card style={styles.historyCard}>
                    <View style={styles.cardHeader}>
                        <View style={styles.docBox}>
                            <View style={styles.avatarMini}>
                                <User size={18} color={Colors.textSecondary} />
                            </View>
                            <Text style={styles.docName}>{item.doctorName}</Text>
                        </View>
                        <View style={styles.completedBadge}>
                            <CheckCircle2 size={12} color="#64748B" />
                            <Text style={styles.completedText}>Completed</Text>
                        </View>
                    </View>

                    <View style={styles.detailsRow}>
                        <View style={styles.detailItem}>
                            <Calendar size={14} color={Colors.textSecondary} />
                            <Text style={styles.detailText}>{new Date(item.date).toLocaleDateString()}</Text>
                        </View>
                        <View style={styles.detailItem}>
                            <Clock size={14} color={Colors.textSecondary} />
                            <Text style={styles.detailText}>{item.time}</Text>
                        </View>
                    </View>
                </Card>
            </Animated.View>
        );
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="dark-content" />
            <ScreenHeader
                title="History"
                showBack={true}
                subtitle="Your past medical visits"
            />

            <View style={styles.content}>
                {loading ? (
                    <View style={styles.center}>
                        <ActivityIndicator size="large" color={Colors.primary} />
                    </View>
                ) : (
                    <FlatList
                        data={appointments}
                        renderItem={renderHistoryItem}
                        keyExtractor={item => item._id}
                        contentContainerStyle={styles.list}
                        showsVerticalScrollIndicator={false}
                        ListEmptyComponent={
                            <View style={styles.emptyState}>
                                <History size={60} color={Colors.lightGray} strokeWidth={1} />
                                <Text style={styles.emptyText}>No past appointments found.</Text>
                            </View>
                        }
                    />
                )}
            </View>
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
    historyCard: {
        backgroundColor: Colors.white,
        padding: Spacing.m,
        marginBottom: Spacing.s,
        opacity: 0.9,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.m,
    },
    docBox: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    avatarMini: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#F8FAFC',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
    },
    docName: {
        fontSize: 15,
        fontWeight: 'bold',
        color: Colors.textPrimary,
    },
    completedBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F1F5F9',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 10,
    },
    completedText: {
        fontSize: 10,
        color: '#64748B',
        fontWeight: 'bold',
        marginLeft: 4,
    },
    detailsRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    detailItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: Spacing.xl,
    },
    detailText: {
        fontSize: 13,
        color: Colors.textSecondary,
        marginLeft: 6,
    },
    emptyState: {
        alignItems: 'center',
        marginTop: 100,
    },
    emptyText: {
        fontSize: 16,
        color: Colors.textSecondary,
        marginTop: Spacing.m,
    }
});

export default HistoryScreen;
