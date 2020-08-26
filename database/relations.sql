USE RH_CAPACITACIONES;

-- User
ALTER TABLE user
ADD FOREIGN KEY (role_id) REFERENCES role(id);
ALTER TABLE user
ADD FOREIGN KEY (folder_id) REFERENCES folder(id);
ALTER TABLE user
ADD FOREIGN KEY (job_title_id) REFERENCES job_title(id);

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
ADD FOREIGN KEY (area_id) REFERENCES area(id);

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


-- Course
ALTER TABLE course
ADD FOREIGN KEY (instructor_id) REFERENCES instructor(id);

ALTER TABLE course
ADD FOREIGN KEY (created_by) REFERENCES user(id);
ALTER TABLE course
ADD FOREIGN KEY (updated_by) REFERENCES user(id);
ALTER TABLE course
ADD FOREIGN KEY (deleted_by) REFERENCES user(id);


-- Learning goal
ALTER TABLE learning_goal
ADD FOREIGN KEY (course_id) REFERENCES course(id);


-- Required skill
ALTER TABLE required_skill
ADD FOREIGN KEY (course_id) REFERENCES course(id);


-- category
ALTER TABLE category
ADD FOREIGN KEY (created_by) REFERENCES user(id);
ALTER TABLE category
ADD FOREIGN KEY (updated_by) REFERENCES user(id);
ALTER TABLE category
ADD FOREIGN KEY (deleted_by) REFERENCES user(id);


-- Course Category
ALTER TABLE course_category
ADD FOREIGN KEY (course_id) REFERENCES course(id);
ALTER TABLE course_category
ADD FOREIGN KEY (category_id) REFERENCES category(id);


-- Job Title
ALTER TABLE job_title
ADD FOREIGN KEY (created_by) REFERENCES user(id);
ALTER TABLE job_title
ADD FOREIGN KEY (updated_by) REFERENCES user(id);
ALTER TABLE job_title
ADD FOREIGN KEY (deleted_by) REFERENCES user(id);


-- Job Competence
ALTER TABLE job_competence
ADD FOREIGN KEY (created_by) REFERENCES user(id);
ALTER TABLE job_competence
ADD FOREIGN KEY (updated_by) REFERENCES user(id);
ALTER TABLE job_competence
ADD FOREIGN KEY (deleted_by) REFERENCES user(id);


-- Job Title Job Competence
ALTER TABLE job_title_job_competence
ADD FOREIGN KEY (job_title_id) REFERENCES job_title(id);
ALTER TABLE job_title_job_competence
ADD FOREIGN KEY (job_competence_id) REFERENCES job_competence(id);


-- Area
ALTER TABLE area
ADD FOREIGN KEY (created_by) REFERENCES user(id);
ALTER TABLE area
ADD FOREIGN KEY (updated_by) REFERENCES user(id);
ALTER TABLE area
ADD FOREIGN KEY (deleted_by) REFERENCES user(id);