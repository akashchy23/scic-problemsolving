// Problem 2: Count Vowels in a String

function countVowels(word){
    
 let count = 0; 
  for( i= 0; i<word.length ; i++){
    if(word[i]== 'a' ||  word[i]== 'e' || word[i]== 'i' || word[i]== 'o' || word[i]== 'u' ){
        count = count + 1;
    }
  }
  return console.log(count)
}
countVowels('programming')
