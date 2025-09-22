//section: import

import express from 'express';
import pg from 'pg';
import path from "path";
import { fileURLToPath } from "url";
import jwt from 'jsonwebtoken';
import env from 'dotenv';
import cookieParser from 'cookie-parser';
import bcrypt from 'bcrypt';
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

async function getAllpanswers(type, username){
    return (await pool.query("select * from panwsers where questiontype = $1", [type])).rows;
}

app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/questions/:type', async (req, res) => {
    const qType = req.params.type;
    console.log(qType)
    const questions = (await pool.query('select q.id, q.question from question as q where q.type = $1 order by id asc', [qType])).rows
    const rq = await getAllpanswers(qType);
    res.json({q: questions, anwsers: rq});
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
        res.cookie('token', aTOKEN, {
            httpOnly: true,
            secure: false,
            sameSite: 'lax',
            maxAge: 5* 60 * 60 * 1000
        });
        res.redirect('/');
        return;
    } else{
        console.log('login failed');
        res.render('login.ejs');
        return;
    } 
});

app.get('/login', (req, res) => {
    res.render('login.ejs');
});

app.post('/checkAnwser', async (req, res) => {
    /*
     * add the anwser correctness username questionid question type
     * --option1-- (inefficient)
     * requery db for anwsers
     * send anwser
     * --option2-- (irregular and weird)
     * send back only iscorrect
     * question anwsers temporalily managed in frontend storage
    */
    const user = getuser(req); 
    console.log(req.body, user);
    const qType = req.body.type || "arithmetic";
    const response = req.body.anwser || ' ';
    console.log(response);
    const anwser = (await pool.query('select * from getquestiontype($1, $2)', [(req.body.id || 0) + 1, qType])).rows[0].anwser;
    console.log(anwser);
    let correct = false
    if (StringArrayTools.generalizeString(anwser) == StringArrayTools.generalizeString(response)){
        correct = true
    } 
    
    console.log(correct);
    /**
     * insert into panwsers
     * user.uname | req.body.id | qtype | response
     * 
     * or update set
     * response = response
     * where username = user.uname
     * questiontpye= qtype
     * id = req.body.id
     */
    if ((await pool.query('select * from panwsers where username = $1', [user.uname])).rows.length != 0){
        console.log('oidfjgiouseruogiduhiuerpoiudowo')
        console.log('update set triggered with:' + (await pool.query('select * from panwsers where username = $1', [user.uname])).rows.length != 0)
        await pool.query('update panwsers set anwser=$4 where username = $1 and questionid = $2 and questiontype = $3', [user.uname, req.body.id, qType, response]);
    } else{
        console.log('inser into triggered');
        await pool.query('insert into panwsers values ($1, $2, $3, $4, $5)', [user.uname, req.body.id, qType, response, correct]);
    }
    const queriedResult = await getAllpanswers(qType);
    console.log(queriedResult);
    res.json({ iscorrect: correct, allQuestionsResult: queriedResult}); 
});

app.get('/checkArray', async (req, res) => {
    const array = req.body.array;
});

app.get('/admin', (req, res) => {
    res.render('something.ejs');
});

app.get('/', (req, res) => {
    const user = getuser(req);
    if (!user) return res.redirect('/login');
    res.render('index.ejs', {username: user.uname})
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