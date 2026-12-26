const crypto = require('crypto');

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12; // Recommended 96-bit IV for GCM
const TAG_LENGTH = 16;

function getKey() {
    const rawKey = process.env.ENCRYPTION_KEY;
    if (!rawKey) return null;

    // Accept either a 64-char hex string (32 bytes) or derive a 32-byte key with SHA-256
    if (/^[0-9a-fA-F]{64}$/.test(rawKey)) {
        return Buffer.from(rawKey, 'hex');
    }
    return crypto.createHash('sha256').update(rawKey).digest();
}

function isEncryptionConfigured() {
    return Boolean(getKey());
}

/**
 * Encrypts a UTF-8 string using AES-256-GCM.
 * Returns a portable string formatted as `iv:authTag:ciphertext` (base64 encoded).
 */
function encrypt(plainText) {
    if (plainText === null || plainText === undefined) return plainText;
    const key = getKey();
    if (!key) {
        throw new Error('ENCRYPTION_KEY is not configured in environment variables.');
    }

    const iv = crypto.randomBytes(IV_LENGTH);
    const cipher = crypto.createCipheriv(ALGORITHM, key, iv, { authTagLength: TAG_LENGTH });
    const encrypted = Buffer.concat([cipher.update(String(plainText), 'utf8'), cipher.final()]);
    const authTag = cipher.getAuthTag();

    return `${iv.toString('base64')}:${authTag.toString('base64')}:${encrypted.toString('base64')}`;
}

/**
 * Decrypts a payload produced by `encrypt()`.
 */
function decrypt(payload) {
    if (!payload || typeof payload !== 'string') return payload;
    const key = getKey();
    if (!key) {
        throw new Error('ENCRYPTION_KEY is not configured in environment variables.');
    }

    const parts = payload.split(':');
    if (parts.length !== 3) {
        throw new Error('Invalid encrypted payload format.');
    }

    const [ivB64, tagB64, cipherB64] = parts;
    const iv = Buffer.from(ivB64, 'base64');
    const authTag = Buffer.from(tagB64, 'base64');
    const ciphertext = Buffer.from(cipherB64, 'base64');

    const decipher = crypto.createDecipheriv(ALGORITHM, key, iv, { authTagLength: TAG_LENGTH });
    decipher.setAuthTag(authTag);

    const decrypted = Buffer.concat([decipher.update(ciphertext), decipher.final()]);
    return decrypted.toString('utf8');
}

module.exports = { encrypt, decrypt, isEncryptionConfigured };
