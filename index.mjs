import crypto from 'node:crypto';
export function signUrlPath(secret, path, expiresEpoch) {
  const sig = crypto.createHmac('sha256', secret).update(`${path}:${expiresEpoch}`).digest('base64url');
  return `${path}?exp=${expiresEpoch}&sig=${sig}`;
}
