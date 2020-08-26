CREATE DATABASE RH_CAPACITACIONES;

USE RH_CAPACITACIONES;

CREATE TABLE user (
  id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
  role_id INT NOT NULL,
  first_name VARCHAR(128) NOT NULL,
  last_name VARCHAR(128) NOT NULL,
  email VARCHAR(128) NOT NULL,
  username VARCHAR(128) NOT NULL,
  password VARCHAR(256) NOT NULL,
  is_active BOOLEAN,
  department VARCHAR(128),
  job_title_id INT,
  phone VARCHAR(128),
  city VARCHAR(128),
  region VARCHAR(128),
  hiring_date DATE,
  employee_code VARCHAR(128),
  photo VARCHAR(128),
  folder_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by INT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  updated_by INT,
  deleted_at DATETIME,
  deleted_by INT
);

CREATE TABLE folder (
  id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
  name VARCHAR(64),
  parent_id INT(8),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by INT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  updated_by INT,
  deleted_at DATETIME,
  deleted_by INT
);

CREATE TABLE role (
  id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
  name VARCHAR(64) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by INT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  updated_by INT,
  deleted_at DATETIME,
  deleted_by INT
);

CREATE TABLE permission (
  id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
  name VARCHAR(128),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by INT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  updated_by INT,
  deleted_at DATETIME,
  deleted_by INT
);

CREATE TABLE role_permission (
  role_id INT NOT NULL,
  permission_id INT NOT NULL
);


CREATE TABLE area (
  id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
  title VARCHAR(300),
  description VARCHAR(300),
  uid VARCHAR(16),
  color VARCHAR(10),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by INT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  updated_by INT,
  deleted_at DATETIME,
  deleted_by INT
);

  
CREATE TABLE team (
  id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
  area_id INT(8) NOT NULL,
  name VARCHAR(128) NOT NULL,
  description VARCHAR(300),
  thumbnail VARCHAR(600),
  is_active BOOLEAN,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by INT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  updated_by INT,
  deleted_at DATETIME,
  deleted_by INT
);


CREATE TABLE user_team (
  user_id INT(8) NOT NULL,
  team_id INT(8) NOT NULL
);

CREATE TABLE instructor (
  id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
  user_id INT(8) NOT NULL,
  description VARCHAR(300),
  certificate VARCHAR(300),
  is_intern BOOLEAN DEFAULT TRUE, 
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by INT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  updated_by INT,
  deleted_at DATETIME,
  deleted_by INT
);


CREATE TABLE skill (
  id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
  instructor_id INT(8) NOT NULL,
  title VARCHAR(300)
);


CREATE TABLE instructor_request (
  id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
  user_id INT(8) NOT NULL,
  message VARCHAR(300),
  was_seen BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by INT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  updated_by INT,
  deleted_at DATETIME,
  deleted_by INT
);


CREATE TABLE course (
  id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
  instructor_id INT(8) NOT NULL,
  title VARCHAR(128),
  description VARCHAR(1000),
  thumbnail VARCHAR(300),
  cost DOUBLE,
  is_public BOOLEAN,
  validated BOOLEAN DEFAULT FALSE,
  type ENUM('face_to_face', 'public_online', 'private_online', 'blended'),
  reward_points  MEDIUMINT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by INT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  updated_by INT,
  deleted_at DATETIME,
  deleted_by INT
);


CREATE TABLE learning_goal (
  id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
  course_id INT(8) NOT NULL,
  goal VARCHAR(300)
);


CREATE TABLE required_skill (
  id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
  course_id INT(8) NOT NULL,
  requirement VARCHAR(300)
);


CREATE TABLE category (
  id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
  category VARCHAR(128),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by INT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  updated_by INT,
  deleted_at DATETIME,
  deleted_by INT
);


CREATE TABLE course_category (
  id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
  course_id INT(8) NOT NULL,
  category_id INT(8) NOT NULL
);


CREATE TABLE job_title (
  id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
  title VARCHAR(300),
  description VARCHAR(1000),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by INT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  updated_by INT,
  deleted_at DATETIME,
  deleted_by INT
);


CREATE TABLE job_competence (
  id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
  title VARCHAR(300),
  description VARCHAR(1200),
  type ENUM('soft', 'technical', 'cardinal'),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_by INT,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  updated_by INT,
  deleted_at DATETIME,
  deleted_by INT
);


CREATE TABLE job_title_job_competence (
  job_title_id INT(8) NOT NULL,
  job_competence_id INT(8) NOT NULL
);