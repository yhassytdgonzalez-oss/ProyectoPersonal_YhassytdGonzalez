import { useState } from 'react';
import { Text, StyleSheet, ScrollView, View, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList, MovementType } from '../../utils/types';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { useTheme } from '../../contexts/ThemeContext';
import { i18n } from '../../contexts/LanguageContext';
import { useMovements } from '../../contexts/MovementsContext';

type NavProp = NativeStackNavigationProp<RootStackParamList>;

export default function MovementForm() {
  const navigation = useNavigation<NavProp>();
  const { colors } = useTheme();
  const { addMovement } = useMovements();
  const [type, setType] = useState<MovementType>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!amount || !category) {
      setError('El monto y la categoría son obligatorios');
      return;
    }
    if (isNaN(Number(amount)) || Number(amount) <= 0) {
      setError('El monto debe ser mayor a 0');
      return;
    }

    try {
      setLoading(true);
      await addMovement(type, amount, category);
      navigation.goBack();
    } catch (error: any) {
      setError(error.message || 'Error al guardar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <Text style={[styles.title, { color: colors.textDark }]}>{i18n.t('newMovement')}</Text>
      
      <View style={styles.typeSelector}>
        <TouchableOpacity 
          style={[styles.typeBtn, { backgroundColor: type === 'expense' ? colors.danger : colors.card }]} 
          onPress={() => setType('expense')}
        >
          <Text style={[styles.typeText, { color: type === 'expense' ? colors.white : colors.textDark }]}>{i18n.t('expense')}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.typeBtn, { backgroundColor: type === 'income' ? colors.success : colors.card }]} 
          onPress={() => setType('income')}
        >
          <Text style={[styles.typeText, { color: type === 'income' ? colors.white : colors.textDark }]}>{i18n.t('income')}</Text>
        </TouchableOpacity>
      </View>

      <CustomInput label={i18n.t('amountLabel')} value={amount} onChangeText={setAmount} placeholder="Ej: 150.50" keyboardType="numeric" error={error} />
      <CustomInput label={i18n.t('categoryLabel')} value={category} onChangeText={setCategory} placeholder="Ej: Comida..." />
      
      <CustomButton title={loading ? "Cargando..." : i18n.t('saveBtn')} onPress={handleSave} />
      <CustomButton title={i18n.t('cancelBtn')} variant="secondary" onPress={() => navigation.goBack()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  typeSelector: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 20 },
  typeBtn: { flex: 1, padding: 12, alignItems: 'center', marginHorizontal: 5, borderRadius: 10 },
  typeText: { fontWeight: 'bold' },
});