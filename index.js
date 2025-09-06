import express from 'express';
import pg from 'pg';

async function main(){
    //routes: /question/quiz/results(result mode), /question/practice (practice mode), /question/quiz (quiz mode), /register (restering account), /welcome(first page), /login (loggin in)


}

async function getQ(){
    var gotQuestionJson = (
        await pool.query('select getquestiontype($1, $2)', [question.currentIndex, question.module])
    ).rows
    let q = JSON.parse(
        (
           gotQuestionJson[0].getquestiontype.replace(/\(/g, '[').replace(/\)/g, ']')
        )
    );
    return q
}

//---------------------------------------//
const app = express();
const port = 3000;

const pool = new pg.Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'PersonalWebsiteDB',
  password: 'bp2hka2q',
  port: 5432,
});



let question = {
    mode: 'practice',
    module: 'time',
    currentIndex: 1,
    matchAnwser: ''
}

question.matchAnwser = await getQ();
question.matchAnwser = question.matchAnwser[2]

app.use(express.urlencoded({extended: true}));

app.get('/questions', (req, res) => {
    res.render('something.ejs', {});
})

app.post('/questions', async (req, res) => {
    console.log(getQ())
    let q = 
    console.log(JSON.parse(q));
    switch (req.body.type){
        case 'questions':
            console.log('doing some question work');

        break

        case 'module':
            console.log(req.module);
            question.module = req.module;
            
            
        break

        case 'GO!':

            console.log('doing some nav work navigating to ' + req.body.inter);
            question.currentIndex = req.body.inter;
            
        break
    }
    
    res.render('something.ejs', {});
})



app.listen(port,  () => {
    console.log(`web hello world port: ${port}`);
})

