let timer;
"use strict"
//$ is defined

class GENQ {

    static trans(s){
        s = s.toString();
        return s.split(" ").join("").toLowerCase();
    }

    static opers = ['*', '/', '++++++', '-'];
    static questionDB = null; 
    static Qformats = null;

    static async load(){ 
        if (!GENQ.questionDB){
            const files = ['questionBetter.json', 'Msettings.json'];
            const storageArea = ['questionDB', 'Qformats'];
            for (var i in files){
                try{
                    var res = await fetch('./public/' + files[i]);
                    if (!res.ok){
                        throw new Error('ahhhhhh'+ res.status)
                    }
                    GENQ[storageArea[i]] = await res.json();
                    console.log('success');
                } catch{
                    console.log('failed to load ' + i);

                    GENQ[files[i]] = {}
                }
            }
        }   
    }
    //--------------------methods/ functions in sleep:----------------------/\/
    static slice(idx, str)
    {

    }

    

    static gen_q1(){
        var a = 1+Math.floor(Math.random()*1000);
        var b = 1+Math.floor(Math.random()*1000);
        var c = 1+Math.floor(Math.random()*1000);
        var d = 1+Math.floor(Math.random()*1000);
        var o = _.sampleSize(GENQ.opers, 3);
        return `${a} ${o[0]} ${b} ${o[1]} ${c} ${o[2]} ${d}`;
        
    }

    static gen_q2(){

    }

    static filter(){
        
    }
    //----------------------------------------------------------------------//

    static ReplaceRepeatedItemsFromSubArr(arr, idx, replaceIdx) {
        let map = new Map();

        // First pass: remember the last occurrence of each value at idx
        for (let sub of arr) {
            map.set(sub[idx], sub[replaceIdx]);
            console.log(map)
        }
    
        // Second pass: replace repeated items with the last seen one
        for (let sub of arr) {
            if (map.has(sub[idx])) {
                sub[replaceIdx] = map.get(sub[idx]);

            }
        }

        return arr;
    }

    static RemoveRepeateditemsFromSubArr(arr, idx){
        const seen = new Set();
        return arr.filter((item)=>{
            //repeated element in sub array
            if (seen.has(item[idx])){
                return false
            } else{ // new element in sub array
                seen.add(item[idx])
                return true
            }
        })
    }
    static filterSubArray(arr, idx, val){
        var res = [];
        for (const i of arr){
            console.log('[debug]'+i)
            if (i[idx] == val){
                res.push(i)
            }
        
        }
        return res;
    }

    static find(arr, column, target, fallback){
        /**
         * given:
         *    arr
         *    column
         *    target
         * 
         * does:
         *    finds the row from a table where the value at column <column> is <target> and returns it
         * basically:
         *    select * from <arr> where <column> = <target>; 
         * comments:
         *    lol!!!!😁😂🤣😂😂🤣🤣
         */
        for (let i = 0; i < arr.length; i++){
            if (arr[i][column] == target){
                return arr[i];
            }
        }
        let r = {};
        r[fallback] = null
        return r;
    }

    static inInterval(n, arr){
        n = parseInt(n);
        if (n <= arr[1] && n >= arr[0]){
            return Math.round(n);
        }

        else{
            if (n > arr[1]){
                return arr[1]
            } else{
                return arr[0];
            }
        }
    }
}

class question_asker { 
    #q; //all questions
    #selq
    #admin
    static async getQuestion(type){
        return (await (await fetch(`/questions/${type}`)).json());
    }

    constructor (){
        /**
         * why the hell am I defining so much properties and attributes (bad code)
         * please tell me that constructors can be async (common js struggles)
         * Oh hi
         * 
         * lol
         * 
         * 
         * 
         * 
         * 
         * do not read down
         * 
         * int main(void *args){
         *      //lol
         *      return 0
         * }
         */
        this.module = "arithmetic"
        this.mode = 'practice';
        this.quizTime = null; //in seconds
        this.loadedResults=[];
        this.format;
        this.quiz_r = new Map();
        this.i = 0;
        this.#q = GENQ.questionDB;
        this.#selq = this.#q;
        this.correctness = '"cannot calculate" ';
        this.attempt = new Map();
        this.quizResult = [];
        this.#admin = 'g9Rqahp5Knr6aQmdgEb1shl9vBltCjNGrh4VBI+e8JFxUm6szKkIe3WPeEL7hAyw';
    }

