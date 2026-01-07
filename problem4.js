// Problem 4: Find the Maximum Number

function maxnumber(num){
    let maxNum = num[0]
    for( i = 1; i<num.length; i++){
        if( num[i] > maxNum){
            maxNum = num[i];
        }
    }
    return console.log(maxNum);
}


maxnumber([5, 1, 9, 3])



