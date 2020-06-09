USE RH_CAPACITACIONES;

INSERT INTO Roles (
  name
)
VALUES (
  'ADMIN'
);
INSERT INTO Roles (
  name
)
VALUES (
  'INSTRUCTOR'
);
INSERT INTO Roles (
  name
)
VALUES (
  'STUDENT'
);

INSERT INTO Permissions (
  name
)
VALUES (
  'DEVELOPER'
);

INSERT INTO Users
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

INSERT INTO Folders (
  name, parent, children
)
VALUES (
  '/root',
  'NAN',
  '[]'
)