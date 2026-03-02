import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Animated,
    LayoutAnimation,
    Platform,
    UIManager,
    TextInput
} from 'react-native';
import { ChevronDown, Search, Mail, MessageCircle, ArrowLeft } from 'lucide-react-native';
import { Colors, Spacing, BorderRadius, Shadows } from '../constants/Theme';
import ScreenHeader from '../components/ScreenHeader';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const FAQItem = ({ question, answer }) => {
    const [expanded, setExpanded] = useState(false);

    const toggleExpand = () => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpanded(!expanded);
    };

    return (
        <TouchableOpacity
            style={[styles.faqCard, expanded && styles.faqCardExpanded]}
            onPress={toggleExpand}
            activeOpacity={0.7}
        >
            <View style={styles.faqHeader}>
                <Text style={styles.question}>{question}</Text>
                <Animated.View style={{ transform: [{ rotate: expanded ? '180deg' : '0deg' }] }}>
                    <ChevronDown size={20} color={Colors.textPrimary} />
                </Animated.View>
            </View>
            {expanded && (
                <View style={styles.answerContainer}>
                    <Text style={styles.answer}>{answer}</Text>
                </View>
            )}
        </TouchableOpacity>
    );
};

const HelpScreen = ({ navigation }) => {
    const [searchQuery, setSearchQuery] = useState('');

    const faqs = [
        {
            question: "How to book an appointment?",
            answer: "Go to the Appointments tab, select your preferred doctor, choose an available date and time slot, and confirm your booking."
        },
        {
            question: "How to upload medical records?",
            answer: "Navigate to the Records tab and click the '+' floating button. You can then select a file from your device and add a title."
        },
        {
            question: "How to cancel an appointment?",
            answer: "In the Appointments tab, scroll to your previous or upcoming appointments. You can view details and select the cancel option if available."
        },
        {
            question: "How is my data secured?",
            answer: "MediCare uses industry-standard encryption and secure MongoDB Atlas cloud storage to ensure your medical history remains private and safe."
        }
    ];

    const filteredFaqs = faqs.filter(faq =>
        faq.question.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <View style={styles.container}>
            <ScreenHeader
                title="Help & Support"
                showBack={true}
                subtitle="We're here to help you"
            />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                <View style={styles.searchBox}>
                    <Search size={20} color={Colors.textSecondary} style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search for FAQs..."
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
                    {filteredFaqs.map((faq, index) => (
                        <FAQItem key={index} {...faq} />
                    ))}
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Still need help?</Text>
                    <View style={styles.contactContainer}>
                        <TouchableOpacity style={styles.contactCard}>
                            <View style={[styles.iconBox, { backgroundColor: '#E3F2FD' }]}>
                                <Mail size={24} color={Colors.primary} />
                            </View>
                            <Text style={styles.contactLabel}>Email Support</Text>
                            <Text style={styles.contactValue}>support@medicare.com</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.contactCard}>
                            <View style={[styles.iconBox, { backgroundColor: '#E8F5E9' }]}>
                                <MessageCircle size={24} color={Colors.accent} />
                            </View>
                            <Text style={styles.contactLabel}>Live Chat</Text>
                            <Text style={styles.contactValue}>Agent Offline</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    scrollContent: {
        padding: Spacing.l,
        paddingBottom: 100,
    },
    searchBox: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.l,
        paddingHorizontal: Spacing.m,
        height: 50,
        marginBottom: Spacing.l,
        ...Shadows.soft,
    },
    searchIcon: {
        marginRight: Spacing.s,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: Colors.textPrimary,
    },
    section: {
        marginBottom: Spacing.xl,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: Spacing.m,
    },
    faqCard: {
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.m,
        padding: Spacing.m,
        marginBottom: Spacing.s,
        ...Shadows.soft,
    },
    faqCardExpanded: {
        borderColor: Colors.primary,
        borderWidth: 1,
    },
    faqHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    question: {
        fontSize: 15,
        fontWeight: '600',
        color: Colors.textPrimary,
        flex: 1,
        marginRight: Spacing.s,
    },
    answerContainer: {
        marginTop: Spacing.m,
        paddingTop: Spacing.m,
        borderTopWidth: 1,
        borderTopColor: '#F0F0F0',
    },
    answer: {
        fontSize: 14,
        color: Colors.textSecondary,
        lineHeight: 20,
    },
    contactContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    contactCard: {
        backgroundColor: Colors.white,
        borderRadius: BorderRadius.l,
        padding: Spacing.m,
        width: '48%',
        alignItems: 'center',
        ...Shadows.soft,
    },
    iconBox: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.s,
    },
    contactLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: Colors.textPrimary,
    },
    contactValue: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginTop: 2,
    }
});

export default HelpScreen;
