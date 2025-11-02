using { sap.galactic as db } from '../db/schema';
service SapcefarerService @(path: '/galactic/sapcefarer', requires: 'authenticated-user') {
    @odata.draft.enabled
    entity SAPcefarers @(
        Capabilities.InsertRestrictions: { Insertable: false },
        restrict: [
        {
            grant: 'READ',
            where: (originPlanet = $user.originPlanet)
        },
        {
            grant: 'WRITE',
            where: (createdBy = $user)
        }
    ]) as projection on db.SAPcefarers {
        *,
        createdBy @readonly,
        originPlanet @readonly,
        email @readonly
    }
    entity Spacefarers @(requires: 'admin') as projection on db.SAPcefarers;
}