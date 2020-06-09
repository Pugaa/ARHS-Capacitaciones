async function initDB() {
  require('dotenv').config();
  // eslint-disable-next-line no-useless-catch
  try {
    const ddl = require('fs')
      .readFileSync(require('path').join(__dirname, 'ddl.sql'), { encoding: 'UTF-8' })
      .split(';\n');
    const relations = require('fs')
      .readFileSync(require('path').join(__dirname, 'relations.sql'), { encoding: 'UTF-8' })
      .split(';\n');
    const dummy = require('fs')
      .readFileSync(require('path').join(__dirname, 'dummy.sql'), { encoding: 'UTF-8' })
      .split(';\n');

    const db = await require('mysql2/promise').createConnection({
      // database: process.env.DB_NAME,
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      port: process.env.DB_PORT,
    });
    for (let query of ddl) {
      query = query.trim();
      if (query.length !== 0 && !query.match(/\/\*/)) {
        await db.query(query);
      }
    }
    for (let query of relations) {
      query = query.trim();
      if (query.length !== 0 && !query.match(/\/\*/)) {
        await db.query(query);
      }
    }
    for (let query of dummy) {
      query = query.trim();
      if (query.length !== 0 && !query.match(/\/\*/)) {
        await db.query(query);
      }
    }
    return Promise.resolve('🟢OK');
  } catch (error) {
    throw error;
  }
}

initDB()
  .then((r) => {
    console.log(r);
    process.exit();
  })
  .catch((e) => {
    console.log('🔴', e);
    process.exit();
  });
