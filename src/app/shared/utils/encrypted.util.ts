import * as CryptoJS from 'crypto-js';

export function encryptData(key: string, data: string): string {
    return CryptoJS.AES.encrypt(data, key).toString();
}

export function formatEncryption(encrypted: string) {
    return encrypted.toString().replaceAll('+', 'xMl3Jk').replaceAll('/', 'Por21Ld').replaceAll('=', 'Ml32');
}

export function decryptData(key: string, data: string): string {
    return CryptoJS.AES.decrypt(data, key).toString(CryptoJS.enc.Utf8);
}

export function formatDecryption(encrypted: string) {
    return encrypted.toString().replaceAll('xMl3Jk', '+').replaceAll('Por21Ld', '/').replaceAll('Ml32', '=');
}
