USE RH_CAPACITACIONES;

ALTER TABLE Users
ADD FOREIGN KEY (role_id) REFERENCES Roles(id);

ALTER TABLE Users
ADD FOREIGN KEY (created_by) REFERENCES Users(id);
ALTER TABLE Users
ADD FOREIGN KEY (updated_by) REFERENCES Users(id);
ALTER TABLE Users
ADD FOREIGN KEY (deleted_by) REFERENCES Users(id);

-- ALTER TABLE Folder
-- ADD FOREIGN KEY (parent) REFERENCES Folder(id);

ALTER TABLE Roles
ADD FOREIGN KEY (created_by) REFERENCES Roles(id);
ALTER TABLE Roles
ADD FOREIGN KEY (updated_by) REFERENCES Roles(id);
ALTER TABLE Roles
ADD FOREIGN KEY (deleted_by) REFERENCES Roles(id);

ALTER TABLE Permissions
ADD FOREIGN KEY (created_by) REFERENCES Permissions(id);
ALTER TABLE Permissions
ADD FOREIGN KEY (updated_by) REFERENCES Permissions(id);
ALTER TABLE Permissions
ADD FOREIGN KEY (deleted_by) REFERENCES Permissions(id);

ALTER TABLE Roles_Permissions
ADD FOREIGN KEY (role_id) REFERENCES Roles(id);
ALTER TABLE Roles_Permissions
ADD FOREIGN KEY (permission_id) REFERENCES Permissions(id);

