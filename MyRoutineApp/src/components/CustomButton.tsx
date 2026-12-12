import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useTheme } from '../contexts/ThemeContext';

type Props = { title: string; onPress: () => void; variant?: 'primary' | 'secondary'; };

export default function CustomButton({ title, onPress, variant = 'primary' }: Props) {
  const { colors } = useTheme(); // <-- OBLIGATORIO
  const isPrimary = variant === 'primary';

  return (
    <TouchableOpacity
      style={[
        styles.button, 
        isPrimary 
          ? { backgroundColor: colors.primary } 
          : { backgroundColor: 'transparent', borderWidth: 2, borderColor: colors.primary }
      ]}
      onPress={onPress} activeOpacity={0.8}
    >
      <Text style={[styles.text, { color: isPrimary ? colors.white : colors.primary }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: { padding: 15, borderRadius: 10, alignItems: 'center', marginVertical: 8 },
  text: { fontSize: 16, fontWeight: 'bold' },
});