import express from 'express';
import pg from 'pg';
import path from "path";
import { fileURLToPath } from "url";
import { createBrotliCompress } from 'zlib';
import v from "validator";
import nodemailer from "nodemailer"
import crypto from "crypto";
import generate from './index.js';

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
const transporterGMAIL = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 465,
  secure: true,
  auth: {
    user: 'question.rrivia.app@gmail.com', // Replace with your email
    pass: 'pqmesbegqguonvgz', // Replace with your email password or app password
  },
});

const pool = new pg.Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'PersonalWebsiteDB',
  password: 'bp2hka2q',
  port: 5432,
});

app.use(express.urlencoded({extended: true}));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/questions/:type', async (req, res) => {
    const qType = req.params.type;
    console.log(qType)
    const questions = (await pool.query('select q.id, q.question from question as q where q.type = $1 order by id asc', [qType])).rows
    res.json(questions);
})

app.post('/', (req, res) => {
    const email = req.body.email;
    console.log(email)
    const mailOptions = {
    from: 'question.rrivia.app@gmail.com', // Replace with your email
    to: email,
    subject: 'Test Email',
    text: code,
  };

  if (!v.isEmail(email)){
    res.render('singup.ejs', {e: "invalid email"});
    return;
  }

  transporterGMAIL.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.error('Error sending email:', error);
      res.status(500).send('Failed to send email');
    } else {
      console.log('Email sent:', info.response);
      res.send('Email sent successfully');
    }
    });
})

app.get('/', (req, res) => {
    res.render('singup.ejs'); 
    
})

app.post('/checkAnwser', async (req, res) => {
    console.log(req.body)
    const qType = req.body.type || "arithmetic"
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
})

app.get('/checkArray', async (req, res) => {
    const array = req.body.array;
})

app.get('/admin', (req, res) => {
    res.render('something.ejs');
})

app.get('/get', (req, res) => {

  });


app.listen(port,  () => {
    console.log(`web hello world port: ${port}`);
});


