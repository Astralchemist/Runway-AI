import React, { createContext, useContext, useState, useCallback } from 'react';

export interface ValidationRule {
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  email?: boolean;
  min?: number;
  max?: number;
  custom?: (value: any) => string | null;
}

export interface FieldError {
  message: string;
  type: string;
}

export interface FormData {
  [key: string]: any;
}

export interface FormErrors {
  [key: string]: FieldError | null;
}

export interface FormContextValue {
  data: FormData;
  errors: FormErrors;
  touched: { [key: string]: boolean };
  isSubmitting: boolean;
  setValue: (name: string, value: any) => void;
  setError: (name: string, error: FieldError | null) => void;
  validateField: (name: string, value: any, rules?: ValidationRule) => string | null;
  validateForm: () => boolean;
  resetForm: () => void;
  setTouched: (name: string, touched: boolean) => void;
}

const FormContext = createContext<FormContextValue | null>(null);

export const useForm = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error('useForm must be used within a FormProvider');
  }
  return context;
};

export interface FormProviderProps {
  children: React.ReactNode;
  initialData?: FormData;
  validationRules?: { [key: string]: ValidationRule };
  onSubmit?: (data: FormData) => Promise<void> | void;
}

export const FormProvider: React.FC<FormProviderProps> = ({
  children,
  initialData = {},
  validationRules = {},
  onSubmit
}) => {
  const [data, setData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouchedState] = useState<{ [key: string]: boolean }>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setValue = useCallback((name: string, value: any) => {
    setData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  }, [errors]);

  const setError = useCallback((name: string, error: FieldError | null) => {
    setErrors(prev => ({ ...prev, [name]: error }));
  }, []);

  const setTouched = useCallback((name: string, touchedValue: boolean) => {
    setTouchedState(prev => ({ ...prev, [name]: touchedValue }));
  }, []);

  const validateField = useCallback((name: string, value: any, rules?: ValidationRule): string | null => {
    const fieldRules = rules || validationRules[name];
    if (!fieldRules) return null;

    // Required validation
    if (fieldRules.required && (!value || (typeof value === 'string' && !value.trim()))) {
      return 'This field is required';
    }

    // Skip other validations if field is empty and not required
    if (!value || (typeof value === 'string' && !value.trim())) {
      return null;
    }

    // Email validation
    if (fieldRules.email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        return 'Please enter a valid email address';
      }
    }

    // Pattern validation
    if (fieldRules.pattern && !fieldRules.pattern.test(value)) {
      return 'Invalid format';
    }

    // String length validations
    if (typeof value === 'string') {
      if (fieldRules.minLength && value.length < fieldRules.minLength) {
        return `Minimum ${fieldRules.minLength} characters required`;
      }
      if (fieldRules.maxLength && value.length > fieldRules.maxLength) {
        return `Maximum ${fieldRules.maxLength} characters allowed`;
      }
    }

    // Numeric validations
    if (typeof value === 'number') {
      if (fieldRules.min !== undefined && value < fieldRules.min) {
        return `Value must be at least ${fieldRules.min}`;
      }
      if (fieldRules.max !== undefined && value > fieldRules.max) {
        return `Value must be at most ${fieldRules.max}`;
      }
    }

    // Custom validation
    if (fieldRules.custom) {
      return fieldRules.custom(value);
    }

    return null;
  }, [validationRules]);

  const validateForm = useCallback((): boolean => {
    let isValid = true;
    const newErrors: FormErrors = {};

    Object.keys(validationRules).forEach(fieldName => {
      const error = validateField(fieldName, data[fieldName]);
      if (error) {
        newErrors[fieldName] = { message: error, type: 'validation' };
        isValid = false;
      } else {
        newErrors[fieldName] = null;
      }
    });

    setErrors(newErrors);
    return isValid;
  }, [data, validationRules, validateField]);

  const resetForm = useCallback(() => {
    setData(initialData);
    setErrors({});
    setTouchedState({});
    setIsSubmitting(false);
  }, [initialData]);

  const contextValue: FormContextValue = {
    data,
    errors,
    touched,
    isSubmitting,
    setValue,
    setError,
    validateField,
    validateForm,
    resetForm,
    setTouched
  };

  return (
    <FormContext.Provider value={contextValue}>
      {children}
    </FormContext.Provider>
  );
};

export interface FormProps extends React.FormHTMLAttributes<HTMLFormElement> {
  children: React.ReactNode;
  onSubmit?: (data: FormData) => Promise<void> | void;
  className?: string;
}

export const Form: React.FC<FormProps> = ({
  children,
  onSubmit,
  className = '',
  ...props
}) => {
  const { data, validateForm, isSubmitting } = useForm();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    if (onSubmit) {
      try {
        await onSubmit(data);
      } catch (error) {
        console.error('Form submission error:', error);
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`space-y-mobile-lg sm:space-y-6 ${className}`}
      noValidate
      {...props}
    >
      {children}
    </form>
  );
};