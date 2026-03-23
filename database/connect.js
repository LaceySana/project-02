const MongoClient = require('mongodb').MongoClient;
const dbUri = process.env.MONGODB_URI;

let _db;

const initDb = (callback) => {
    if (_db) {
        console.log('Db is already initialized!');
        return callback(null, _db);
    }
    MongoClient.connect(dbUri)
        .then((client) => {
            _db = client;
            console.log('Database connected!');
            callback(null, _db);
        })
        .catch((err) => {
            callback(err);
        });
};

const getDb = () => {
    if (!_db) {
        throw Error('Db not initialized.');
    }

    return _db;
};

module.exports = {
    initDb,
    getDb
};
