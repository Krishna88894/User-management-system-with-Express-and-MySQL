require('dotenv').config();
const { faker } = require('@faker-js/faker');
const mysql = require('mysql2');
const express = require("express");
const path = require("path");
const app = express();
const ejs = require("ejs");
const methodOverride = require("method-override");
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD
});
let getRandomUser = () => {
  return [
    faker.string.uuid(),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),
  ];
}
app.listen(process.env.PORT || 8080, () =>{
    console.log(`Server is running on port ${process.env.PORT || 8080}`);
});


app.get("/", (req, res) => {
    let q = "select * from user";
    try{
        connection.query(q, (err, users) => {
            if(err) throw err;
            res.render("home.ejs", {users});
        });
    }
    catch (err){
        res.send("error occured");
    }
    
})
app.get("/user/:id/edit", (req, res) =>{
    let id = req.params.id;
    let q = `select * from user where id = '${id}'`;
    try{
        connection.query(q, (err, result) => {
            if(err) throw err;
            console.log(result);
            res.render("edit.ejs" , {user:result[0]});
        });
    }
    catch (err){
        res.send("error occured");
    }
});
app.patch("/user/:id", (req, res) => {
    let pwd = req.body.password;
    let id = req.params.id;
    let q = `select * from user where id = '${id}'`;
    try{
        connection.query(q, (err, result) => {
            if(err) throw err;
            if(result[0].password !== pwd){
                return res.send("Incorrect password");
            }
            let newUsername = req.body.username;
            let updateQuery = `update user set username = '${newUsername}' where id = '${id}'`;
            connection.query(updateQuery, (err, updateResult) => {
                if(err) throw err;
                res.redirect("/");
            });
        });
    }
    catch (err){
        res.send("error occured");
    }

});
app.get("/users/new", (req, res) => {
    res.render("add.ejs");
});
app.post("/user", (req, res) => {
    try{
    let q = "insert into user (id, username, email, password) values (?, ?, ?, ?)";
    let {username, email, password} = req.body;
    let id = faker.string.uuid();
        connection.query(q, [id, username, email, password], (err, result) =>{
            if(err) throw err;
            res.redirect("/");
        });
    }
    catch (err){
        res.send("error occured");
    }
});
app.delete("/user/:id", (req, res) => {
    let id = req.params.id;
    let q = `select * from user where id = '${id}'`;
    try{
        connection.query(q, (err, result) => {
            if(err) throw err;
            res.render("delete.ejs", {user: result[0]});
        });
    }
    catch (err){
        res.send("error occured");
    }
});
app.post("/user/:id/confirm", (req, res) => {
    let id = req.params.id;
    let q = `select * from user where id = '${id}'`;
    try{
        connection.query(q, (err, result) => {
            console.log(result);
            if(err) throw err;
            res.render("confirm-delete.ejs", {user: result[0]});
        });
    }
    catch (err){
        res.send("error occured");
    }
});
app.post("/user/:id/delete", (req, res) => {
    let id = req.params.id;
    let {email, password} = req.body;
    let q = `select * from user where id = '${id}'`;
    try{
        connection.query(q, (err, result) => {
            if(err) throw err;
            if(result[0].email !== email || result[0].password !== password){
                return res.send("<script>alert('Incorrect email or password'); history.back();</script>");
            }
            let deleteQuery = `delete from user where id = '${id}'`;
            connection.query(deleteQuery, (err, deleteResult) => {
                if(err) throw err;
                res.redirect("/");
            });
        });
    }
        catch (err){
            res.send("error occured");
        }

});












