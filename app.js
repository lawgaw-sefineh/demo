// step one: import packages
const express = require("express");
const mysql = require("mysql2/promise");
const dotenv = require("dotenv");
const cors = require("cors");
dotenv.config();
// step two: initialize express
const app = express();
// step nine: middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors({}));
// step three: database configuration
const myDbConnection = mysql.createPool({
  // host: "localhost",
  // user: "augUser",
  // password: "augUser321",
  // database: "augDatabase",
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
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
// ! step 10: get inserted data
app.get("/getAllUsers", async (req, res) => {
  try {
    let getAllUsersQuery = `
      SELECT * FROM userInfo
    `;
    // ^ for ASC or DSC
    // * SELECT * from userInfo ORDER BY user_id ASC
    // * SELECT * from userInfo ORDER BY user_id DEC
    const [result] = await myDbConnection.query(getAllUsersQuery);
    res.send(result);
  } catch (error) {
    console.log(error);
  }
});
// ! Step 11: update data
app.patch("/user/:user_id", async (req, res) => {
  try {
    const { user_id } = req.params;
    const { user_group } = req.body;

    let updateQuery = `
      UPDATE userInfo
      SET user_group = ?
      WHERE user_id = ?
    `;

    const [result] = await myDbConnection.query(updateQuery, [
      user_group,
      user_id,
    ]);
    console.log(result);
    if (result.affectedRows === 0) {
      res.send("user not found!");
    }
    {
      res.send(`${firstName}, your  group is  updated successfully!`);
    }
  } catch (error) {
    console.log(error);
  }
});
// ! step 12 : to update the whole thing (updating the whole thing)
app.put("/user/:user_id", async (req, res) => {
  try {
    const { user_id } = req.params;

    const { firstName, lastName, email, batch, group, course } = req.body;

    let updateQuery = `
      UPDATE userInfo
      SET
        user_first_name = ?,
        user_last_name = ?,
        user_email = ?,
        user_batch = ?,
        user_group = ?,
        user_course = ?
      WHERE user_id = ?
    `;

    const [result] = await myDbConnection.query(updateQuery, [
      firstName,
      lastName,
      email,
      batch,
      group,
      course,
      user_id,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).send("User not found");
    }

    res.send("User updated successfully");
  } catch (err) {
    console.log(err);
    res.status(500).send("Error updating user");
  }
});
// ! step 13: delete data
app.delete("/user/:user_id", async (req, res) => {
  try {
    const { user_id } = req.params;
    let deleteQuery = `
      DELETE FROM userInfo
      WHERE user_id = ?
    `;

    const [result] = await myDbConnection.query(deleteQuery, [user_id]);
    res.send("user deleted successfully");
  } catch (error) {
    console.log(error);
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
