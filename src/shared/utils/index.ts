import type {LoginFormErrors} from '../types';

const HAS_SPECIAL_CHAR = /[^a-zA-Z0-9]/;

export function validateLoginForm(
  username: string,
  password: string,
): LoginFormErrors {
  const errors: LoginFormErrors = {};

  if (!username) {
    errors.username = 'El usuario es obligatorio';
  } else if (username !== username.trim()) {
    errors.username = 'El usuario no debe tener espacios al inicio o al final';
  }

  if (!password) {
    errors.password = 'La contraseña es obligatoria';
  } else if (password.length < 8) {
    errors.password = 'La contraseña debe tener al menos 8 caracteres';
  } else if (/\s/.test(password)) {
    errors.password = 'La contraseña no debe contener espacios';
  } else if (HAS_SPECIAL_CHAR.test(password)) {
    errors.password = 'La contraseña no debe tener caracteres especiales';
  }

  return errors;
}
