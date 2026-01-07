/**
 * WebAuthn Biometric Service for Frontend
 * Handles Face ID, Touch ID, and Fingerprint authentication
 * Works on iOS, macOS, Android, and Windows
 */

class BiometricService {
    /**
     * Check if WebAuthn is supported
     */
    static isSupported() {
      return !!(
        window.PublicKeyCredential &&
        navigator.credentials &&
        navigator.credentials.create
      );
    }
  
    /**
     * Check if platform authenticator (biometric) is available
     */
    static async isPlatformAuthenticatorAvailable() {
      if (!this.isSupported()) return false;
      
      try {
        return await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
      } catch (err) {
        console.error('Platform authenticator check failed:', err);
        return false;
      }
    }
  
    /**
     * Get friendly name for device biometric
     */
    static async getBiometricType() {
      const isAvailable = await this.isPlatformAuthenticatorAvailable();
      if (!isAvailable) return 'Not Available';
  
      const userAgent = navigator.userAgent.toLowerCase();
      
      if (/iphone|ipad|ipod/.test(userAgent)) {
        return 'Face ID / Touch ID';
      } else if (/mac/.test(userAgent)) {
        return 'Touch ID';
      } else if (/android/.test(userAgent)) {
        return 'Fingerprint / Face Unlock';
      } else if (/windows/.test(userAgent)) {
        return 'Windows Hello';
      }
      
      return 'Biometric';
    }
  
