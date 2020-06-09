USE RH_CAPACITACIONES;

ALTER TABLE users
ADD FOREIGN KEY (role_id) REFERENCES Roles(id);

ALTER TABLE users
ADD FOREIGN KEY (created_by) REFERENCES users(id);
ALTER TABLE users
ADD FOREIGN KEY (updated_by) REFERENCES users(id);
ALTER TABLE users
ADD FOREIGN KEY (deleted_by) REFERENCES users(id);

-- ALTER TABLE Folder
-- ADD FOREIGN KEY (parent) REFERENCES Folder(id);

ALTER TABLE roles
ADD FOREIGN KEY (created_by) REFERENCES roles(id);
ALTER TABLE roles
ADD FOREIGN KEY (updated_by) REFERENCES roles(id);
ALTER TABLE roles
ADD FOREIGN KEY (deleted_by) REFERENCES roles(id);

ALTER TABLE permissions
ADD FOREIGN KEY (created_by) REFERENCES permissions(id);
ALTER TABLE permissions
ADD FOREIGN KEY (updated_by) REFERENCES permissions(id);
ALTER TABLE permissions
ADD FOREIGN KEY (deleted_by) REFERENCES permissions(id);

ALTER TABLE roles_permissions
ADD FOREIGN KEY (role_id) REFERENCES roles(id);
ALTER TABLE roles_permissions
ADD FOREIGN KEY (permission_id) REFERENCES permissions(id);

