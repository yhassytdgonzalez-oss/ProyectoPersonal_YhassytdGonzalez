import { TextInput, Text, View, StyleSheet, KeyboardTypeOptions } from 'react-native';
import { useTheme } from '../contexts/ThemeContext'; 

type Props = {
  label: string; value: string; onChangeText: (text: string) => void;
  placeholder?: string; keyboardType?: KeyboardTypeOptions; secureTextEntry?: boolean; error?: string;
};

export default function CustomInput({ label, value, onChangeText, placeholder, keyboardType = 'default', secureTextEntry = false, error }: Props) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.label, { color: colors.textDark }]}>{label}</Text>
      <TextInput
        style={[
          styles.input, 
          { backgroundColor: colors.card, borderColor: colors.border, color: colors.textDark },
          error ? { borderColor: colors.danger } : null
        ]}
        value={value} onChangeText={onChangeText} placeholder={placeholder}
        placeholderTextColor={colors.textLight}
        keyboardType={keyboardType} secureTextEntry={secureTextEntry} autoCapitalize="none"
      />
      {error ? <Text style={[styles.errorText, { color: colors.danger }]}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginBottom: 15 },
  label: { fontSize: 14, fontWeight: '600', marginBottom: 5 },
  input: { borderWidth: 1, borderRadius: 8, padding: 12, fontSize: 16 },
  errorText: { fontSize: 12, marginTop: 4 },
});