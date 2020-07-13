USE RH_CAPACITACIONES;

-- User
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


-- Folder
ALTER TABLE folder
ADD FOREIGN KEY (parent_id) REFERENCES folder(id);

ALTER TABLE folder
ADD FOREIGN KEY (created_by) REFERENCES user(id);
ALTER TABLE folder
ADD FOREIGN KEY (updated_by) REFERENCES user(id);
ALTER TABLE folder
ADD FOREIGN KEY (deleted_by) REFERENCES user(id);


-- Role
ALTER TABLE role
ADD FOREIGN KEY (created_by) REFERENCES user(id);
ALTER TABLE role
ADD FOREIGN KEY (updated_by) REFERENCES user(id);
ALTER TABLE role
ADD FOREIGN KEY (deleted_by) REFERENCES user(id);


-- Permission
ALTER TABLE permission
ADD FOREIGN KEY (created_by) REFERENCES user(id);
ALTER TABLE permission
ADD FOREIGN KEY (updated_by) REFERENCES user(id);
ALTER TABLE permission
ADD FOREIGN KEY (deleted_by) REFERENCES user(id);


-- Role_Permission
ALTER TABLE role_permission
ADD FOREIGN KEY (role_id) REFERENCES role(id);
ALTER TABLE role_permission
ADD FOREIGN KEY (permission_id) REFERENCES permission(id);


-- Team (group)
ALTER TABLE team
ADD FOREIGN KEY (created_by) REFERENCES user(id);
ALTER TABLE team
ADD FOREIGN KEY (updated_by) REFERENCES user(id);
ALTER TABLE team
ADD FOREIGN KEY (deleted_by) REFERENCES user(id);


-- User_Team
ALTER TABLE user_team
ADD FOREIGN KEY (user_id) REFERENCES user(id);
ALTER TABLE user_team
ADD FOREIGN KEY (team_id) REFERENCES team(id);


-- Instructor
ALTER TABLE instructor
ADD FOREIGN KEY (user_id) REFERENCES user(id);

ALTER TABLE instructor
ADD FOREIGN KEY (created_by) REFERENCES user(id);
ALTER TABLE instructor
ADD FOREIGN KEY (updated_by) REFERENCES user(id);
ALTER TABLE instructor
ADD FOREIGN KEY (deleted_by) REFERENCES user(id);


-- Skill
ALTER TABLE skill
ADD FOREIGN KEY (instructor_id) REFERENCES instructor(id) ON DELETE CASCADE;


-- Instructor_request
ALTER TABLE instructor_request
ADD FOREIGN KEY (user_id) REFERENCES user(id);

ALTER TABLE instructor_request
ADD FOREIGN KEY (created_by) REFERENCES user(id);
ALTER TABLE instructor_request
ADD FOREIGN KEY (updated_by) REFERENCES user(id);
ALTER TABLE instructor_request
ADD FOREIGN KEY (deleted_by) REFERENCES user(id);