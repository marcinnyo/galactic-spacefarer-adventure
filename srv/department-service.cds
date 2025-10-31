using { sap.galactic as db } from '../db/schema';
service DepartmentService @(path: '/galactic/department') {
    entity Departments @(requires: 'admin') as projection on db.Departments;
}