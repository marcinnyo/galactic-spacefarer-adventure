const cds = require('@sap/cds');

const SibApiV3Sdk = require('sib-api-v3-sdk');

// Configuration for Brevo API Client
const BREVO_API_KEY = process.env.BREVO_API_KEY || 'YOUR_BREVO_APIKEY';
const defaultClient = SibApiV3Sdk.ApiClient.instance;
const apiKey = defaultClient.authentications['api-key'];
apiKey.apiKey = BREVO_API_KEY;

const apiInstance = new SibApiV3Sdk.TransactionalEmailsApi();

class SpacefarerService extends cds.ApplicationService {
  init() {
    const { SAPcefarers, Spacefarers } = this.entities;
    this.before(['CREATE', 'UPDATE'], SAPcefarers, async (req) => {
      const { email } = req.data;
      const existing = await SELECT.one.from(SAPcefarers).where({ email });
      if (existing)
        req.error(400, 'This email is already in use by another Spacefarer.');
    });

    this.before('CREATE', Spacefarers, async (req) => {
      const { stardustCollection, wormholeNavigationSkill, email } = req.data;

      const existing = await SELECT.one.from(SAPcefarers).where({ email });
      if (existing)
        req.error(400, 'This email is already in use by another Spacefarer.');

      if (stardustCollection !== undefined && stardustCollection < 0) {
        return req.error(
          400,
          'Stardust collection must be a non-negative cosmic amount. Use stardust, not anti-matter!'
        );
      }

      if (
        wormholeNavigationSkill !== undefined &&
        (wormholeNavigationSkill < 1 || wormholeNavigationSkill > 10)
      ) {
        return req.error(
          400,
          `Wormhole Navigation Skill must be between 1 and 10. Received: ${wormholeNavigationSkill}`
        );
      }

      if (
        wormholeNavigationSkill === undefined ||
        wormholeNavigationSkill < 3
      ) {
        console.log(
          `[BEFORE] Skill too low. Setting skill to 3 for mandatory simulator training.`
        );
        req.data.wormholeNavigationSkill = 3;
      }

      console.log(
        `[BEFORE CREATE] Spacefarer ${req.data.name} prepared and validated for launch.`
      );
    });

    this.after('CREATE', Spacefarers, async (data) => {
      const emailBody = `Subject: Welcome to the Stars, ${data.name}!\n\n
          Congratulations on starting your adventurous journey! Your Spacefarer ID is ${
            data.ID
          }.
        Your Wormhole Navigation Skill rating is ${
          data.wormholeNavigationSkill
        }/9.99.
        We embark on ${data.dateOfEmbarkment ? data.dateOfEmbarkment : 'TBD'}.
        Launch sequence complete. Have a wonderful day among the stars!`;

      console.log('-----------------------------------------');
      console.log(`[AFTER] Cosmic Notification Sent to: ${data.email}`);
      console.log(`[Email Mock]:\n${emailBody}`);
      console.log('-----------------------------------------');

      const textBody = `
Congratulations on starting your adventurous journey!
Your Spacefarer ID is ${data.ID}.
Your Wormhole Navigation Skill rating is ${data.wormholeNavigationSkill}/9.99.
We embark on ${data.dateOfEmbarkment ? data.dateOfEmbarkment : 'TBD'}.
Launch sequence complete. Have a wonderful day among the stars!`;

      const htmlBody = `
                <strong>Congratulations on starting your adventurous journey!</strong>
                <p>Your Spacefarer ID is <strong>${data.ID}</strong>.</p>
                <p>Your Wormhole Navigation Skill rating is <strong>${
                  data.wormholeNavigationSkill
                }/9.99</strong>.</p>
                <p>We embark on: ${
                  data.dateOfEmbarkment ? data.dateOfEmbarkment : 'TBD'
                }</p>
                <p>Launch sequence complete. Have a wonderful day among the stars!</p>`;

      const sendSmtpEmail = new SibApiV3Sdk.SendSmtpEmail();

      sendSmtpEmail.subject = `Welcome to the Stars, ${data.name}!`;
      sendSmtpEmail.htmlContent = htmlBody;
      sendSmtpEmail.textContent = textBody;

      // The sender MUST be a verified sender email in your Brevo account
      sendSmtpEmail.sender = {
        name: 'Galactic Academy',
        email: process.env.EMAIL || 'YOUR email',
      };
      sendSmtpEmail.to = [{ email: data.email, name: data.name }];

      try {
        const result = await apiInstance.sendTransacEmail(sendSmtpEmail);
        console.log(
          `[AFTER] Cosmic Notification (via Brevo) successfully sent to: ${data.email}. Message ID: ${result.messageId}`
        );
      } catch (error) {
        console.error(
          `[AFTER] ERROR sending email via Brevo to ${data.email}.`,
          error.response ? error.response.text : error.toString()
        );
      }
    });
    return super.init();
  }
}
module.exports = SpacefarerService;
