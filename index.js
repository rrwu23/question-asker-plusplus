
export default class generate { 

    static randint(min, max){
        /**
         * min (included) the minimum of the random int
         * max (include) the maximum of the random int
         */

        return min + Math.floor(Math.random()*(max-min+1));
    }
    
    static letters = Array.from({length: 26}, (_, i) => {
        return String.fromCharCode("a".charCodeAt(0) + i)
    });

    static numbers = Array.from({length: 10}, (_, i) => {
        return i.toString()
    });

    static full = [...generate.letters, ...generate.numbers];

    constructor (min=8, max=10){
        
    }
}
