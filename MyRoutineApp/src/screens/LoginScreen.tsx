import { useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../utils/types';
import { translations } from '../utils/translations';
import { COLORS } from '../theme/colors';
import { LAYOUT } from '../theme/layout';
import CustomInput from '../components/CustomInput';
import CustomButton from '../components/CustomButton';

type NavProp = NativeStackNavigationProp<RootStackParamList>;
const T = translations.es; // Atajo para no escribir translations.es cada vez

export default function LoginScreen() {
  const navigation = useNavigation<NavProp>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const handleLogin = () => {
    let newErrors: { email?: string; password?: string } = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email) newErrors.email = 'El correo es obligatorio';
    else if (!emailRegex.test(email)) newErrors.email = 'Ingresa un correo válido';

    if (!password) newErrors.password = 'La contraseña es obligatoria';
    else if (password.length < 6) newErrors.password = 'Mínimo 6 caracteres';

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      navigation.navigate('MainTabs');
    }
  };

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image source={require('../../assets/icon.png')} style={styles.logo} />
        
        {/* Usamos las traducciones */}
        <Text style={styles.title}>{T.welcome}</Text>
        <Text style={styles.subtitle}>{T.loginSubtitle}</Text>

        <CustomInput 
          label={T.emailLabel} 
          value={email} 
          onChangeText={setEmail} 
          placeholder={T.emailPlaceholder} 
          keyboardType="email-address" 
          error={errors.email} 
        />
        <CustomInput 
          label={T.passwordLabel} 
          value={password} 
          onChangeText={setPassword} 
          placeholder="********" 
          secureTextEntry={true} 
          error={errors.password} 
        />

        <CustomButton title={T.loginBtn} onPress={handleLogin} />

        <TouchableOpacity onPress={() => navigation.navigate('Register')} style={styles.linkContainer}>
          <Text style={styles.linkText}>
            {T.noAccount} <Text style={styles.linkBold}>{T.registerLink}</Text>
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },
  scrollContent: { flexGrow: 1, justifyContent: 'center', padding: 20 },
  logo: { width: 100, height: 100, alignSelf: 'center', marginBottom: 20 },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', color: COLORS.textDark },
  subtitle: { fontSize: 16, textAlign: 'center', color: COLORS.textGray, marginBottom: 30 },
  linkContainer: { marginTop: 20, alignItems: 'center' },
  linkText: { color: COLORS.textGray, fontSize: 14 },
  linkBold: { color: COLORS.primary, fontWeight: 'bold' },
});