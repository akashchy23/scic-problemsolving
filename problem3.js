// Problem 3: Check for Palindrome

function palindrome(word) {
    let reversedWord = "";
    let i = word.length - 1
    for (i; i >= 0;i--){
       reversedWord = reversedWord + word[i]
    }
    
    if(word == reversedWord){
        return console.log("true")
    }
    else{
        return console.log('false')
    }
}

palindrome("hello")