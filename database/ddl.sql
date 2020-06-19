CREATE DATABASE RH_CAPACITACIONES;

USE RH_CAPACITACIONES;

  CREATE TABLE users
  (
    id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
    role_id INT NOT NULL,
    first_name VARCHAR(128) NOT NULL,
    last_name VARCHAR(128) NOT NULL,
    email VARCHAR(128) NOT NULL,
    username VARCHAR(128) NOT NULL,
    password VARCHAR(256) NOT NULL,
    is_active BOOLEAN,
    department VARCHAR(128),
    job_title VARCHAR(128),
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

  CREATE TABLE folders
  (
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

  CREATE TABLE roles
  (
    id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
    name VARCHAR(64) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    updated_by INT,
    deleted_at DATETIME,
    deleted_by INT
  );

  CREATE TABLE permissions
  (
    id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
    name VARCHAR(128),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by INT,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    updated_by INT,
    deleted_at DATETIME,
    deleted_by INT
  );

  CREATE TABLE roles_permissions
  (
  role_id INT NOT NULL,
  permission_id INT NOT NULL
  );

-- drop database RH_CAPACITACIONES