import { NavigationContainer } from '@react-navigation/native';
import StackNavigator from './src/navigation/StackNavigator';
import { ThemeProvider } from './src/contexts/ThemeContext';
import { LanguageProvider } from './src/contexts/LanguageContext';
import { AuthProvider } from './src/contexts/AuthContext';
import { MovementsProvider } from './src/contexts/MovementsContext';

export default function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AuthProvider>
          <MovementsProvider>
            <NavigationContainer>
              <StackNavigator />
            </NavigationContainer>
          </MovementsProvider>
        </AuthProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}