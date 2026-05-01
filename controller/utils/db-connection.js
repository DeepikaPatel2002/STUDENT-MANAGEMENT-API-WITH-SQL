
const mysql = require('mysql2');

const connection = mysql.createConnection({

    host:'localhost',
    user:'root',
    database:'student_db',
    password:'987654',
}).promise();

module.exports=connection;


