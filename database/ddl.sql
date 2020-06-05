CREATE DATABASE RH_CAPACITACIONES;

USE RH_CAPACITACIONES;

  CREATE TABLE User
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
    city VARCHAR(128),
    region VARCHAR(128),
    hiring_date DATE,
    employee_code VARCHAR(128),
    photo VARCHAR(128),
    folder_path VARCHAR(128) NOT NULL,
    created_at TIMESTAMP,
    created_by INT,
    updated_at  TIMESTAMP,
    updated_by  INT,
    deleted_at  TIMESTAMP,
    deleted_by  INT
  );

  CREATE TABLE Folder
  (
    id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
    name VARCHAR(64),
    parent VARCHAR(64),
    children VARCHAR(128)
  );

  CREATE TABLE Role
  (
    id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
    name VARCHAR(64) NOT NULL,
    created_at TIMESTAMP,
    created_by INT,
    updated_at TIMESTAMP,
    updated_by INT,
    deleted_at TIMESTAMP,
    deleted_by INT
  );

  CREATE TABLE Permission
  (
    id INT(8) AUTO_INCREMENT NOT NULL PRIMARY KEY,
    name VARCHAR(128),
    created_at TIMESTAMP,
    created_by INT,
    updated_at TIMESTAMP,
    updated_by INT,
    deleted_at TIMESTAMP,
    deleted_by INT
  );

  CREATE TABLE Role_Permission
  (
  role_id INT NOT NULL,
  permission_id INT NOT NULL
  );

-- drop database RH_CAPACITACIONES