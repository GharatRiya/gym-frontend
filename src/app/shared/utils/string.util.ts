export const camelToSnakeCase = (str: string) => str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
export const toTitleCase = (str: string) => str.replace(/\b\w/g, (char) => char.toUpperCase());
