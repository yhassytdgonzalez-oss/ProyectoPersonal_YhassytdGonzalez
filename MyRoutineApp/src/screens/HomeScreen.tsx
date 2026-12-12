import { View, Text, StyleSheet, Image, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../utils/types';
import CustomButton from '../components/CustomButton';
import { useTheme } from '../contexts/ThemeContext';
import { i18n } from '../contexts/LanguageContext';
import { useMovements } from '../contexts/MovementsContext';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export default function HomeScreen() {
  const navigation = useNavigation<NavProp>();
  const { colors } = useTheme();
  const { balance, isLoading } = useMovements();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Image source={require('../../assets/icon.png')} style={styles.logo} />
      
      <Text style={[styles.title, { color: colors.textDark }]}>{i18n.t('appName')}</Text>
      
      <View style={[styles.card, { backgroundColor: balance >= 0 ? colors.primary : colors.danger }]}>
        <Text style={[styles.cardLabel, { color: colors.white }]}>{i18n.t('availableBalance')}</Text>
        
        {isLoading ? (
          <ActivityIndicator size="large" color={colors.white} />
        ) : (
          <Text style={[styles.cardAmount, { color: colors.white }]}>
            L {balance.toFixed(2)}
          </Text>
        )}
      </View>

      <CustomButton 
        title={i18n.t('addMovementBtn')} 
        onPress={() => navigation.navigate('MovementForm')} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', padding: 20 },
  logo: { width: 80, height: 80, marginTop: 40, marginBottom: 10 },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 30 },
  card: { width: '100%', padding: 30, borderRadius: 15, alignItems: 'center', marginBottom: 30, flexDirection: 'column' },
  cardLabel: { fontSize: 16, marginBottom: 10 },
  cardAmount: { fontSize: 36, fontWeight: 'bold' },
});