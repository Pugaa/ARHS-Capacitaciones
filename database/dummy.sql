USE RH_CAPACITACIONES;

INSERT INTO role
  (
  name
  )
VALUES
  (
    'ADMIN'
);

INSERT INTO role
  (
  name
  )
VALUES
  (
    'INSTRUCTOR'
);

INSERT INTO role
  (
  name
  )
VALUES
  (
    'STUDENT'
);

INSERT INTO permission
  (
  name
  )
VALUES
  (
    'DEVELOPER'
);

INSERT INTO folder
  (
  name, parent_id
  )
VALUES
  (
    'General',
    null
);
INSERT INTO folder
  (
  name, parent_id
  )
VALUES
  (
    'child 1',
    1
);
INSERT INTO folder
  (
  name, parent_id
  )
VALUES
  (
    'child 2',
    1
);
INSERT INTO folder
  (
  name, parent_id
  )
VALUES
  (
    'child 3',
    1
);
INSERT INTO folder
  (
  name, parent_id
  )
VALUES
  (
    'child 2a',
    2
);

-- INSERT INTO user
--   (
--   role_id,
--   first_name,
--   last_name,
--   email,
--   username,
--   password,
--   is_active,
--   department,
--   job_title,
--   phone,
--   city,
--   region,
--   hiring_date,
--   employee_code,
--   photo,
--   folder_id
--   )
-- VALUES
--   (
--     1,
--     'Administrator',
--     'Developer',
--     'admin@email.com',
--     'developer',
--     '123',
--     true,
--     'Sistemas',
--     'Developer',
--     '331231241',
--     'Guadalajara',
--     'Oeste',
--     '2020-06-13',
--     '0111',
--     null,
--     1
-- );