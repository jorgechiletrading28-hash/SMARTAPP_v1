import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../contexts/AuthContext';
import { Button, TextInput, Card } from '../../components/ui';
import { colors, spacing, typography } from '../../theme';

export function LoginScreen() {
  const { signIn, isLoading, error } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [formError, setFormError] = useState('');

  const handleLogin = async () => {
    setFormError('');
    
    if (!email.trim()) {
      setFormError('Por favor ingresa tu email');
      return;
    }
    
    if (!password.trim()) {
      setFormError('Por favor ingresa tu contraseña');
      return;
    }

    try {
      await signIn(email.trim(), password);
    } catch (e) {
      console.error('Login error:', e);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
        >
          {/* Logo and Title */}
          <View style={styles.header}>
            <View style={styles.logoContainer}>
              <Text style={styles.logoEmoji}>🎓</Text>
            </View>
            <Text style={styles.title}>Smart Student</Text>
            <Text style={styles.subtitle}>
              Plataforma Integral de Gestión Educativa
            </Text>
          </View>

          {/* Login Form */}
          <Card variant="elevated" style={styles.formCard}>
            <Text style={styles.formTitle}>Iniciar Sesión</Text>
            
            {(error || formError) && (
              <View style={styles.errorContainer}>
                <Text style={styles.errorText}>{error || formError}</Text>
              </View>
            )}

            <TextInput
              label="Email"
              placeholder="tu@email.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              leftIcon={<Text>📧</Text>}
            />

            <TextInput
              label="Contraseña"
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              showPasswordToggle
              leftIcon={<Text>🔒</Text>}
            />

            <Button
              title={isLoading ? 'Ingresando...' : 'Ingresar'}
              onPress={handleLogin}
              loading={isLoading}
              fullWidth
              style={styles.loginButton}
            />

            <Text style={styles.forgotPassword}>
              ¿Olvidaste tu contraseña?
            </Text>
          </Card>

          {/* Footer */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>
              Desarrollado con ❤️ para la educación
            </Text>
            <Text style={styles.versionText}>v1.0.0</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.default,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    padding: spacing.lg,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  logoContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.primary.main,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  logoEmoji: {
    fontSize: 50,
  },
  title: {
    ...typography.h1,
    color: colors.text.primary,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.body1,
    color: colors.text.secondary,
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  formCard: {
    marginBottom: spacing.lg,
  },
  formTitle: {
    ...typography.h3,
    color: colors.text.primary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  errorContainer: {
    backgroundColor: colors.error.light + '20',
    padding: spacing.sm,
    borderRadius: 8,
    marginBottom: spacing.md,
  },
  errorText: {
    ...typography.body2,
    color: colors.error.main,
    textAlign: 'center',
  },
  loginButton: {
    marginTop: spacing.sm,
  },
  forgotPassword: {
    ...typography.body2,
    color: colors.primary.main,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  footer: {
    alignItems: 'center',
    marginTop: spacing.lg,
  },
  footerText: {
    ...typography.caption,
    color: colors.text.secondary,
  },
  versionText: {
    ...typography.caption,
    color: colors.neutral[400],
    marginTop: spacing.xs,
  },
});
