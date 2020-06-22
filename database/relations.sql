USE RH_CAPACITACIONES;

ALTER TABLE user
ADD FOREIGN KEY (role_id) REFERENCES role(id);
ALTER TABLE user
ADD FOREIGN KEY (folder_id) REFERENCES folder(id);

ALTER TABLE user
ADD FOREIGN KEY (created_by) REFERENCES user(id);
ALTER TABLE user
ADD FOREIGN KEY (updated_by) REFERENCES user(id);
ALTER TABLE user
ADD FOREIGN KEY (deleted_by) REFERENCES user(id);

ALTER TABLE folder
ADD FOREIGN KEY (parent_id) REFERENCES folder(id);

ALTER TABLE role
ADD FOREIGN KEY (created_by) REFERENCES role(id);
ALTER TABLE role
ADD FOREIGN KEY (updated_by) REFERENCES role(id);
ALTER TABLE role
ADD FOREIGN KEY (deleted_by) REFERENCES role(id);

ALTER TABLE folder
ADD FOREIGN KEY (created_by) REFERENCES folder(id);
ALTER TABLE folder
ADD FOREIGN KEY (updated_by) REFERENCES folder(id);
ALTER TABLE folder
ADD FOREIGN KEY (deleted_by) REFERENCES folder(id);

ALTER TABLE permission
ADD FOREIGN KEY (created_by) REFERENCES permission(id);
ALTER TABLE permission
ADD FOREIGN KEY (updated_by) REFERENCES permission(id);
ALTER TABLE permission
ADD FOREIGN KEY (deleted_by) REFERENCES permission(id);

ALTER TABLE role_permission
ADD FOREIGN KEY (role_id) REFERENCES role(id);
ALTER TABLE role_permission
ADD FOREIGN KEY (permission_id) REFERENCES permission(id);

