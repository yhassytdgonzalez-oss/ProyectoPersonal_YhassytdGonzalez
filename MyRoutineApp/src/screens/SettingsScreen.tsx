import { View, Text, StyleSheet, Switch } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage, i18n } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import CustomButton from '../components/CustomButton';
import { useNavigation } from '@react-navigation/native';

export default function SettingsScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const { language, changeLanguage } = useLanguage();
  const { logout } = useAuth();
  const navigation = useNavigation<any>();

  const handleLogout = async () => {
    await logout();
    navigation.navigate('Login');
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.textDark }]}>
        {language === 'es' ? 'Ajustes' : 'Settings'}
      </Text>

      {/* Toggle de Tema */}
      <View style={[styles.row, { borderBottomColor: colors.border }]}>
        <Text style={{ color: colors.textDark, fontSize: 16 }}>
          {language === 'es' ? 'Modo Oscuro' : 'Dark Mode'}
        </Text>
        <Switch value={isDark} onValueChange={toggleTheme} />
      </View>

      {/* Toggle de Idioma */}
      <View style={[styles.row, { borderBottomColor: colors.border }]}>
        <Text style={{ color: colors.textDark, fontSize: 16 }}>
          {language === 'es' ? 'Idioma' : 'Language'}
        </Text>
        <Switch
          value={language === 'en'}
          onValueChange={(val) => changeLanguage(val ? 'en' : 'es')}
        />
      </View>

      <View style={{ marginTop: 40 }}>
        <CustomButton title={language === 'es' ? 'Cerrar Sesión' : 'Log Out'} variant="secondary" onPress={handleLogout} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 30 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 20, borderBottomWidth: 1 },
});