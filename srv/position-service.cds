using { sap.galactic as db } from '../db/schema';
service PositionService @(path: '/galactic/position') {
    entity Positions as projection on db.Positions;
}