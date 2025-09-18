const { LogIn } = require("lucide-react");

const arr1 =[56,5,10,2,8,9];
const arr2 = [56,5,10,2,9];

function findMissingElement(arr1,arr2){
    const n = arr1.length;
    const m = arr2.length;
    
    console.log(arr1);
    let sum1=0,sum2=0;
    arr1.forEach(element => {
        sum1 = element + sum1;
    });
    
   arr2.forEach(element => {
        sum2 = element + sum2;
    })
    const missingNumber = sum1-sum2;
   console.log(missingNumber);

}

findMissingElement(arr1,arr2);

