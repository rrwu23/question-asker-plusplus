import express from 'express';
import pg from 'pg';
import path from "path";
import { fileURLToPath } from "url";

async function main(){
    //routes: /question/quiz/results(result mode), /question/practice (practice mode), /question/quiz (quiz mode), /register (restering account), /welcome(first page), /login (loggin in)


}
class StringArrayTools{
    static generalizeString(arg){
        return arg.split(' ').join('').toLowerCase();
    }
}

async function getQuestion(id){
    return (await pool.query('select q.id, q.question from question as q where q.id = $1 order by id asc', [id])).rows;
}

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

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'something.html'));
})

app.post('/checkanwser', async (req, res) => {
    const response = req.body.anwser || 'null!';
    const anwser = (await pool.query('select q.anwser from question as q where q.id = $1', [req.body.id || 0])).rows[0].anwser;
    console.log(anwser);
    let correct = false
    if (StringArrayTools.generalizeString(anwser) == StringArrayTools.generalizeString(response)){
        correct = true
    }
    console.log(correct);

    res.json({ iscorrect: correct});
})

app.get('/admin', (req, res) => {
    res.render('something.ejs');
})

app.listen(port,  () => {
    console.log(`web hello world port: ${port}`);
});


