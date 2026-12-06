export const getRequiredString = (name: string): string => {
  const value = process.env[name]?.trim();

  if (!value) {
    throw new Error(`${name} is required.`);
  }

  return value;
};

export const getPort = (name: string, defaultValue: number): number => {
  const value = Number(process.env[name] ?? defaultValue);

  if (!Number.isInteger(value) || value < 1 || value > 65535) {
    throw new Error(`${name} must be an integer between 1 and 65535.`);
  }

  return value;
};

export const getBoolean = (name: string, defaultValue: boolean): boolean => {
  const value = process.env[name]?.trim().toLowerCase() ?? String(defaultValue);

  if (value !== 'true' && value !== 'false') {
    throw new Error(`${name} must be true or false.`);
  }

  return value === 'true';
};

export const getEnum = (
  name: string,
  allowedValues: readonly string[],
  defaultValue: string,
): string => {
  const value = process.env[name]?.trim().toLowerCase() ?? defaultValue;

  if (!allowedValues.includes(value)) {
    throw new Error(`${name} must be one of: ${allowedValues.join(', ')}.`);
  }

  return value;
};

export const getOrigins = (name: string, defaultValue: string): string[] => {
  const origins = (process.env[name] ?? defaultValue)
    .split(',')
    .map((origin) => origin.trim());

  return [...new Set(origins)];
};
