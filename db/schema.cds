namespace sap.galactic;

using { managed } from '@sap/cds/common';


entity Departments : managed {
    key ID : UUID;
    
    @assert.unique.message: 'This name already exists.'
    name : String(50) @mandatory not null;

    sapcefarers : Association to many SAPcefarers on sapcefarers.department = $self; 
}

entity Positions : managed {
    key ID : UUID;
    
    @assert.unique.message: 'This name already exists.'
    name : String(50) @mandatory not null;

    sapcefarers : Association to many SAPcefarers on sapcefarers.position = $self; 
}

entity SAPcefarers : managed {
    key ID : UUID;
    
    @assert.unique.message: 'This name already exists.'
    name : String(50) @mandatory not null;

    @assert.format: '^\S+@\S+\.\S+$'
    @assert.format.message: 'Provide a valid email address'
    email : String @mandatory not null;

    department : Association to Departments;
    position : Association to Positions;

    @assert.range: [ 1.00, 9.99 ]
    wormholeNavigationSkill : Decimal(3, 2) @mandatory; 

    @assert.range: [ 500, 999999 ]
    stardustCollection : Integer @mandatory; 
    
    originPlanet : String(50) @mandatory; 
    spacesuitColor : String(30); 
}
