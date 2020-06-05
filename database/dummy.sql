USE RH_CAPACITACIONES;

INSERT INTO Role (
  name
)
VALUES (
  'ADMIN'
);
INSERT INTO Role (
  name
)
VALUES (
  'INSTRUCTOR'
);
INSERT INTO Role (
  name
)
VALUES (
  'STUDENT'
);

INSERT INTO Permission (
  name
)
VALUES (
  'DEVELOPER'
);

INSERT INTO User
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
  'Guadalajara',
  'Oeste',
  'Thu Jun 04 2020 10:42:51 GMT-0500',
  '0111',
  null,
  '/root'
);

INSERT INTO Folder (
  name, parent, children
)
VALUES (
  '/root',
  'NAN',
  '[]'
)