const twoSum = (arr,target) =>{
    const numMap = new Map()
    for(let i = 0; i < arr.length; i++){
        const currentNum = arr[i];
        const complement = target - currentNum;
        if(numMap.has(complement)){
          return [numMap.get(complement),i] 
        }
        numMap.set(currentNum,i)
    }
    return undefined
}
console.log(twoSum([2,11,7,15],13));