USE RH_CAPACITACIONES;

-- Role
INSERT INTO role ( name ) VALUES ('ADMIN');

INSERT INTO role ( name ) VALUES ( 'INSTRUCTOR' );

INSERT INTO role( name ) VALUES ( 'STUDENT' );


-- Permission
INSERT INTO permission( name ) VALUES ( 'DEVELOPER' );


-- Folder
INSERT INTO folder ( name, parent_id ) VALUES ( 'Main', null );

INSERT INTO folder( name, parent_id ) VALUES ( 'child 1', 1 );

INSERT INTO folder ( name, parent_id ) VALUES ( 'child 2', 1 );

INSERT INTO folder ( name, parent_id ) VALUES ( 'child 3', 1 );

INSERT INTO folder ( name, parent_id ) VALUES ( 'child 2a', 2 );

INSERT INTO area ( title, description, uid, color ) VALUES ( 'Sistemas', NULL, 'ARE-SIS-01','#4285F4' )


-- Team (Group)
-- INSERT INTO team ( area_id, name, description, thumbnail, is_active ) VALUES (
--   1,
--   "Alpha",
--   "Grupo destinado a la grandeza en este sucio mundo, solo ellos podran obtener la redencion de los dioses.",
--   "https://images-na.ssl-images-amazon.com/images/I/51NA4HfQo1L.jpg",
--   true
-- );