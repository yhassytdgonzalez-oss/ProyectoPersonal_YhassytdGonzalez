import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';
import { i18n } from '../contexts/LanguageContext';

const MOCK_DATA = [
  { id: '1', type: 'expense', amount: 15.50, category: 'Comida', date: '2023-11-15' },
  { id: '2', type: 'income', amount: 100.00, category: 'Salario', date: '2023-11-14' },
];

export default function MovementsScreen() {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.textDark }]}>{i18n.t('historyTitle')}</Text>
      
      <FlatList
        data={MOCK_DATA}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.item, { backgroundColor: colors.card }]}>
            <View>
              <Text style={[styles.category, { color: colors.textDark }]}>{item.category}</Text>
              <Text style={[styles.date, { color: colors.textGray }]}>{item.date}</Text>
            </View>
            <Text style={[styles.amount, { color: item.type === 'income' ? colors.success : colors.danger }]}>
              {item.type === 'income' ? '+' : '-'} ${item.amount.toFixed(2)}
            </Text>
          </View>
        )}
        ListEmptyComponent={<Text style={[styles.empty, { color: colors.textGray }]}>{i18n.t('noMovements')}</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', marginTop: 40, marginBottom: 20 },
  item: { padding: 15, borderRadius: 10, marginBottom: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  category: { fontSize: 16, fontWeight: 'bold' },
  date: { fontSize: 12, marginTop: 4 },
  amount: { fontSize: 18, fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 50, fontSize: 16 }
});