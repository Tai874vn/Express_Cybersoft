import mysql from "mysql2";

const pool = mysql.createPool({
  host: "localhost",
  port: 3307,
  user: "root",
  password: "123123",
  database: "demo",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

const promisePool = pool.promise();

export default promisePool;
