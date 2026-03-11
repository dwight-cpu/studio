/**
 * Utility for generating cryptographic hashes for contract integrity.
 * Uses the Web Crypto API (SubtleCrypto) for SHA-256.
 */

export async function generateContractHash(payload: any): Promise<string> {
    if (typeof window === 'undefined') return '';
    
    try {
        const msgUint8 = new TextEncoder().encode(JSON.stringify(payload));
        const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
        const hashArray = Array.from(new Uint8Array(hashBuffer));
        const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
        return hashHex;
    } catch (e) {
        console.error("Cryptographic operation failed:", e);
        return 'ERR_AUTH_' + Date.now();
    }
}

/**
 * Returns a truncated version of a hash for display.
 */
export function truncateHash(hash: string, length: number = 16): string {
    if (!hash) return '';
    if (hash.length <= length) return hash;
    return `${hash.substring(0, length / 2)}...${hash.substring(hash.length - length / 2)}`;
}
