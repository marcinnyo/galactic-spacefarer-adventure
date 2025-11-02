const mockSendTransacEmail = jest.fn(async (sendSmtpEmail) => {
  global.brevoMockedCall = sendSmtpEmail;

  return { messageId: 'MOCKED-BREVO-ID-12345' };
});

const MockTransactionalEmailsApi = jest.fn(() => ({
  sendTransacEmail: mockSendTransacEmail,
}));

const MockSendSmtpEmail = jest.fn(function () {});

module.exports = {
  ApiClient: {
    instance: {
      authentications: { 'api-key': { apiKey: '' } },
    },
  },
  TransactionalEmailsApi: MockTransactionalEmailsApi,
  SendSmtpEmail: MockSendSmtpEmail,
  __sendTransacEmailMock: mockSendTransacEmail,
};
