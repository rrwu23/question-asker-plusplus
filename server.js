//section: import

import express from 'express';
import pg from 'pg';
import path from "path";
import { fileURLToPath } from "url";
import jwt from 'jsonwebtoken';
import env from 'dotenv';
import cookieParser from 'cookie-parser';
//end: import


class StringArrayTools{
    static generalizeString(arg){
        return arg.split(' ').join('').toLowerCase();
    }

    static gen6numbers(){
      return Math.floor(100_000 + Math.random()*900_000).toString().padStart(6, '0')
    }
}

// 

/**
 * index managing and user interactions:
 * * frontend
 * 
 * anwserChecking and sending first data:
 * * backend
*/

//---------------------------------------//
const app = express();
const port = 3000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
env.config();
console.log(process.env.DBUSER)



const pool = new pg.Pool({
  user: process.env.DBUSER,
  host: 'localhost',
  database: 'PersonalWebsiteDB',
  password: process.env.DBPASSWORD,
  port: 5432,
});


const cookieOptions = {
    httpOnly: true, //sent only with http
    sameSite: "Lax", //same domain same cookie
    secure: false, //allow http
    maxAge: 1000 * 60 * 60 * 12 //12h
}

function getuser(req){
    const token = req.cookies.token; //gets the token forom cookie
    console.log(req.cookies);
    if (!token) {console.log("no token"); return null;} //if token does not exist return null
    try{
        console.log('yay')
        return jwt.verify(token, process.env.JWTSECRET); //auth success
    } catch(err){
        console.log('wrong token')
        return null; //wrong hash
    }
}

function sign(user){
    return jwt.sign(user, process.env.JWTSECRET, {expiresIn: '12h'});
}


app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/questions/:type', async (req, res) => {
    const qType = req.params.type;
    console.log(qType)
    const questions = (await pool.query('select q.id, q.question from question as q where q.type = $1 order by id asc', [qType])).rows
    res.json(questions);
})

app.post('/login', async (req, res) => {
    console.log('logging in...')
    const username = req.body.username
    const hash = (await pool.query('select * from users where username=$1', [username])).rows[0].password;
    const pass = req.body.password;

    if (await bcrypt.compare(pass, hash)){
        console.log("login success");
        //generate JWT;
        const userJson = {
            uname: username,
            password: pass,
        }

        var aTOKEN = sign(userJson);
        res.cookie('token', aTOKEN, cookieOptions);
        res.redirect('/');
        return;
    } else{
        console.log('login failed');
        res.render('login.ejs').sendStatus(400);
        return;
    } 
});

app.get('/login', (req, res) => {
    res.render('login.ejs');
});

app.post('/checkAnwser', async (req, res) => {
    console.log(req.body);
    const qType = req.body.type || "arithmetic";
    const response = req.body.anwser || 'null!';
    console.log(response)
    const anwser = (await pool.query('select * from getquestiontype($1, $2)', [(req.body.id || 0) + 1, qType])).rows[0].anwser;
    console.log(anwser);
    let correct = false
    if (StringArrayTools.generalizeString(anwser) == StringArrayTools.generalizeString(response)){
        correct = true
    } 
    console.log(correct);

    res.json({ iscorrect: correct}); 
});

app.get('/checkArray', async (req, res) => {
    const array = req.body.array;
});

app.get('/admin', (req, res) => {
    res.render('something.ejs');
});

app.get('/', (req, res) => {
    const user = getuser(req);
    if (!user) return res.redirect('/login')
});


app.listen(port,  () => {
    console.log(`web hello world port: ${port}`);
});












/*
class main{
    private int x = 5 with get => {return *.length;}

    static void main(string arg){
        string[] args = std.parse(arg, ' ');
        console.dump(args);
        return;
    }

}


*/