using { sap.galactic as db } from '../db/schema';
service SapcefarerService @(path: '/galactic/sapcefarer') {
    entity SAPcefarers as projection on db.SAPcefarers {
        *,
        email @readonly
    }
}