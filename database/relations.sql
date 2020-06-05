USE RH_CAPACITACIONES;

ALTER TABLE User
ADD FOREIGN KEY (role_id) REFERENCES Role(id);

ALTER TABLE User
ADD FOREIGN KEY (created_by) REFERENCES User(id);
ALTER TABLE User
ADD FOREIGN KEY (updated_by) REFERENCES User(id);
ALTER TABLE User
ADD FOREIGN KEY (deleted_by) REFERENCES User(id);

-- ALTER TABLE Folder
-- ADD FOREIGN KEY (parent) REFERENCES Folder(id);

ALTER TABLE Role
ADD FOREIGN KEY (created_by) REFERENCES Role(id);
ALTER TABLE Role
ADD FOREIGN KEY (updated_by) REFERENCES Role(id);
ALTER TABLE Role
ADD FOREIGN KEY (deleted_by) REFERENCES Role(id);

ALTER TABLE Permission
ADD FOREIGN KEY (created_by) REFERENCES Permission(id);
ALTER TABLE Permission
ADD FOREIGN KEY (updated_by) REFERENCES Permission(id);
ALTER TABLE Permission
ADD FOREIGN KEY (deleted_by) REFERENCES Permission(id);

ALTER TABLE Role_Permission
ADD FOREIGN KEY (role_id) REFERENCES Role(id);
ALTER TABLE Role_Permission
ADD FOREIGN KEY (permission_id) REFERENCES Permission(id);

