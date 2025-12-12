// import * as Yup from 'yup'; // Uncomment when yup is installed

// Placeholder validation schemas - replace with actual Yup schemas when installed
const stringSchema = () => ({
  min: (...args: any[]) => stringSchema(),
  max: (...args: any[]) => stringSchema(),
  matches: (...args: any[]) => stringSchema(),
  required: (...args: any[]) => stringSchema(),
  email: (...args: any[]) => stringSchema(),
  optional: (...args: any[]) => stringSchema(),
  oneOf: (...args: any[]) => stringSchema(),
});

const objectSchema = () => ({
  shape: (...args: any[]) => objectSchema(),
  validate: async (value: any, options?: any) => true,
  validateAt: async (path: string, value: any) => true,
});

const arraySchema = () => ({
  of: (...args: any[]) => arraySchema(),
  optional: (...args: any[]) => arraySchema(),
});

const Yup = {
  string: stringSchema,
  object: objectSchema,
  array: arraySchema,
  ref: (path: string) => ({ path }),
  ValidationError: class ValidationError extends Error {
    inner: any[] = [];
  },
};

// Common validation schemas
export const emailSchema = Yup.string()
  .email('Please enter a valid email address')
  .required('Email is required');

export const passwordSchema = Yup.string()
  .min(8, 'Password must be at least 8 characters')
  .matches(
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
    'Password must contain at least one uppercase letter, one lowercase letter, and one number'
  )
  .required('Password is required');

export const phoneSchema = Yup.string()
  .matches(/^(\+\d{1,3}[- ]?)?\d{10}$/, 'Please enter a valid phone number')
  .required('Phone number is required');

export const nameSchema = Yup.string()
  .min(2, 'Name must be at least 2 characters')
  .max(50, 'Name must be less than 50 characters')
  .required('Name is required');

// Authentication schemas
export const loginSchema = Yup.object().shape({
  email: emailSchema,
  password: Yup.string().required('Password is required'),
});

export const registerSchema = Yup.object().shape({
  name: nameSchema,
  email: emailSchema,
  password: passwordSchema,
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Please confirm your password'),
});

export const forgotPasswordSchema = Yup.object().shape({
  email: emailSchema,
});

export const resetPasswordSchema = Yup.object().shape({
  password: passwordSchema,
  confirmPassword: Yup.string()
    .oneOf([Yup.ref('password')], 'Passwords must match')
    .required('Please confirm your password'),
});

// Profile schemas
export const profileSchema = Yup.object().shape({
  name: nameSchema,
  email: emailSchema,
  phone: phoneSchema.optional(),
  bio: Yup.string().max(500, 'Bio must be less than 500 characters').optional(),
});

// Generic item schemas
export const createItemSchema = Yup.object().shape({
  title: Yup.string().required('Title is required'),
  description: Yup.string().optional(),
  category: Yup.string().required('Category is required'),
  tags: Yup.array().of(Yup.string()).optional(),
});

// Contact form schema
export const contactSchema = Yup.object().shape({
  name: nameSchema,
  email: emailSchema,
  subject: Yup.string().required('Subject is required'),
  message: Yup.string()
    .min(10, 'Message must be at least 10 characters')
    .required('Message is required'),
});

// Validation helper functions
export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
  const minLength = password.length >= 8;
  const hasUpper = /[A-Z]/.test(password);
  const hasLower = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);

  return minLength && hasUpper && hasLower && hasNumber;
};

export const validatePhone = (phone: string): boolean => {
  const phoneRegex = /^(\+\d{1,3}[- ]?)?\d{10}$/;
  return phoneRegex.test(phone);
};

export const getPasswordStrength = (
  password: string
): {
  score: number;
  feedback: string[];
} => {
  const feedback: string[] = [];
  let score = 0;

  if (password.length >= 8) {
    score += 1;
  } else {
    feedback.push('Use at least 8 characters');
  }

  if (/[A-Z]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Add uppercase letters');
  }

  if (/[a-z]/.test(password)) {
    score += 1;
  } else {
    feedback.push('Add lowercase letters');
  }

  if (/\d/.test(password)) {
    score += 1;
  } else {
    feedback.push('Add numbers');
  }

  if (/[^A-Za-z0-9]/.test(password)) {
    score += 1;
    feedback.pop(); // Remove one feedback item for bonus special character
  } else {
    feedback.push('Add special characters');
  }

  return { score, feedback: feedback.slice(0, 3) }; // Limit feedback items
};
