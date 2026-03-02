import React, { useState, useEffect, useRef } from 'react';
import {
    View,
    Text,
    StyleSheet,
    FlatList,
    TouchableOpacity,
    ActivityIndicator,
    Platform,
    Modal,
    Animated,
    Dimensions,
    SafeAreaView,
    StatusBar,
    ScrollView
} from 'react-native';
import api from '../services/api';
import { FileText, Plus, Upload, X, File, Shield, Calendar as CalendarIcon } from 'lucide-react-native';
import * as DocumentPicker from 'expo-document-picker';
import { Colors, Spacing, BorderRadius, Shadows } from '../constants/Theme';
import ScreenHeader from '../components/ScreenHeader';
import CustomButton from '../components/CustomButton';
import CustomInput from '../components/CustomInput';
import Card from '../components/Card';
import Toast from 'react-native-toast-message';
import { useTheme } from '../context/ThemeContext';

const { width } = Dimensions.get('window');

const RecordsScreen = () => {
    const { colors, isDarkMode } = useTheme();
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [title, setTitle] = useState('');
    const [selectedFile, setSelectedFile] = useState(null);
    const [modalVisible, setModalVisible] = useState(false);

    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        fetchRecords();
        Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
        }).start();
    }, []);

    const fetchRecords = async () => {
        try {
            const response = await api.get('/records');
            setRecords(response.data);
        } catch (error) {
            console.error('Error fetching records', error);
        } finally {
            setLoading(false);
        }
    };

    const pickDocument = async () => {
        try {
            const result = await DocumentPicker.getDocumentAsync({
                type: '*/*',
                copyToCacheDirectory: true,
            });

            if (!result.canceled && result.assets && result.assets.length > 0) {
                const asset = result.assets[0];
                setSelectedFile(asset);
                if (!title) setTitle(asset.name.split('.')[0]);
            }
        } catch (err) {
            console.error('Error picking document', err);
        }
    };

    const handleUpload = async () => {
        if (!title || !selectedFile) {
            Toast.show({
                type: 'error',
                text1: 'Incomplete',
                text2: 'Please provide a title and select a file.'
            });
            return;
        }

        setUploading(true);
        try {
            const formData = new FormData();
            formData.append('title', title);

            if (Platform.OS === 'web') {
                formData.append('file', selectedFile.file || selectedFile);
            } else {
                formData.append('file', {
                    uri: selectedFile.uri,
                    name: selectedFile.name,
                    type: selectedFile.mimeType || 'application/octet-stream'
                });
            }

            await api.post('/records/upload', formData, {
                headers: { 'Accept': 'application/json' }
            });

            Toast.show({
                type: 'success',
                text1: 'Success!',
                text2: 'Record uploaded successfully.'
            });

            setTitle('');
            setSelectedFile(null);
            setModalVisible(false);
            fetchRecords();
        } catch (error) {
            Toast.show({
                type: 'error',
                text1: 'Upload Failed',
                text2: error.response?.data?.message || 'Check connection'
            });
        } finally {
            setUploading(false);
        }
    };

    const renderRecord = ({ item, index }) => {
        const itemAnim = new Animated.Value(0);
        Animated.timing(itemAnim, {
            toValue: 1,
            duration: 300,
            delay: index * 100,
            useNativeDriver: true,
        }).start();

        return (
            <Animated.View style={{ opacity: itemAnim, transform: [{ translateY: itemAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }}>
                <Card style={styles.recordCard}>
                    <View style={styles.recordIconContainer}>
                        <FileText color={Colors.primary} size={28} />
                    </View>
                    <View style={styles.recordMain}>
                        <Text style={styles.recordTitle} numberOfLines={1}>{item.title}</Text>
                        <View style={styles.recordMeta}>
                            <CalendarIcon size={12} color={Colors.textSecondary} />
                            <Text style={styles.recordDate}>
                                {new Date(item.uploadedAt).toLocaleDateString()}
                            </Text>
                        </View>
                    </View>
                    <TouchableOpacity style={styles.viewButton}>
                        <Text style={styles.viewButtonText}>View</Text>
                    </TouchableOpacity>
                </Card>
            </Animated.View>
        );
    };

    return (
        <SafeAreaView style={[styles.container, { backgroundColor: colors.background }]}>
            <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} />
            <ScreenHeader
                title="My Records"
                subtitle={`${records.length} Documents stored`}
            />

            <View style={[styles.content, { backgroundColor: colors.background }]}>
                {loading ? (
                    <View style={styles.center}>
                        <ActivityIndicator size="large" color={Colors.primary} />
                    </View>
                ) : (
                    <FlatList
                        data={records}
                        renderItem={renderRecord}
                        keyExtractor={item => item._id}
                        contentContainerStyle={styles.list}
                        showsVerticalScrollIndicator={false}
                        ListEmptyComponent={
                            <View style={styles.emptyState}>
                                <View style={[styles.emptyIconCircle, { backgroundColor: isDarkMode ? '#1E293B' : Colors.lightGray }]}>
                                    <Shield size={60} color={isDarkMode ? '#334155' : '#CBD5E0'} strokeWidth={1} />
                                </View>
                                <Text style={[styles.emptyTitle, { color: colors.textPrimary }]}>No Records Found</Text>
                                <Text style={[styles.emptySubtitle, { color: colors.textSecondary }]}>Upload your medical reports, laboratory results, and prescriptions to keep them safe.</Text>
                                <CustomButton
                                    title="Upload First Record"
                                    onPress={() => setModalVisible(true)}
                                    style={styles.emptyButton}
                                />
                            </View>
                        }
                    />
                )}
            </View>

            {/* Floating Action Button */}
            {!modalVisible && (
                <TouchableOpacity
                    style={styles.fab}
                    onPress={() => setModalVisible(true)}
                    activeOpacity={0.8}
                >
                    <Plus color="#FFFFFF" size={30} />
                </TouchableOpacity>
            )}

            {/* Upload Modal */}
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={[styles.modalContent, { backgroundColor: colors.cardBackground }]}>
                        <View style={styles.modalHeader}>
                            <Text style={[styles.modalTitle, { color: colors.textPrimary }]}>Add New Record</Text>
                            <TouchableOpacity onPress={() => setModalVisible(false)}>
                                <X color={colors.textPrimary} size={24} />
                            </TouchableOpacity>
                        </View>

                        <ScrollView style={styles.modalForm}>
                            <CustomInput
                                label="Record Title"
                                placeholder="e.g. Lab Report - May"
                                value={title}
                                onChangeText={setTitle}
                                icon={<File color={Colors.textSecondary} size={20} />}
                            />

                            <Text style={styles.label}>Select File</Text>
                            <TouchableOpacity
                                style={[styles.filePicker, selectedFile && styles.filePickerSelected]}
                                onPress={pickDocument}
                            >
                                <Upload color={selectedFile ? Colors.success : Colors.textSecondary} size={24} />
                                <Text style={[styles.filePickerText, selectedFile && { color: Colors.success }]}>
                                    {selectedFile ? selectedFile.name : "Select Document / PDF"}
                                </Text>
                            </TouchableOpacity>

                            <View style={styles.modalNote}>
                                <Shield size={16} color={Colors.textSecondary} />
                                <Text style={styles.noteText}>Your documents are encrypted and stored securely.</Text>
                            </View>

                            <CustomButton
                                title="Upload Record"
                                onPress={handleUpload}
                                loading={uploading}
                                style={styles.modalButton}
                            />
                        </ScrollView>
                    </View>
                </View>
            </Modal>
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
        paddingBottom: 100,
    },
    recordCard: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: Spacing.m,
        marginBottom: Spacing.s,
    },
    recordIconContainer: {
        width: 54,
        height: 54,
        borderRadius: 14,
        backgroundColor: '#F0F7FF',
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: Spacing.m,
    },
    recordMain: {
        flex: 1,
    },
    recordTitle: {
        fontSize: 16,
        fontWeight: '700',
        color: Colors.textPrimary,
        marginBottom: 4,
    },
    recordMeta: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    recordDate: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginLeft: 4,
    },
    viewButton: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        backgroundColor: '#F5F5F5',
    },
    viewButtonText: {
        fontSize: 12,
        fontWeight: 'bold',
        color: Colors.primary,
    },
    emptyState: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 60,
    },
    emptyIconCircle: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: Colors.white,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: Spacing.l,
        ...Shadows.soft,
    },
    emptyTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: Colors.textPrimary,
        marginBottom: Spacing.s,
    },
    emptySubtitle: {
        fontSize: 14,
        color: Colors.textSecondary,
        textAlign: 'center',
        lineHeight: 22,
        paddingHorizontal: 40,
        marginBottom: Spacing.xl,
    },
    emptyButton: {
        width: 200,
    },
    fab: {
        position: 'absolute',
        bottom: 110,
        right: 24,
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: Colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        ...Shadows.medium,
        zIndex: 10,
    },
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.5)',
        justifyContent: 'flex-end',
    },
    modalContent: {
        backgroundColor: Colors.white,
        borderTopLeftRadius: 30,
        borderTopRightRadius: 30,
        padding: Spacing.l,
        maxHeight: '80%',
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
        color: Colors.textPrimary,
    },
    modalForm: {
        marginBottom: Spacing.m,
    },
    label: {
        fontSize: 14,
        fontWeight: '700',
        color: Colors.textPrimary,
        marginBottom: Spacing.s,
        marginTop: Spacing.s,
    },
    filePicker: {
        height: 100,
        borderWidth: 2,
        borderColor: Colors.border,
        borderStyle: 'dashed',
        borderRadius: BorderRadius.l,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#F8FAFC',
        marginBottom: Spacing.l,
    },
    filePickerSelected: {
        borderColor: Colors.success,
        backgroundColor: '#F0FFF4',
    },
    filePickerText: {
        marginTop: 8,
        color: Colors.textSecondary,
        fontSize: 14,
    },
    modalNote: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#F8F9FA',
        padding: 12,
        borderRadius: 12,
        marginBottom: Spacing.xl,
    },
    noteText: {
        fontSize: 12,
        color: Colors.textSecondary,
        marginLeft: 8,
    },
    modalButton: {
        marginBottom: 40,
    }
});

export default RecordsScreen;
