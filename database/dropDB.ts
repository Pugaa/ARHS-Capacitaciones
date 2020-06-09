function dropDB() {
  require('dotenv').config();
  const rl = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  // eslint-disable-next-line no-useless-catch
  try {
    rl.question('Are you sure you want to DELETE the database? ( yes ): ', (r) => {
      if (r !== 'yes') {
        process.exit();
      } else {
        require('mysql2/promise')
          .createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            port: process.env.DB_PORT,
          })
          .then((db) => {
            db.query(`DROP DATABASE ${process.env.DB_NAME}`)
              .then(() => console.log('🟢 DATABASE DELETED 🟢'))
              .catch((e) => console.log('🔴', e))
              .finally(() => process.exit());
          })
          .catch((e) => {
            console.log('🔴', e);
            process.exit();
          });
      }
    });
  } catch (error) {
    throw error;
  }
}

dropDB();
