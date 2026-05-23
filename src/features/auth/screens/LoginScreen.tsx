import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Icon } from '../../../shared/components';
import { useAuth } from '../../../shared/contexts';
import { colors, radius, spacing } from '../../../shared/theme';
import type { LoginFormErrors } from '../../../shared/types';
import { validateLoginForm } from '../../../shared/utils';
import { useLogin } from '../hooks';

export function LoginScreen() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<LoginFormErrors>({});
  const [hideAuthError, setHideAuthError] = useState(false);

  const { authError } = useAuth();
  const { mutate: doLogin, isPending } = useLogin();

  const handleUsernameChange = (value: string) => {
    setUsername(value);
    setHideAuthError(true);
    if (fieldErrors.username) {
      setFieldErrors(prev => ({ ...prev, username: undefined }));
    }
  };

  const handlePasswordChange = (value: string) => {
    setPassword(value);
    setHideAuthError(true);
    if (fieldErrors.password) {
      setFieldErrors(prev => ({ ...prev, password: undefined }));
    }
  };

  const handleUsernameBlur = useCallback(() => {
    const errors = validateLoginForm(username, password);
    if (errors.username) {
      setFieldErrors(prev => ({ ...prev, username: errors.username }));
    }
  }, [username, password]);

  const handlePasswordBlur = useCallback(() => {
    const errors = validateLoginForm(username, password);
    if (errors.password) {
      setFieldErrors(prev => ({ ...prev, password: errors.password }));
    }
  }, [username, password]);

  const handleSubmit = useCallback(() => {
    const errors = validateLoginForm(username, password);
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setHideAuthError(false);
    doLogin({ username: username.trim(), password, remember });
  }, [username, password, remember, doLogin]);

  const isValid =
    Object.keys(validateLoginForm(username, password)).length === 0;
  const canSubmit = isValid && !isPending;

  return (
    <View style={styles.root}>
      <StatusBar barStyle="light-content" backgroundColor="#0D1B2A" />

      <View style={styles.glowCircleTop} />
      <View style={styles.glowCircleBottom} />

      <KeyboardAvoidingView
        style={styles.kav}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>

          <View style={styles.header}>
            <Text style={styles.brand}>SIPY</Text>
            <Text style={styles.title}>¡Bienvenido!</Text>
            <Text style={styles.subtitle}>Ingresa a tu cuenta</Text>
          </View>

          <View style={styles.form}>
            <View
              style={[
                styles.inputWrapper,
                !!fieldErrors.username && styles.inputWrapperError,
              ]}>
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor="rgba(255,255,255,0.4)"
                value={username}
                onChangeText={handleUsernameChange}
                onBlur={handleUsernameBlur}
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isPending}
                returnKeyType="next"
              />
            </View>
            {fieldErrors.username ? (
              <Text style={styles.fieldError}>{fieldErrors.username}</Text>
            ) : null}

            <View
              style={[
                styles.inputWrapper,
                !!fieldErrors.password && styles.inputWrapperError,
              ]}>
              <TextInput
                style={styles.input}
                placeholder="Contraseña"
                placeholderTextColor="rgba(255,255,255,0.4)"
                value={password}
                onChangeText={handlePasswordChange}
                onBlur={handlePasswordBlur}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                autoCorrect={false}
                editable={!isPending}
                returnKeyType="done"
                onSubmitEditing={handleSubmit}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(v => !v)}
                hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}
                activeOpacity={0.6}>
                <Icon
                  name={showPassword ? 'eye-outline' : 'eye-off-outline'}
                  size={22}
                  color="rgba(255,255,255,0.5)"
                />
              </TouchableOpacity>
            </View>
            {fieldErrors.password ? (
              <Text style={styles.fieldError}>{fieldErrors.password}</Text>
            ) : null}

            <View style={styles.row}>
              <TouchableOpacity
                style={styles.checkboxRow}
                onPress={() => setRemember(v => !v)}
                activeOpacity={0.7}>
                <View
                  style={[
                    styles.checkbox,
                    remember && styles.checkboxChecked,
                  ]}>
                  {remember ? (
                    <Icon name="checkmark" size={11} color="#1E5AE6" />
                  ) : null}
                </View>
                <Text style={styles.rememberLabel}>Recordar sesión</Text>
              </TouchableOpacity>
              <TouchableOpacity activeOpacity={0.7}>
                <Text style={styles.forgotText}>¿Olvidaste tu contraseña?</Text>
              </TouchableOpacity>
            </View>

            {authError && !hideAuthError ? (
              <View style={styles.errorBanner}>
                <Text style={styles.errorBannerText}>{authError}</Text>
              </View>
            ) : null}

            <TouchableOpacity
              style={[styles.button, !canSubmit && styles.buttonDisabled]}
              onPress={handleSubmit}
              disabled={!canSubmit}
              activeOpacity={0.85}>
              {isPending ? (
                <ActivityIndicator color={colors.white} size="small" />
              ) : (
                <Text style={styles.buttonText}>Iniciar sesión</Text>
              )}
            </TouchableOpacity>

            <Text style={styles.registerText}>
              ¿No tienes cuenta?{' '}
              <Text style={styles.registerLink}>Regístrate</Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#0A1128',
  },
  glowCircleTop: {
    position: 'absolute',
    top: -100,
    right: -100,
    width: 400,
    height: 400,
    borderRadius: 200,
    backgroundColor: '#1D4ED8',
    opacity: 0.35,
  },
  glowCircleBottom: {
    position: 'absolute',
    bottom: -150,
    left: -150,
    width: 500,
    height: 500,
    borderRadius: 250,
    backgroundColor: '#020617',
    opacity: 0.85,
  },
  kav: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.xxl,
  },
  header: {
    alignItems: 'center',
    marginBottom: spacing.xxl,
  },
  brand: {
    fontSize: 52,
    fontWeight: '900',
    color: colors.white,
    letterSpacing: 6,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: colors.white,
    marginBottom: spacing.xs,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: 'rgba(255,255,255,0.6)',
    textAlign: 'center',
  },
  form: {},
  inputWrapper: {
    height: 54,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.md,
    marginBottom: spacing.sm,
  },
  inputWrapperError: {
    borderColor: 'rgba(239,68,68,0.4)',
    backgroundColor: 'rgba(239,68,68,0.08)',
  },
  input: {
    flex: 1,
    color: colors.white,
    fontSize: 16,
  },
  fieldError: {
    color: '#F87171',
    fontSize: 12,
    marginBottom: spacing.md,
    marginTop: -spacing.xs,
    marginLeft: 6,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
    marginBottom: spacing.xl,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.6)',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  checkboxChecked: {
    backgroundColor: colors.white,
    borderColor: colors.white,
  },
  rememberLabel: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  forgotText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  errorBanner: {
    backgroundColor: 'rgba(239,68,68,0.15)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(239,68,68,0.3)',
    padding: spacing.md,
    marginBottom: spacing.lg,
  },
  errorBannerText: {
    color: '#FCA3A3',
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
  },
  button: {
    height: 54,
    backgroundColor: '#1E5AE6',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.lg,
    shadowColor: '#1E5AE6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonDisabled: {
    backgroundColor: 'rgba(30, 90, 230, 0.4)',
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: '700',
  },
  registerText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.6)',
    textAlign: 'center',
    marginTop: spacing.xs,
  },
  registerLink: {
    color: colors.white,
    fontWeight: '700',
  },
});
