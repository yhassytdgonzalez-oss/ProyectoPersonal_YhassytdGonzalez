import { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../utils/types';
import { useAuth } from '../contexts/AuthContext';
import { i18n } from '../contexts/LanguageContext';
import { COLORS } from '../theme/colors';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export default function LoginScreen() {
  const navigation = useNavigation<NavProp>();
  const { login } = useAuth(); // <-- Traemos la función login de Supabase
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    let newErrors: { email?: string; password?: string } = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) newErrors.email = 'El correo es obligatorio';
    else if (!emailRegex.test(email)) newErrors.email = 'Ingresa un correo válido';
    if (!password) newErrors.password = 'La contraseña es obligatoria';

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    try {
      setLoading(true);
      await login(email, password); // <-- Llamamos a Supabase
      navigation.navigate('MainTabs');
    } catch (error: any) {
      Alert.alert('Error de inicio de sesión', error.message || 'Credenciales incorrectas');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image source={require('../../assets/icon.png')} style={styles.logo} />
        
        {/* Usamos i18n.t() para traducir */}
        <Text style={styles.title}>{i18n.t('welcome')}</Text>
        <Text style={styles.subtitle}>{i18n.t('loginSubtitle')}</Text>

        <CustomInput label={i18n.t('emailLabel')} value={email} onChangeText={setEmail} placeholder="ejemplo@correo.com" keyboardType="email-address" error={errors.email} />
        <CustomInput label={i18n.t('passwordLabel')} value={password} onChangeText={setPassword} placeholder="********" secureTextEntry={true} error={errors.password} />

        <CustomButton title={loading ? "Cargando..." : i18n.t('loginBtn')} onPress={handleLogin} />

        <TouchableOpacity onPress={() => navigation.navigate('Register')} style={styles.linkContainer}>
          <Text style={styles.linkText}>
            {i18n.t('noAccount')} <Text style={styles.linkBold}>{i18n.t('registerLink')}</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContent: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  logo: { width: 100, height: 100, alignSelf: 'center', marginBottom: 20 },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: COLORS.textDark },
  subtitle: { fontSize: 16, textAlign: 'center', color: COLORS.textGray, marginBottom: 30 },
  linkContainer: { marginTop: 20, alignItems: 'center' },
  linkText: { color: COLORS.textGray, fontSize: 14 },
  linkBold: { color: COLORS.primary, fontWeight: 'bold' },
});