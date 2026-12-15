// step one: import packages
const express = require("express");
const mysql = require("mysql2/promise");
// step two: initialize express
const app = express();
// step three: database configuration
const myDbConnection = mysql.createPool({
  host: "localhost",
  user: "augUser",
  password: "augUser321",
  database: "augDatabase",
  connectionLimit: 10,
  waitForConnections: true,
  queueLimit: 0,
});
// step five: going and creating the database and user
// step six:test route
app.get("./test", (res, req) => {
  res.send("backend is working");
});
// step four: server and db connection setup
async function startServer() {
  try {
    const connection = await myDbConnection.getConnection();
    console.log("database is connected successfully");
    const PORT = 4700;
    app.listen(PORT, () => {
      console.log(`server is listning on port ${PORT}`);
    });
  } catch (err) {
    console.log(err);
  }
}
startServer();
