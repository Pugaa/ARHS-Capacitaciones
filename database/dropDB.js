function dropDB() {
    require('dotenv').config();
    var rl = require('readline').createInterface({
        input: process.stdin,
        output: process.stdout
    });
    // eslint-disable-next-line no-useless-catch
    try {
        rl.question('Are you sure you want to DELETE the database? ( yes ): ', function (r) {
            if (r !== 'yes') {
                process.exit();
            }
            else {
                require('mysql2/promise')
                    .createConnection({
                    host: process.env.DB_HOST,
                    user: process.env.DB_USER,
                    password: process.env.DB_PASSWORD,
                    port: process.env.DB_PORT
                })
                    .then(function (db) {
                    db.query("DROP DATABASE " + process.env.DB_NAME)
                        .then(function () { return console.log('🟢 DATABASE DELETED 🟢'); })["catch"](function (e) { return console.log('🔴', e); })["finally"](function () { return process.exit(); });
                })["catch"](function (e) {
                    console.log('🔴', e);
                    process.exit();
                });
            }
        });
    }
    catch (error) {
        throw error;
    }
}
dropDB();
