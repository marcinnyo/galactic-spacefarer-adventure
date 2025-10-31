using { sap.galactic as db } from '../db/schema';
service PositionService @(path: '/galactic/position') {
    entity Positions @(requires: 'admin') as projection on db.Positions;
}