    /**
     * Base64URL encode (for WebAuthn)
     */
    static base64urlEncode(buffer) {
      const base64 = btoa(String.fromCharCode(...new Uint8Array(buffer)));
      return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=/g, '');
    }
  
    /**
     * Base64URL decode
     */
    static base64urlDecode(str) {
      str = str.replace(/-/g, '+').replace(/_/g, '/');
      while (str.length % 4) str += '=';
      
      const binary = atob(str);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      return bytes.buffer;
    }
  
    /**
     * Enroll biometric credential
     * @param {string} apiUrl - Backend API URL
     * @returns {Promise<object>} Enrollment result
     */
    static async enroll(apiUrl = '/api/biometric') {
      try {
        // Check support
        const isAvailable = await this.isPlatformAuthenticatorAvailable();
        if (!isAvailable) {
          throw new Error('Biometric authentication not available on this device');
        }
  
        // Step 1: Get registration options from server
        const startResponse = await fetch(`${apiUrl}/enrollment/start`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' }
        });
  
        if (!startResponse.ok) {
          throw new Error('Failed to start enrollment');
        }
  
        const { options } = await startResponse.json();
  
        // Step 2: Convert base64url strings to ArrayBuffer
        const publicKeyOptions = {
          ...options,
          challenge: this.base64urlDecode(options.challenge),
          user: {
            ...options.user,
            id: this.base64urlDecode(options.user.id)
          }
        };
  
        // Step 3: Create credential using biometric
        const credential = await navigator.credentials.create({
          publicKey: publicKeyOptions
        });
  
        if (!credential) {
          throw new Error('Biometric enrollment cancelled');
        }
  
        // Step 4: Prepare credential data for server
        const credentialData = {
          id: credential.id,
          rawId: this.base64urlEncode(credential.rawId),
          type: credential.type,
          challenge: options.challenge,
          response: {
            clientDataJSON: this.base64urlEncode(credential.response.clientDataJSON),
            attestationObject: this.base64urlEncode(credential.response.attestationObject)
          },
          transports: credential.response.getTransports ? 
            credential.response.getTransports() : ['internal']
        };
  
        // Step 5: Send credential to server
        const completeResponse = await fetch(`${apiUrl}/enrollment/complete`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(credentialData)
        });
  
        if (!completeResponse.ok) {
          const error = await completeResponse.json();
          throw new Error(error.error || 'Enrollment failed');
        }
  
        return await completeResponse.json();
  
      } catch (err) {
        console.error('Biometric enrollment error:', err);
        throw err;
      }
    }
  
    /**
     * Authenticate with biometric
     * @param {string} identifier - Voter ID or email
     * @param {string} apiUrl - Backend API URL
     * @returns {Promise<object>} Authentication result
     */
    static async authenticate(identifier, apiUrl = '/api/biometric') {
      let assertionData;
    
      try {
        const isAvailable = await this.isPlatformAuthenticatorAvailable();
        if (!isAvailable) {
          throw new Error('Biometric authentication not available');
        }
    
        // Step 1: Start authentication
        const startResponse = await fetch(`${apiUrl}/auth/start`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ voter_id: identifier })
        });
    
        // Check response status BEFORE trying to parse JSON
        if (!startResponse.ok) {
          let errorMessage = `Authentication failed with status ${startResponse.status}`;
          
          try {
            // Try to parse error response, but don't fail if it's empty
            const contentType = startResponse.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
              const error = await startResponse.json();
              errorMessage = error.error || error.message || errorMessage;
            } else {
              const text = await startResponse.text();
              if (text) errorMessage = text;
            }
          } catch (parseErr) {
            console.error('Could not parse error response:', parseErr);
          }
          
          throw new Error(errorMessage);
        }
    
        // Only parse JSON if response was successful
        const startJson = await startResponse.json();
    
        const { options, user_id } = startJson;
        
        // Validate we have the required data
        if (!options || !options.challenge) {
          throw new Error('Invalid server response: missing challenge');
        }
    
        // Validate response has required fields
        if (!options || !options.challenge) {
          throw new Error('Invalid server response: missing challenge');
        }
    
        // Step 2: Prepare public key options
        const publicKeyOptions = {
          ...options,
          challenge: this.base64urlDecode(options.challenge),
          allowCredentials: options.allowCredentials?.map(cred => ({
            ...cred,
            id: this.base64urlDecode(cred.id)
          })) || []
        };
    
        // Step 3: Get credential from biometric authenticator
        const assertion = await navigator.credentials.get({
          publicKey: publicKeyOptions
        });
    
        if (!assertion) {
          throw new Error('Biometric authentication cancelled');
        }
    
        // Step 4: Prepare assertion data for verification
        assertionData = {
          user_id,
          challenge: options.challenge,  // CRITICAL: Top-level challenge from server
          assertion: {
            id: assertion.id,
            rawId: this.base64urlEncode(assertion.rawId),
            type: assertion.type,
            response: {
              clientDataJSON: this.base64urlEncode(assertion.response.clientDataJSON),
              authenticatorData: this.base64urlEncode(assertion.response.authenticatorData),
              signature: this.base64urlEncode(assertion.response.signature),
              userHandle: assertion.response.userHandle
                ? this.base64urlEncode(assertion.response.userHandle)
                : null
            },
            counter: assertion.response.signCount || 0
          }
        };
    
        // Step 5: Verify with server
        const verifyResponse = await fetch(`${apiUrl}/auth/verify`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(assertionData)
        });
    
        if (!verifyResponse.ok) {
          let errorMessage = `Verification failed with status ${verifyResponse.status}`;
          
          try {
            const contentType = verifyResponse.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
              const error = await verifyResponse.json();
              errorMessage = error.error || error.message || errorMessage;
            } else {
              const text = await verifyResponse.text();
              if (text) errorMessage = text;
            }
          } catch (parseErr) {
            console.error('Could not parse verification error:', parseErr);
          }
          
          throw new Error(errorMessage);
        }
    
        return await verifyResponse.json();
    
      } catch (err) {
        console.error('Biometric authentication error:', err);
        throw err;
      }
    }
    /**
     * Verify biometric for voting
     * @param {string} apiUrl - Backend API URL
     * @returns {Promise<object>} Verification result
     */
    static async verifyForVoting(apiUrl = '/api/voting') {
      try {
        // Similar to authenticate but for voting context
        const isAvailable = await this.isPlatformAuthenticatorAvailable();
        if (!isAvailable) {
          throw new Error('Biometric verification not available');
        }
  
        // Get authentication options from voting endpoint
        const startResponse = await fetch(`${apiUrl}/../biometric/auth/start`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' }
        });
  
        if (!startResponse.ok) {
          throw new Error('Failed to start verification');
        }
  
        const { options, user_id: _USER_ID } = await startResponse.json();
  
        // Get credential
        const publicKeyOptions = {
          ...options,
          challenge: this.base64urlDecode(options.challenge),
          allowCredentials: options.allowCredentials.map(cred => ({
            ...cred,
            id: this.base64urlDecode(cred.id)
          }))
        };
  
        const assertion = await navigator.credentials.get({
          publicKey: publicKeyOptions
        });
  
        if (!assertion) {
          throw new Error('Verification cancelled');
        }
  
        // Verify for voting
        const assertionData = {
          user_id: _USER_ID,
          challenge: options.challenge,
          assertion: {
            id: assertion.id,
            rawId: this.base64urlEncode(assertion.rawId),
            type: assertion.type,
            response: {
              clientDataJSON: this.base64urlEncode(assertion.response.clientDataJSON),
              authenticatorData: this.base64urlEncode(assertion.response.authenticatorData),
              signature: this.base64urlEncode(assertion.response.signature),
              userHandle: assertion.response.userHandle
                ? this.base64urlEncode(assertion.response.userHandle)
                : null
            }
          }
        };        
  
        const verifyResponse = await fetch(`${apiUrl}/verify-biometric`, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(assertionData)
        });
  
        if (!verifyResponse.ok) {
          const error = await verifyResponse.json();
          throw new Error(error.error || 'Verification failed');
        }
  
        return await verifyResponse.json();
  
      } catch (err) {
        console.error('Voting verification error:', err);
        throw err;
      }
    }
  
    /**
     * Get biometric status
     * @param {string} apiUrl - Backend API URL
     * @returns {Promise<object>} Status information
     */
    static async getStatus(apiUrl = '/api/biometric') {
      try {
        const response = await fetch(`${apiUrl}/status`, {
          credentials: 'include'
        });
  
        if (!response.ok) {
          throw new Error('Failed to get status');
        }
  
        return await response.json();
      } catch (err) {
        console.error('Status check error:', err);
        throw err;
      }
    }
  }
  
  export default BiometricService;