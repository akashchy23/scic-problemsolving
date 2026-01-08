// Problem 7: Find Even Numbers in an Array

function evenNumber(array){
   const evenArray = [];
   for(i=0;i<= array.length -1 ; i++){
    if(array[i] % 2 == 0){
        evenArray.push(array[i])
    }
   }
   console.log(evenArray)
}

evenNumber([1, 2, 3, 4, 5, 6])