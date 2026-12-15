// step one: import packages
const express = require("express");
const mysql = require("mysql2/promise");
// step two: initialize express
const app = express();
// step nine: middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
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
// step seven: create table
app.get("/createTable", async (req, res) => {
  try {
    let createTableQuery = `CREATE TABLE IF NOT EXISTS userInfo(
      user_id int auto_increment,
      user_first_name varchar(255) null,
      user_last_name varchar(255) null,
      user_email varchar(255) not null,
      user_batch varchar(255) not null,
      user_group varchar(255) not null,
      user_course varchar(255) not null,
      PRIMARY KEY(user_id)
    )`;
    let [result] = await myDbConnection.query(createTableQuery);
    console.log(result);
    res.send("table created successfully");
  } catch (error) {
    console.log(error);
  }
});
// step eight: insert data
app.post("/createUser", async (req, res) => {
  try {
    console.log(req.body);
    const { firstName, lastName, email, batch, group, course } = req.body;
    let insertQuery = `
  INSERT INTO userInfo(
    user_first_name,
    user_last_name,
    user_email,
    user_batch,
    user_group,
    user_course
  )
  VALUES (?, ?, ?, ?, ?, ?)
`;
    const [result] = await myDbConnection.query(insertQuery, [
      firstName,
      lastName,
      email,
      batch,
      group,
      course,
    ]);
    console.log(result);
    res.send("user inserted successfully");
  } catch (err) {
    console.log(err);
  }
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
