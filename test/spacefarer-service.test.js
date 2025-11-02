const cds = require('@sap/cds');
// Access the mocked SDK instance for assertion later
jest.mock('sib-api-v3-sdk');
// const SibApiV3Sdk = require('sib-api-v3-sdk');

// Import the specific mock function reference for direct assertion
const { __sendTransacEmailMock } = require('sib-api-v3-sdk');

describe('Spacefarer Service Access Control (CAP Standard)', () => {
  const { GET, POST, expect } = cds.test(__dirname + '/..');

  const authenticatedUser = {
    auth: {
      username: 'marc',
      password: 'my',
    },
  };

  const adminAuth = {
    auth: {
      username: 'luc',
      password: '',
    },
  };

  const adminEndpoint = '/galactic/sapcefarer/Spacefarers';

  const VALID_SPACEFARER_DATA = {
    name: 'Tiberius Kirk',
    email: 'twirrane@gmail.com',
    stardustCollection: 699,
    wormholeNavigationSkill: 7,
    originPlanet: 'Mars',
  };

  describe('Admin Access', () => {
    beforeEach(() => {
      // Clear the mock call history before each test
      __sendTransacEmailMock.mockClear();
      global.brevoMockedCall = null;
    });
    it('should get back with 201 when logging in Luc with admin privileges', async () => {
      const response = await GET(adminEndpoint, adminAuth);

      expect(response.status).to.be.equal(200);
      expect(response.data.value.length).to.be.equal(23);
    });

    it('should throw back 403 when trying to access the Spacefarers admin endpoint', async () => {
      await expect(GET(adminEndpoint, authenticatedUser)).to.be.rejectedWith(
        '403 - Forbidden'
      );
    });

    it('should block CREATE if email already exists (400)', async () => {
      await POST(adminEndpoint, VALID_SPACEFARER_DATA, adminAuth);

      await expect(
        POST(adminEndpoint, VALID_SPACEFARER_DATA, adminAuth)
      ).to.be.rejectedWith('400');
    });

    it('should block CREATE if stardustCollection is lower than 500', async () => {
      const data = {
        ...VALID_SPACEFARER_DATA,
        email: 'test1@a.com',
        stardustCollection: 488,
      };

      await expect(POST(adminEndpoint, data, adminAuth)).to.be.rejectedWith(
        400
      );
    });

    it('should set wormholeNavigationSkill to 3 if skill is undefined', async () => {
      const data = {
        ...VALID_SPACEFARER_DATA,
        email: 'test3@a.com',
        wormholeNavigationSkill: 0.5,
      };

      await expect(POST(adminEndpoint, data, adminAuth)).to.be.rejectedWith(
        400
      );
    });
  });

  describe('After Handler: Brevo Email Integration', () => {
    beforeEach(() => {
      __sendTransacEmailMock.mockClear();
      global.brevoMockedCall = null;
    });
    it('should successfully call the Brevo API after a successful CREATE', async () => {
      const data = {
        ...VALID_SPACEFARER_DATA,
        email: 'test5@a.com',
        name: 'Zaphod Beeblebrox',
      };

      const response = await POST(adminEndpoint, data, adminAuth);

      expect(response.status).to.be.equal(201);
      const sendSmtpEmailCall = global.brevoMockedCall;
      expect(sendSmtpEmailCall.subject).contain(
        'Welcome to the Stars, Zaphod Beeblebrox!'
      );
      expect(sendSmtpEmailCall.to[0].email).to.be.equal('test5@a.com');
      expect(sendSmtpEmailCall.htmlContent).contain(response.data.ID);
      expect(sendSmtpEmailCall.textContent).contain(
        'Your Wormhole Navigation Skill rating is 7/9.99.'
      );
    });
  });
});
