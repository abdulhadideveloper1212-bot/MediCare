import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
    Animated,
    Image,
    Alert
} from 'react-native';
import { Calendar as RNCalendar } from 'react-native-calendars';
import { Colors, Spacing, BorderRadius, Shadows } from '../constants/Theme';
import api from '../services/api';
import ScreenHeader from '../components/ScreenHeader';
import CustomButton from '../components/CustomButton';
import Card from '../components/Card';
import SectionHeader from '../components/SectionHeader';
import { Calendar as CalendarIcon, Clock, User, CheckCircle } from 'lucide-react-native';
import Toast from 'react-native-toast-message';
import { useTheme } from '../context/ThemeContext';

const BookAppointmentScreen = ({ navigation }) => {
    const { colors } = useTheme();
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [selectedDate, setSelectedDate] = useState('');
    const [selectedTime, setSelectedTime] = useState(null);
    const [loading, setLoading] = useState(false);
    const [history, setHistory] = useState([]);

    const doctors = [
        { id: 1, name: 'Dr.Abdul Hadi', specialty: 'Cardiologist', rating: 4.8, image: null },
        { id: 2, name: 'Dr. Muhammad Wasil', specialty: 'Neurologist', rating: 4.9, image: null },
        { id: 3, name: 'Dr. Maryam', specialty: 'Pediatrician', rating: 4.7, image: null },
        { id: 3, name: 'Dr. Ayesha', specialty: 'Dentist', rating: 4.7, image: null },
    ];

    const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];

    useEffect(() => {
        fetchHistory();
        // Default to today's date in YYYY-MM-DD format
        const today = new Date().toISOString().split('T')[0];
        setSelectedDate(today);
    }, []);

    const fetchHistory = async () => {
        try {
            const res = await api.get('/appointments/upcoming');
            setHistory(res.data);
        } catch (error) {
            console.error('History fetch error:', error);
        }
    };

    const handleBooking = async () => {
        if (!selectedDoctor || !selectedDate || !selectedTime) {
            Toast.show({
                type: 'error',
                text1: 'Incomplete Booking',
                text2: 'Please select a doctor, date, and time slot.'
            });
            return;
        }

        setLoading(true);
        try {
            await api.post('/appointments/book', {
                doctorName: selectedDoctor.name,
                date: selectedDate,
                time: selectedTime
            });

            Toast.show({
                type: 'success',
                text1: 'Success!',
                text2: 'Your appointment has been booked.'
            });

            fetchHistory();
            // Reset selection partially
            setSelectedTime(null);
            setSelectedDoctor(null);

            setTimeout(() => {
                navigation.navigate('MainTabs', { screen: 'Dashboard' });
            }, 1500);
        } catch (error) {
            const message = error.response?.data?.message || 'Failed to book appointment';
            Toast.show({
                type: 'error',
                text1: 'Booking Failed',
                text2: message
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <ScreenHeader
                title="Book Appointment"
                showBack={true}
                subtitle="Schedule your doctor visit"
            />

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>

                {/* Doctor Selection */}
                <SectionHeader title="Select Doctor" />
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.docList}>
                    {doctors.map((doc) => (
                        <TouchableOpacity
                            key={doc.id}
                            style={[
                                styles.doctorCard,
                                selectedDoctor?.id === doc.id && styles.selectedDoctorCard
                            ]}
                            onPress={() => setSelectedDoctor(doc)}
                        >
                            <View style={styles.docAvatar}>
                                <User color={selectedDoctor?.id === doc.id ? Colors.white : Colors.primary} size={30} />
                            </View>
                            <Text style={[styles.docName, selectedDoctor?.id === doc.id && styles.selectedText]}>{doc.name}</Text>
                            <Text style={[styles.docSpecialty, selectedDoctor?.id === doc.id && styles.selectedSubtext]}>{doc.specialty}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>

                {/* Date Selection - Integrated Full Calendar */}
                <SectionHeader title="Select Date" />
                <View style={styles.calendarContainer}>
                    <RNCalendar
                        onDayPress={day => setSelectedDate(day.dateString)}
                        markedDates={{
                            [selectedDate]: { selected: true, disableTouchEvent: true, selectedColor: Colors.primary }
                        }}
                        theme={{
                            backgroundColor: '#ffffff',
                            calendarBackground: '#ffffff',
                            textSectionTitleColor: '#b6c1cd',
                            selectedDayBackgroundColor: Colors.primary,
                            selectedDayTextColor: '#ffffff',
                            todayTextColor: Colors.primary,
                            dayTextColor: '#2d4150',
                            textDisabledColor: '#d9e1e8',
                            dotColor: Colors.primary,
                            selectedDotColor: '#ffffff',
                            arrowColor: Colors.primary,
                            monthTextColor: Colors.textPrimary,
                            indicatorColor: Colors.primary,
                            textDayFontWeight: '600',
                            textMonthFontWeight: 'bold',
                            textDayHeaderFontWeight: '600',
                            textDayFontSize: 14,
                            textMonthFontSize: 16,
                            textDayHeaderFontSize: 12,
                            borderRadius: 16
                        }}
                        style={styles.calendar}
                        minDate={new Date().toISOString().split('T')[0]} // Cannot book past dates
                    />
                </View>

                {/* Time Selection */}
                <SectionHeader title="Select Time" />
                <View style={styles.timeGrid}>
                    {timeSlots.map((slot) => (
                        <TouchableOpacity
                            key={slot}
                            style={[
                                styles.timeSlot,
                                selectedTime === slot && styles.selectedTimeSlot
                            ]}
                            onPress={() => setSelectedTime(slot)}
                        >
                            <Text style={[
                                styles.timeText,
                                selectedTime === slot && styles.selectedText
                            ]}>{slot}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={styles.buttonContainer}>
                    <CustomButton
                        title="Confirm Booking"
                        onPress={handleBooking}
                        loading={loading}
                    />
                </View>

                {/* Recent Bookings */}
                {history.length > 0 && (
                    <View style={styles.historySection}>
                        <SectionHeader title="Recent Bookings" />
                        {history.slice(0, 3).map((appt, index) => (
                            <Card key={index} style={styles.historyCard}>
                                <View style={styles.historyInfo}>
                                    <CheckCircle size={20} color={Colors.success} />
                                    <View style={styles.historyTextContainer}>
                                        <Text style={styles.historyDoc}>{appt.doctorName}</Text>
                                        <Text style={styles.historyDate}>{new Date(appt.date).toLocaleDateString()} • {appt.time}</Text>
                                    </View>
                                </View>
                                <View style={styles.historyStatus}>
                                    <Text style={styles.confirmedText}>Confirmed</Text>
                                </View>
                            </Card>
                        ))}
                    </View>
                )}
            </ScrollView>
            <Toast />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    scrollContent: {
        paddingBottom: 100,
    },
    docList: {
        paddingLeft: Spacing.l,
        paddingBottom: Spacing.s,
    },
    doctorCard: {
        width: 140,
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.l,
        padding: Spacing.m,
        marginRight: Spacing.m,
        alignItems: 'center',
        ...Shadows.soft,
    },
    selectedDoctorCard: {
        backgroundColor: Colors.primary,
    },
    docAvatar: {
        width: 60,
        height: 60,
        borderRadius: 30,
        backgroundColor: '#F0F7FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.s,
    },
    docName: {
        fontSize: 14,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        textAlign: 'center',
    },
    docSpecialty: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    selectedText: {
        color: Colors.white,
    },
    selectedSubtext: {
        color: 'rgba(255,255,255,0.8)',
    },
    calendarContainer: {
        marginHorizontal: Spacing.l,
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.l,
        overflow: 'hidden',
        ...Shadows.soft,
        marginBottom: Spacing.m,
    },
    calendar: {
        borderRadius: BorderRadius.l,
    },
    timeGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        paddingHorizontal: Spacing.l,
        justifyContent: 'space-between',
    },
    timeSlot: {
        width: '30%',
        height: 45,
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.m,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.m,
        ...Shadows.soft,
    },
    selectedTimeSlot: {
        backgroundColor: Colors.primary,
    },
    timeText: {
        fontSize: 13,
        fontWeight: '600',
        color: Colors.textPrimary,
    },
    buttonContainer: {
        paddingHorizontal: Spacing.l,
        marginTop: Spacing.m,
    },
    historySection: {
        marginTop: Spacing.xl,
    },
    historyCard: {
        marginHorizontal: Spacing.l,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: Spacing.m,
        marginBottom: Spacing.s,
    },
    historyInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    historyTextContainer: {
        marginLeft: Spacing.m,
    },
    historyDoc: {
        fontSize: 15,
        fontWeight: '600',
        color: Colors.textPrimary,
    },
    historyDate: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginTop: 2,
    },
    historyStatus: {
        backgroundColor: '#E8F5E9',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
    },
    confirmedText: {
        fontSize: 10,
        color: Colors.success,
        fontWeight: 'bold',
    }
});

export default BookAppointmentScreen;
