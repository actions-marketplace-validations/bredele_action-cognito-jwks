# action-cognito-jwks

GitHub Action to fetch AWS Cognito JWKS (JSON Web Key Set) keys from the well-known endpoint.

## Usage

```yaml
- name: Fetch Cognito JWKS
  uses: your-username/action-cognito-jwks@v1
  with:
    region: us-east-1
    user-pool-id: us-east-1_XXXXXXXXX
  id: cognito-jwks

- name: Use JWKS in environment
  run: |
    echo "JWKS_KEYS=${{ steps.cognito-jwks.outputs.keys }}" >> $GITHUB_ENV
    echo "JWKS_URL=${{ steps.cognito-jwks.outputs.url }}" >> $GITHUB_ENV
```

## Inputs

| Input | Required | Description |
|-------|----------|-------------|
| `region` | Yes | AWS region where the Cognito User Pool is located (e.g., `us-east-1`) |
| `user-pool-id` | Yes | AWS Cognito User Pool ID (e.g., `us-east-1_XXXXXXXXX`) |

## Outputs

| Output | Description |
|--------|-------------|
| `jwks` | Complete JWKS JSON response as a string |
| `keys` | Array of JWK keys as a JSON string |
| `url` | The JWKS endpoint URL that was fetched |

## Example

```yaml
name: Validate JWT Token
on: [push]

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - name: Get Cognito JWKS
        uses: your-username/action-cognito-jwks@v1
        with:
          region: us-east-1
          user-pool-id: us-east-1_ABCDEFGHI
        id: jwks
      
      - name: Process keys
        run: |
          echo "Fetched from: ${{ steps.jwks.outputs.url }}"
          echo "Number of keys: $(echo '${{ steps.jwks.outputs.keys }}' | jq length)"
```

## Error Handling

The action will fail with descriptive error messages if:
- Required inputs are missing
- AWS region or User Pool ID don't exist
- Network connectivity issues occur
- Invalid JWKS response format is received

Error messages are provided by AWS Cognito for accurate troubleshooting.
