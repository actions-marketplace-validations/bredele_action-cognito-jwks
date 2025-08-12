import * as core from '@actions/core';

export interface JWK {
  kty: string;
  kid: string;
  use?: string;
  n?: string;
  e?: string;
  x5c?: string[];
  x5t?: string;
  'x5t#S256'?: string;
  alg?: string;
}

export interface JWKS {
  keys: JWK[];
}

/**
 * Fetches JWKS keys from AWS Cognito's well-known endpoint.
 * Constructs the URL from region and user pool ID, validates the response format.
 */

const fetchJWKS = async (region: string, userPoolId: string): Promise<JWKS> => {
  const url = `https://cognito-idp.${region}.amazonaws.com/${userPoolId}/.well-known/jwks.json`;

  try {
    core.info(`Fetching JWKS from: ${url}`);

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }

    const jwks = (await response.json()) as JWKS;

    if (!jwks.keys || !Array.isArray(jwks.keys)) {
      throw new Error('Invalid JWKS response: missing or invalid keys array');
    }

    core.info(`Successfully fetched ${jwks.keys.length} keys`);
    return jwks;
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to fetch JWKS: ${error.message}`);
    }
    throw new Error('Failed to fetch JWKS: Unknown error');
  }
};

/**
 * Main entry point for the GitHub Action.
 * Reads inputs, fetches JWKS from Cognito, and sets action outputs.
 */

const run = async (): Promise<void> => {
  try {
    const region = core.getInput('region', { required: true });
    const userPoolId = core.getInput('user-pool-id', { required: true });

    const jwks = await fetchJWKS(region, userPoolId);
    const url = `https://cognito-idp.${region}.amazonaws.com/${userPoolId}/.well-known/jwks.json`;

    core.setOutput('jwks', JSON.stringify(jwks));
    core.setOutput('keys', JSON.stringify(jwks.keys));
    core.setOutput('url', url);

    core.info(' Successfully fetched and set JWKS outputs');
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unknown error occurred';
    core.setFailed(message);
  }
};

run();
