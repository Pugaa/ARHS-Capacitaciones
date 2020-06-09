USE RH_CAPACITACIONES;

INSERT INTO roles (
  name
)
VALUES (
  'ADMIN'
);
INSERT INTO roles (
  name
)
VALUES (
  'INSTRUCTOR'
);
INSERT INTO roles (
  name
)
VALUES (
  'STUDENT'
);

INSERT INTO permissions (
  name
)
VALUES (
  'DEVELOPER'
);

INSERT INTO users
  (
    role_id,
    first_name,
    last_name,
    email,
    username,
    password,
    is_active,
    department,
    job_title,
    phone,
    city,
    region,
    hiring_date,
    employee_code,
    photo,
    folder_path
  )
VALUES (
  1,
  'Administrator',
  'Developer',
  'admin@email.com',
  'developer',
  '123',
  true,
  'Sistemas',
  'Developer',
  '331231241',
  'Guadalajara',
  'Oeste',
  '2020-06-13',
  '0111',
  null,
  '/root'
);

INSERT INTO folders (
  name, parent, children
)
VALUES (
  '/root',
  'NAN',
  '[]'
)