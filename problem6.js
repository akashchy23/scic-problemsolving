// Problem 6: Sum of All Numbers in an Array

function sum(array){
  let total = 0;
  for(i=0 ; i<array.length ; i++){
    total = total + array[i]
  }
  return console.log(total)
}
sum([1, 2, 3, 4])