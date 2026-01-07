// Problem 1: Reverse a String
function reversed (word){
     let finalReverse = "";
     let i = word.length - 1
     for(i;i>=0;i--){
        finalReverse = finalReverse + word[i] ;
     }
     return console.log(finalReverse)
}
reversed('hello')