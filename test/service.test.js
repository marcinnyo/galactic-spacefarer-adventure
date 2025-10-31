// Install: npm i @sap/cds-test
const cds = require('@sap/cds');
// The cds-test package starts and stops the actual CAP server for you.

describe('Spacefarer Service Access Control (CAP Standard)', () => {
  const { GET, expect } = cds.test(__dirname + '/..');

  describe('Admin Access', () => {
    // 1. Test Admin Access (Luc)
    it('should get back with 201 when logging in Luc with admin privileges', async () => {
      const luc_auth = {
        auth: {
          username: 'luc',
          password: '', // No password as requested
        },
      };

      const response = await GET('/galactic/sapcefarer/Spacefarers', luc_auth);

      expect(response.status).toBe(200);
      expect(response.data.value.length).toBe(23);
    });

    // 2. Test Standard User Block/Filter (Marc)
    it('should throw back 403 when trying to access the Spacefarers admin endpoint', async () => {
      const marc_auth = {
        auth: {
          username: 'marc',
          password: 'my',
        },
      };

      const endpoint = '/galactic/sapcefarer/Spacefarers';

      await expect(GET(endpoint, marc_auth)).rejects.toThrow();
    });
  });
});
