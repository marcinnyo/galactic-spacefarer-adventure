const cds = require('@sap/cds');

class SpacefarerService extends cds.ApplicationService {
  init() {
    const { SAPcefarers } = this.entities;

    // Register a 'before' handler for the 'READ' operation on the SAPcefarers entity
    this.before('READ', SAPcefarers, (req) => {
      // req.user is an instance of cds.User and holds the authenticated user details
      const userId = req.user.id;
      const userTenant = req.user.tenant;
      const userRoles = req.user.roles;

      // Console log the relevant information
      console.log('--- READ Operation Triggered ---');
      console.log(`User ID: ${userId}`);
      console.log(`Tenant ID: ${userTenant}`);
      console.log(`User Roles: ${userRoles}`);

      // Log the entire user object for full debugging context
      console.log('Full User Object:', req.user);

      // Log the request object itself for more context on the incoming request (query, headers, etc.)
      // **Caution:** This can be very verbose.
      // console.log('Full Request Object:', req)
      console.log('------------------------------');
    });
    return super.init();
  }
}
module.exports = SpacefarerService;
