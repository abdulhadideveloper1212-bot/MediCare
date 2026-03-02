import React, { useState, useEffect, useContext } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
    Switch,
    ActivityIndicator,
    Image,
    SafeAreaView,
    StatusBar,
    Modal,
    KeyboardAvoidingView,
    Platform
} from 'react-native';
import {
    User,
    Mail,
    Phone,
    Calendar,
    Bell,
    Moon,
    Lock,
    LogOut,
    ChevronRight,
    HelpCircle,
    ShieldCheck,
    Edit3,
    X,
    Sun
} from 'lucide-react-native';
import { AuthContext } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import api from '../services/api';
import { Colors, Spacing, BorderRadius, Shadows } from '../constants/Theme';
import ScreenHeader from '../components/ScreenHeader';
import Card from '../components/Card';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';
import Toast from 'react-native-toast-message';

const ProfileScreen = ({ navigation }) => {
    const { user, setUser, logout } = useContext(AuthContext);
    const { isDarkMode, toggleTheme, colors } = useTheme();
    const [loading, setLoading] = useState(false);
    const [notifications, setNotifications] = useState(true);

    // Edit Modal State
    const [isEditModalVisible, setIsEditModalVisible] = useState(false);
    const [editName, setEditName] = useState(user?.name || '');
    const [editEmail, setEditEmail] = useState(user?.email || '');
    const [editPhone, setEditPhone] = useState(user?.phone || '');
    const [updateLoading, setUpdateLoading] = useState(false);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const response = await api.get('/users/profile');
            setUser(prev => ({ ...prev, ...response.data }));
            setEditName(response.data.name);
            setEditEmail(response.data.email);
            setEditPhone(response.data.phone || '');
        } catch (error) {
            console.error('Error fetching profile', error);
        }
    };

    const handleUpdateProfile = async () => {
        if (!editName || !editEmail) {
            Toast.show({
                type: 'error',
                text1: 'Validation Error',
                text2: 'Name and Email are required.'
            });
            return;
        }

        setUpdateLoading(true);
        try {
            const response = await api.put('/users/profile', {
                name: editName,
                email: editEmail,
                phone: editPhone
            });

            setUser(prev => ({ ...prev, ...response.data }));
            setIsEditModalVisible(false);

            Toast.show({
                type: 'success',
                text1: 'Profile Updated',
                text2: 'Your changes have been saved successfully.'
            });
        } catch (error) {
            Toast.show({
                type: 'error',
                text1: 'Update Failed',
                text2: error.response?.data?.message || 'Something went wrong'
            });
        } finally {
            setUpdateLoading(false);
        }
    };

    const SettingItem = ({ icon, label, value, onToggle, showArrow = true, onPress, color = Colors.primary }) => (
        <TouchableOpacity
            style={styles.settingItem}
            onPress={onPress}
            disabled={!onPress}
            activeOpacity={0.7}
        >
            <View style={styles.settingLeft}>
                <View style={[styles.settingIcon, { backgroundColor: color + '15' }]}>
                    {icon}
                </View>
                <Text style={[styles.settingLabel, { color: colors.textPrimary }]}>{label}</Text>
            </View>
            <View style={styles.settingRight}>
                {onToggle !== undefined ? (
                    <Switch
                        value={value}
                        onValueChange={onToggle}
                        trackColor={{ false: '#CBD5E0', true: Colors.primary + '80' }}
                        thumbColor={value ? Colors.primary : '#F4F7FA'}
                    />
                ) : (
                    <>
                        {value !== undefined && <Text style={[styles.settingValue, { color: colors.textSecondary }]}>{value}</Text>}
                        {showArrow && <ChevronRight size={20} color={colors.textSecondary} />}
                    </>
                )}
            </View>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
            <ScreenHeader title="My Profile" />

            <ScrollView
                showsVerticalScrollIndicator={false}
                contentContainerStyle={styles.scrollContent}
            >
                {/* Hero Section */}
                <View style={[styles.heroSection, { backgroundColor: colors.cardBackground }]}>
                    <View style={styles.avatarWrapper}>
                        <View style={styles.avatar}>
                            <User size={60} color={Colors.white} />
                        </View>
                        <TouchableOpacity
                            style={styles.editAvatar}
                            onPress={() => setIsEditModalVisible(true)}
                        >
                            <Edit3 size={16} color={Colors.white} />
                        </TouchableOpacity>
                    </View>
                    <Text style={[styles.userName, { color: colors.textPrimary }]}>{user?.name || 'MediCare User'}</Text>
                    <Text style={[styles.userEmail, { color: colors.textSecondary }]}>{user?.email || 'user@example.com'}</Text>

                    <TouchableOpacity
                        style={[styles.editProfileBtn, { backgroundColor: isDarkMode ? '#2D3748' : '#F0F7FF' }]}
                        onPress={() => setIsEditModalVisible(true)}
                    >
                        <Text style={styles.editProfileText}>Edit Profile</Text>
                    </TouchableOpacity>
                </View>

                {/* Personal Information */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Personal Information</Text>
                    <Card style={styles.settingsCard}>
                        <SettingItem
                            icon={<Phone size={20} color={Colors.primary} />}
                            label="Phone Number"
                            value={user?.phone || 'Not provided'}
                            showArrow={false}
                        />
                        <View style={[styles.divider, { backgroundColor: colors.border }]} />
                        <SettingItem
                            icon={<Calendar size={20} color={Colors.secondary} />}
                            label="Member Since"
                            value="Feb 2024"
                            showArrow={false}
                            color={Colors.secondary}
                        />
                        <View style={[styles.divider, { backgroundColor: colors.border }]} />
                        <SettingItem
                            icon={<Mail size={20} color={Colors.accent} />}
                            label="Email"
                            value={user?.email}
                            showArrow={false}
                            color={Colors.accent}
                        />
                    </Card>
                </View>

                {/* Settings & App */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>App Settings</Text>
                    <Card style={styles.settingsCard}>
                        <SettingItem
                            icon={<Bell size={20} color={Colors.primary} />}
                            label="Notifications"
                            value={notifications}
                            onToggle={setNotifications}
                        />
                        <View style={[styles.divider, { backgroundColor: colors.border }]} />
                        <SettingItem
                            icon={isDarkMode ? <Moon size={20} color="#94A3B8" /> : <Sun size={20} color="#FFD700" />}
                            label="Dark Mode"
                            value={isDarkMode}
                            onToggle={toggleTheme}
                            color={isDarkMode ? "#94A3B8" : "#FFD700"}
                        />
                        <View style={[styles.divider, { backgroundColor: colors.border }]} />
                        <SettingItem
                            icon={<HelpCircle size={20} color="#FF9F43" />}
                            label="Help & Support"
                            onPress={() => navigation.navigate('Help')}
                            color="#FF9F43"
                        />
                        <View style={[styles.divider, { backgroundColor: colors.border }]} />
                        <SettingItem
                            icon={<ShieldCheck size={20} color={Colors.accent} />}
                            label="Security & Privacy"
                            onPress={() => { }}
                            color={Colors.accent}
                        />
                    </Card>
                </View>

                {/* Logout Button */}
                <TouchableOpacity
                    style={[styles.logoutBtn, { backgroundColor: isDarkMode ? '#451D1D' : '#FFF5F5', borderColor: isDarkMode ? '#632525' : '#FFEBEB' }]}
                    onPress={logout}
                    activeOpacity={0.8}
                >
                    <LogOut size={22} color={Colors.error} />
                    <Text style={styles.logoutText}>Logout</Text>
                </TouchableOpacity>

                <View style={styles.footer}>
                    <Text style={[styles.versionText, { color: colors.textSecondary }]}>MediCare Expo v1.1.0</Text>
                    <Text style={[styles.footerNote, { color: colors.textSecondary }]}>© 2024 MediCare Inc. All rights reserved.</Text>
                </View>
            </ScrollView>

            {/* Edit Profile Modal */}
            <Modal
                visible={isEditModalVisible}
                animationType="slide"
                transparent={true}
                onRequestClose={() => setIsEditModalVisible(false)}
            >
                <KeyboardAvoidingView
                    behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                    style={styles.modalOverlay}
                >
                    <View style={[styles.modalContent, { backgroundColor: colors.cardBackground }]}>
                        <View style={styles.modalHeader}>
                            <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>Edit Profile</Text>
                            <TouchableOpacity
                                onPress={() => setIsEditModalVisible(false)}
                                style={styles.closeBtn}
                            >
                                <X size={24} color={colors.textPrimary} />
                            </TouchableOpacity>
                        </View>

                        <ScrollView showsVerticalScrollIndicator={false}>
                            <CustomInput
                                label="Full Name"
                                placeholder="Enter your name"
                                value={editName}
                                onChangeText={setEditName}
                                icon={<User size={20} color={colors.textSecondary} />}
                            />

                            <CustomInput
                                label="Email Address"
                                placeholder="Enter your email"
                                value={editEmail}
                                onChangeText={setEditEmail}
                                keyboardType="email-address"
                                icon={<Mail size={20} color={colors.textSecondary} />}
                            />

                            <CustomInput
                                label="Phone Number"
                                placeholder="Enter your phone"
                                value={editPhone}
                                onChangeText={setEditPhone}
                                keyboardType="phone-pad"
                                icon={<Phone size={20} color={colors.textSecondary} />}
                            />

                            <View style={styles.modalButtonContainer}>
                                <CustomButton
                                    title="Save Changes"
                                    onPress={handleUpdateProfile}
                                    loading={updateLoading}
                                />
                                <TouchableOpacity
                                    style={styles.cancelBtn}
                                    onPress={() => setIsEditModalVisible(false)}
                                >
                                    <Text style={styles.cancelBtnText}>Cancel</Text>
                                </TouchableOpacity>
                            </View>
                        </ScrollView>
                    </View>
                </KeyboardAvoidingView>
            </Modal>

            <Toast />
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        paddingBottom: 120,
    },
    heroSection: {
        alignItems: 'center',
        paddingVertical: Spacing.xl,
        borderBottomLeftRadius: 40,
        borderBottomRightRadius: 40,
        ...Shadows.soft,
    },
    avatarWrapper: {
        position: 'relative',
        marginBottom: Spacing.m,
    },
    avatar: {
        width: 110,
        height: 110,
        borderRadius: 55,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: '#F0F7FF',
    },
    editAvatar: {
        position: 'absolute',
        bottom: 5,
        right: 5,
        backgroundColor: Colors.secondary,
        width: 32,
        height: 32,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: '#FFFFFF',
    },
    userName: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 4,
    },
    userEmail: {
        fontSize: 14,
        marginBottom: Spacing.m,
    },
    editProfileBtn: {
        paddingHorizontal: 24,
        paddingVertical: 10,
        borderRadius: 20,
    },
    editProfileText: {
        color: Colors.primary,
        fontWeight: 'bold',
        fontSize: 14,
    },
    section: {
        paddingHorizontal: Spacing.l,
        marginTop: Spacing.xl,
    },
    sectionTitle: {
        fontSize: 16,
        fontWeight: 'bold',
        marginBottom: Spacing.m,
        marginLeft: 4,
    },
    settingsCard: {
        padding: 0,
        overflow: 'hidden',
    },
    settingItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: Spacing.m,
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    settingIcon: {
        width: 40,
        height: 40,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.m,
    },
    settingLabel: {
        fontSize: 15,
        fontWeight: '600',
    },
    settingRight: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    settingValue: {
        fontSize: 14,
        marginRight: 8,
    },
    divider: {
        height: 1,
        marginLeft: 70,
    },
    logoutBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: Spacing.xl,
        marginHorizontal: Spacing.l,
        height: 60,
        borderRadius: BorderRadius.l,
        borderWidth: 1,
    },
    logoutText: {
        color: Colors.error,
        fontWeight: 'bold',
        fontSize: 16,
        marginLeft: 10,
    },
    footer: {
        alignItems: 'center',
        marginTop: Spacing.xxl,
        marginBottom: 20,
    },
    versionText: {
        fontSize: 12,
        fontWeight: '600',
    },
    footerNote: {
        fontSize: 11,
        marginTop: 4,
        opacity: 0.6,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: Spacing.l,
        paddingBottom: Platform.OS === 'ios' ? 40 : Spacing.l,
        maxHeight: '90%',
    },
    modalHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: Spacing.xl,
    },
    modalTitle: {
        fontSize: 22,
        fontWeight: 'bold',
    },
    closeBtn: {
        padding: 5,
    },
    modalButtonContainer: {
        marginTop: Spacing.l,
    },
    cancelBtn: {
        marginTop: Spacing.m,
        alignItems: 'center',
        paddingVertical: 10,
    },
    cancelBtnText: {
        color: Colors.textSecondary,
        fontSize: 16,
        fontWeight: '600',
    }
});

export default ProfileScreen;