    async changeModule(m){
        console.log("changing to module:" + ' ' + m);
        this.initForPractice();
        this.#selq = (await question_asker.getQuestion(m)).q;
        console.log(this.#selq)
        this.loadedResults = (await question_asker.getQuestion(m)).rq || [];
        up(0, this);

    }
    //the class constructor

    saveData(){
        //do nothing
    }

    cal(){
        if(this.loadedResults.length != 0){
            this.correctness = Math.round(GENQ.filterSubArray(this.loadedResults, 1, 1).length/this.loadedResults.length*100);
        }
        
    }

    setA(){
        if (this.attempt.has(this.i)){
            this.attempt.set(this.i, this.attempt.get(this.i) + 1)
        } else{
            this.attempt.set(this.i, 1)
        }
        console.log(this.attempt);
    }

    pre(){
        //set attempt first
        this.setA();
    }

    async checkQ(anwser, idx, t){
        console.log(idx);
        const resultjson = await (await fetch('/checkAnwser', {
            method: "POST",
            headers: {'Content-Type': "application/json"},
            body: JSON.stringify({
                type: t,
                id: idx,
                anwser: anwser
            })
            
        })).json()


        this.loadedResults = resultjson.allQuestionsResult;
        console.log(this.loadedResults);

        return resultjson
        
    }// anwser correct

    async checkanwser(a){
        if (this.mode == 'practice'){
        if ((await this.checkQ(a, this.i, this.module)).iscorrect){
                var audio = new Audio('./assets/good.mp3');
                audio.play();
                
            } else{         
                var audio = new Audio('./assets/bad.mp3');
                audio.play();
            }

        this.pre(); //prepare for up()

         //moves upward by one
        }
        else if (this.mode == 'quiz'){
            this.quiz_r.set(this.i, a)
        }
        up(this.i+1, this);
    }

    update_static_ui(){
        
        //inits question 
        
        $('.questiona').html('');
        $('#ok').html(`question : ${this.i + 1}/${this.#selq.length}`);
        console.log(this.i)
        //updates the radar bar UI
        console.log('current question: ' + this.#selq[this.i],"i: " + this.i);
        $('.questiona').html(this.#selq[this.i].question)
        //debugs:
        console.log(this.#selq);
        // console.log(this.q.length)
        // console.log(GENQ.find(this.loadedResults, this.i, 0));
        
        $('#null').attr('placeholder', this.format)
        this.cal();
        
        $('.qd').html('questions done: ' + this.loadedResults.length);
        //debug
        //console.log('loading attempt: '+this.attempt.get(this.i));

        $('.trys').html('attempt: ' + (this.attempt.get(this.i)||0));
        $('.interval').val('');

        if (this.mode == 'quiz' || this.mode == 'after-quiz'){
            
            $('.g').css('display', 'block');
            $('.restart').css('visibility', 'hidden');
            $('.nav').css('display', 'none');
            $('.wc').css('display', 'none')
            $('.qd').css('display', 'none');
            $('.trys').css('display', 'none');
            $('.correctness').css('display', 'none');
            
        } else if (this.mode == 'practice'){
            $('.correctness').css('visibility', 'visible');
            $('.correctness').css('display', 'block');
            $('.correctness').html('correctness: ' + this.correctness + '%');
            $('.g').css('display', 'none');
            $('.restart').css('visibility', 'visible');
            $('.nav').css('display', 'block');
            $('.wc').css('display', 'block');
            $('.qd').css('display', 'block');
            $('.trys').css('display', 'block');

        } 

        if (this.mode == 'after-quiz'){
            $('.g').css('visibility', 'hidden');
            $('.correctness').css('visibility', 'visible');
            $('.correctness').css('display', 'block');

        }

    }

    
    
    get selq(){
        return this.#selq.length
    }
    

    update_dynamic_ui(){
        console.log('outer' + this.mode , this.mode == 'practice')
        //processes anwser and dynamic UI
        //not placed in check anwser because the purpose of status is to see what you got first try and tell if you are correct or not//
        if (this.mode == 'practice'){
        const anwser = GENQ.find(this.loadedResults, 'questionid', this.i, 'anwser')
        $('#null').val(anwser.anwser);
        if (anwser.anwser != null){ //make sure that anwser is not empty

            if (anwser.isCorrect){ // anwser correct
                $('.submit').html('submit');
                $('#null').attr("readonly", true)
                $('.wc').addClass('green')
            } else{ //anwser incorrect
                $('.submit').html('retry');
                $('.wc').addClass('red');
                $('#null').attr("readonly", false)
            }

        } else{
            $('.submit').html('submit');
            $('#null').attr("readonly", false)
            $('.wc').addClass('neutral')
        }

        } else if (this.mode == 'quiz' || this.mode == 'after-quiz'){
            $('#null').val(this.quiz_r.get(this.i));
            console.log(this.mode)
        }
    }

    update(){
        //init for the status circle
        $('.wc').removeClass('red');
        $('.wc').removeClass('green');
        $('.wc').removeClass('neutral');
        console.log('called')
        //updates the ui after q is updated
        this.update_static_ui();
        this.update_dynamic_ui();

    }

    
    initForQuiz(){
        var seconds = this.quizTime;
        console.log(seconds)
        updateTime(this.quizTime, this);
        
        if (timer) clearTimer();

        timer = setInterval(()=>{
            seconds --
            console.log(seconds)
            updateTime(seconds, this)
            if (seconds == 0){
                clearTimer()
                console.log('time up')
                console.log(this)
                checkAllAnswer(this);
            } 

        }, 1000)
        

        //make sure to init UIs


    }

    initForPractice(){
        

        clearTimer();



    }


}


function clearTimer(){
    clearInterval(timer);
}
//--------------------------------------//
function up(n, q){
    n = Number.parseInt(n)
    // if n is a float: 8.9, 1.4 or NaN up will return nothing and stop
    if (Number.isNaN(n) || !Number.isInteger(n)){
        console.log('o  man')
        return;
    }

    //make sure that cannot exceed limit
    
    n = GENQ.inInterval(n, [0, q.selq - 1]);
    console.log('up to ' + q.selq)

    q.i = n;

    //hides back and next button if on mininum index or maximum index
    if (n===0){
        $('.back').css('visibility', 'hidden')
    } else{
        $('.back').css('visibility', 'visible')
    }
    //debug
    console.log([n, q.selq-1])
    if (n === (0 + q.selq-1)){
        $('.next').css('visibility', 'hidden')
    } else{
        $('.next').css('visibility', 'visible')
    }

    
/*    update<-______
        |           |
        \/          \
        render _____|

*/
    //updates
    q.update();


}

function go_back(q){
    up(q.i-1, q)
}

function go_next(q){
    up(q.i+1, q)
}

function renderChart(threeDArray, q){
    $('.sheet').css('visibility', 'visible');
    $('.sheet').css('display', 'grid');
    for (var i of threeDArray){
        for (var j of i){
            $('.sheet').append(`<div class="cell">${j}</div>`)
        }
    }
    $('.correctness')
        .html(`final score: ${GENQ.filterSubArray(threeDArray, 2, '✔').length*10} out of 100`);
    $('.submit').css('visibility', 'hidden')
    $('.g').css('visibility', 'hidden')
    $('.timedisplay').css('visibility', 'hidden');
    changeMode('after-quiz', q)
    
}

function updateTime(seconds, q){

    let mins = String(Math.floor(seconds / 60)).padStart(2, '0');
    let secs = String(seconds % 60).padStart(2, '0');
    $('.timedisplay').html(`remaining time: ${mins}:${secs}`) 

}

/*

 * get the questions without anwser column
 * call the backend to check the anwser and add to table (practice)
 * call the backend to check all anwsers and send back how each

*/

/**
 * --id----|----question----|!--#anwser----!|
 *   1     |     hi         |     2         |
 */

/**
 * 
 * <submit> <--
 * |
 * |
 * anwser, id - > backend stdlized anwser -> check: select * from question as q where q.id = {id} and q.anwser = {anwser} -> checked table
 * 
 * if checktable is not blank then true
 * else false
 */

async function main() {
    let q = new question_asker();
    await q.changeModule('arithmetic');
    console.log('ooooooo: ' + JSON.stringify(q.loadedResults))
    up(0, q);

    $('.go').click(function (){
        console.log($('.interval').val())
        up($('.interval').val() - 1, q)
    })

    $('.module > *').each((idx, i) => {
        $(i).click(function (){
            console.log('hiajddlskfjs' + this.value);
            q.changeModule(this.value);
        })
    })

    $('.back').click(() => {
        q.i--;

        up(q.i, q)
    })

    $('.next').click(() => {
        q.i++;

        up(q.i, q)
    })

    $('.submit').click(async () => {
        console.log("clicked!");
        let anwser = $('.anwserer').val();
        let result = await q.checkanwser(anwser);
        console.log(result)
    })
}

main()



