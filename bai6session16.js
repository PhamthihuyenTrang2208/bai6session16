const arr1 = [1,2,3,4,5,6];
const arr2 = [10,20,30,40,50];
const arr3 = [1,3,5,7,9];
sum(arr1);
sum(arr2);
sum(arr3);
function sum(array){
    console.log(array);
    let b = array.reduce((acc,cur)=> acc+ cur,0);
    console.log(`tổng các phần tử trong hàm là ${b}`); 
    }