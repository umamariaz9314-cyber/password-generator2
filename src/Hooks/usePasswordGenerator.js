import { useState, useEffect } from 'react';
import { generatePassword, calculatePasswordStrength } from '../Utils/passwordGenerator';

export const usePasswordGenerator = () => {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(12);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });
  const [strength, setStrength] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const newPassword = generatePassword(length, options);
    setPassword(newPassword);
    setStrength(calculatePasswordStrength(newPassword, options));
  }, [length, options]);

  const handleLengthChange = (newLength) => {
    setLength(newLength);
  };

  const handleOptionChange = (option) => {
    setOptions((prev) => ({
      ...prev,
      [option]: !prev[option],
    }));
  };

  const handleCopyPassword = async () => {
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy password:', err);
    }
  };

  const handleRegeneratePassword = () => {
    const newPassword = generatePassword(length, options);
    setPassword(newPassword);
    setStrength(calculatePasswordStrength(newPassword, options));
  };

  return {
    password,
    length,
    options,
    strength,
    copied,
    handleLengthChange,
    handleOptionChange,
    handleCopyPassword,
    handleRegeneratePassword,
  };
};