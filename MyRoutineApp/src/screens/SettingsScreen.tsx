import { View, Text, StyleSheet, Switch, TouchableOpacity, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTheme } from '../contexts/ThemeContext';
import { useLanguage, i18n } from '../contexts/LanguageContext';
import { useAuth } from '../contexts/AuthContext';
import CustomButton from '../components/CustomButton';

export default function SettingsScreen() {
  const navigation = useNavigation<any>();
  const { colors, isDark, toggleTheme } = useTheme();
  const { language, changeLanguage } = useLanguage();
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      navigation.navigate('Login');
    } catch (error) {
      Alert.alert('Error', 'No se pudo cerrar sesión');
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.textDark }]}>
        {i18n.t('settingsTitle')}
      </Text>

      {/* --- SWITCH DE MODO OSCURO --- */}
      <View style={[styles.row, { borderBottomColor: colors.border }]}>
        <Text style={[styles.rowText, { color: colors.textDark }]}>
          {i18n.t('darkMode')}
        </Text>
        <Switch
          trackColor={{ false: '#767577', true: colors.primary }}
          thumbColor={isDark ? '#fff' : '#f4f3f4'}
          onValueChange={toggleTheme}
          value={isDark}
        />
      </View>

      {/* --- SWITCH DE IDIOMA --- */}
      <View style={[styles.row, { borderBottomColor: colors.border }]}>
        <Text style={[styles.rowText, { color: colors.textDark }]}>
          {i18n.t('languageLabel')}
        </Text>
        <Switch
          trackColor={{ false: '#767577', true: colors.primary }}
          thumbColor={language === 'en' ? '#fff' : '#f4f3f4'}
          onValueChange={(value) => changeLanguage(value ? 'en' : 'es')}
          value={language === 'en'}
        />
      </View>

      {/* --- BOTÓN DE CERRAR SESIÓN --- */}
      <View style={styles.logoutContainer}>
        <CustomButton
          title={i18n.t('logoutBtn')}
          variant="secondary"
          onPress={handleLogout}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 20,
    borderBottomWidth: 1,
  },
  rowText: {
    fontSize: 16,
    fontWeight: '500',
  },
  logoutContainer: {
    marginTop: 40,
  },
});