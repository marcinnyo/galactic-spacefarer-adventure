using { sap.galactic as db } from '../db/schema';
service DepartmentService @(path: '/galactic/department') {
    entity Departments as projection on db.Departments;
}