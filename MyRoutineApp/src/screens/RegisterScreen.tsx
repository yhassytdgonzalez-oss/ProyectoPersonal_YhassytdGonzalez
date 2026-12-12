import { useState } from 'react';
import { Text, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../utils/types';
import { useAuth } from '../contexts/AuthContext';
import { i18n } from '../contexts/LanguageContext';
import { COLORS } from '../theme/colors';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export default function RegisterScreen() {
  const navigation = useNavigation<NavProp>();
  const { register } = useAuth();
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    let newErrors: any = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) newErrors.name = 'El nombre es obligatorio';
    if (!email.trim()) newErrors.email = 'El correo es obligatorio';
    else if (!emailRegex.test(email)) newErrors.email = 'Correo inválido';
    if (!phone.trim()) newErrors.phone = 'El teléfono es obligatorio';
    else if (isNaN(Number(phone)) || phone.length < 8) newErrors.phone = 'Teléfono inválido';
    if (password.length < 6) newErrors.password = 'Mínimo 6 caracteres';

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      setLoading(true);
      await register(email, password);
      Alert.alert('Éxito', 'Cuenta creada correctamente');
      navigation.goBack();
    } catch (error: any) {
      Alert.alert('Error al registrar', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>{i18n.t('registerTitle')}</Text>
        
        <CustomInput label={i18n.t('nameLabel')} value={name} onChangeText={setName} placeholder="Ej: Juan Pérez" error={errors.name} />
        <CustomInput label={i18n.t('emailLabel')} value={email} onChangeText={setEmail} placeholder="ejemplo@correo.com" keyboardType="email-address" error={errors.email} />
        <CustomInput label={i18n.t('phoneLabel')} value={phone} onChangeText={setPhone} placeholder="Ej: 88888888" keyboardType="phone-pad" error={errors.phone} />
        <CustomInput label={i18n.t('passwordLabel')} value={password} onChangeText={setPassword} placeholder="Mínimo 6 caracteres" secureTextEntry={true} error={errors.password} />

        <CustomButton title={loading ? "Registrando..." : i18n.t('registerBtn')} onPress={handleRegister} />
        
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.linkContainer}>
          <Text style={styles.linkText}>{i18n.t('hasAccount')} <Text style={styles.linkBold}>{i18n.t('loginLink')}</Text></Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: COLORS.textDark, marginBottom: 30 },
  linkContainer: { marginTop: 20, alignItems: 'center' },
  linkText: { color: COLORS.textGray, fontSize: 14 },
  linkBold: { color: COLORS.primary, fontWeight: 'bold' },
});