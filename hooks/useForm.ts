import { useState, useCallback } from 'react';
// import * as Yup from 'yup'; // Uncomment when yup is installed

// Placeholder for Yup types
interface YupSchema {
  validate: (value: any, options?: any) => Promise<any>;
  validateAt: (path: string, value: any) => Promise<any>;
}

interface YupError {
  message: string;
  path?: string;
  inner: YupError[];
}

export interface FormField {
  value: any;
  error?: string;
  touched: boolean;
}

export interface UseFormOptions<T> {
  initialValues: T;
  validationSchema?: YupSchema;
  onSubmit: (values: T) => void | Promise<void>;
}

export function useForm<T extends Record<string, any>>({
  initialValues,
  validationSchema,
  onSubmit,
}: UseFormOptions<T>) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof T, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const setValue = useCallback(
    (field: keyof T, value: any) => {
      setValues((prev) => ({ ...prev, [field]: value }));
      // Clear error when value changes
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    },
    [errors]
  );

  const setFieldTouched = useCallback((field: keyof T, isTouched = true) => {
    setTouched((prev) => ({ ...prev, [field]: isTouched }));
  }, []);

  const setFieldError = useCallback((field: keyof T, error: string) => {
    setErrors((prev) => ({ ...prev, [field]: error }));
  }, []);

  const validateField = useCallback(
    async (field: keyof T, value: any) => {
      if (!validationSchema) return;

      try {
        await validationSchema.validateAt(field as string, { [field]: value });
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      } catch (error: unknown) {
        const yupError = error as YupError;
        if (yupError && yupError.message) {
          setErrors((prev) => ({ ...prev, [field]: yupError.message }));
        }
      }
    },
    [validationSchema]
  );

  const validateForm = useCallback(async () => {
    if (!validationSchema) return true;

    try {
      await validationSchema.validate(values, { abortEarly: false });
      setErrors({});
      return true;
    } catch (error: unknown) {
      const yupError = error as YupError;
      if (yupError && yupError.inner) {
        const validationErrors: Partial<Record<keyof T, string>> = {};
        yupError.inner.forEach((err: YupError) => {
          if (err.path) {
            validationErrors[err.path as keyof T] = err.message;
          }
        });
        setErrors(validationErrors);
      }
      return false;
    }
  }, [values, validationSchema]);

  const handleSubmit = useCallback(async () => {
    setIsSubmitting(true);

    // Mark all fields as touched
    const allTouched = Object.keys(values).reduce(
      (acc, key) => {
        acc[key as keyof T] = true;
        return acc;
      },
      {} as Partial<Record<keyof T, boolean>>
    );
    setTouched(allTouched);

    const isValid = await validateForm();

    if (isValid) {
      try {
        await onSubmit(values);
      } catch (error) {
        console.error('Form submission error:', error);
      }
    }

    setIsSubmitting(false);
  }, [values, validateForm, onSubmit]);

  const resetForm = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
    setIsSubmitting(false);
  }, [initialValues]);

  const getFieldProps = useCallback(
    (field: keyof T) => ({
      value: values[field],
      onChangeText: (value: any) => setValue(field, value),
      onBlur: () => {
        setFieldTouched(field);
        validateField(field, values[field]);
      },
    }),
    [values, setValue, setFieldTouched, validateField]
  );

  return {
    values,
    errors,
    touched,
    isSubmitting,
    setValue,
    setFieldTouched,
    setFieldError,
    validateField,
    validateForm,
    handleSubmit,
    resetForm,
    getFieldProps,
    isValid: Object.keys(errors).length === 0,
  };
}
