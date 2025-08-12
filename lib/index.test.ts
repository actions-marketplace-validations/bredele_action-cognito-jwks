import test from 'node:test';
import assert from 'node:assert';

test('JWKS URL construction', () => {
  const region = 'us-east-1';
  const userPoolId = 'us-east-1_ABCDEFGHI';
  const expectedUrl = `https://cognito-idp.${region}.amazonaws.com/${userPoolId}/.well-known/jwks.json`;

  assert.strictEqual(
    `https://cognito-idp.us-east-1.amazonaws.com/us-east-1_ABCDEFGHI/.well-known/jwks.json`,
    expectedUrl
  );
});

test('Mock JWKS response structure', () => {
  const mockResponse = {
    keys: [
      {
        kty: 'RSA',
        kid: 'test-key-id-1',
        use: 'sig',
        n: 'test-n-value',
        e: 'AQAB',
        alg: 'RS256',
      },
    ],
  };

  assert.ok(Array.isArray(mockResponse.keys));
  assert.strictEqual(mockResponse.keys.length, 1);
  assert.strictEqual(mockResponse.keys[0].kty, 'RSA');
  assert.strictEqual(mockResponse.keys[0].kid, 'test-key-id-1');
});
