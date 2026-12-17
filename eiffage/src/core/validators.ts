const mailRegEx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const isMail = (value: string) => mailRegEx.test(value);