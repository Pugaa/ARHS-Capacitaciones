USE RH_CAPACITACIONES;

ALTER TABLE users
ADD FOREIGN KEY (role_id) REFERENCES roles(id);
ALTER TABLE users
ADD FOREIGN KEY (folder_id) REFERENCES folders(id);

ALTER TABLE users
ADD FOREIGN KEY (created_by) REFERENCES users(id);
ALTER TABLE users
ADD FOREIGN KEY (updated_by) REFERENCES users(id);
-- ALTER TABLE users
-- ADD FOREIGN KEY (deleted_by) REFERENCES users(id);

ALTER TABLE folders
ADD FOREIGN KEY (parent_id) REFERENCES folders(id);

ALTER TABLE roles
ADD FOREIGN KEY (created_by) REFERENCES roles(id);
ALTER TABLE roles
ADD FOREIGN KEY (updated_by) REFERENCES roles(id);
-- ALTER TABLE roles
-- ADD FOREIGN KEY (deleted_by) REFERENCES roles(id);

ALTER TABLE folders
ADD FOREIGN KEY (created_by) REFERENCES folders(id);
ALTER TABLE folders
ADD FOREIGN KEY (updated_by) REFERENCES folders(id);
-- ALTER TABLE folders
-- ADD FOREIGN KEY (deleted_by) REFERENCES folders(id);

ALTER TABLE permissions
ADD FOREIGN KEY (created_by) REFERENCES permissions(id);
ALTER TABLE permissions
ADD FOREIGN KEY (updated_by) REFERENCES permissions(id);
-- ALTER TABLE permissions
-- ADD FOREIGN KEY (deleted_by) REFERENCES permissions(id);

ALTER TABLE roles_permissions
ADD FOREIGN KEY (role_id) REFERENCES roles(id);
ALTER TABLE roles_permissions
ADD FOREIGN KEY (permission_id) REFERENCES permissions(id);

