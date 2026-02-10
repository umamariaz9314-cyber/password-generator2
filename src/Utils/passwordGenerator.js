export const generatePassword = (length, options) => {
  const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lowercase = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';
  const symbols = '!@#$%^&*()_+-=[]{}|;:,.<>?';

  let characters = '';
  let password = '';

 
  if (options.uppercase) characters += uppercase;
  if (options.lowercase) characters += lowercase;
  if (options.numbers) characters += numbers;
  if (options.symbols) characters += symbols;

 
  if (characters === '') characters = lowercase;

  // Generate password
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length);
    password += characters[randomIndex];
  }

  return password;
};

export const calculatePasswordStrength = (password, options) => {
  let strength = 0;
  const activeOptions = Object.values(options).filter(Boolean).length;

  if (password.length >= 8) strength += 25;
  if (password.length >= 12) strength += 25;
  if (activeOptions >= 2) strength += 25;
  if (activeOptions >= 4) strength += 25;

  return strength;
};