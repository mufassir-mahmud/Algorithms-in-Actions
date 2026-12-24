const isPalindrome = (str) =>{
    const normalize = str.toLowerCase().replace(/[^a-z0-9]/g,"")
    const reversed = normalize.split("").reverse().join("")
    if(reversed === normalize){
        return true
    }
    return false
}
console.log(isPalindrome("level"));

const isPalindromeTwoPointer = (str) =>{
    const normalize = str.toLowerCase().replace(/[^a-z0-9]/g,"");
    let left = 0;
    let right = normalize.length - 1;
    while(left < right){
        if(normalize[left] !== normalize[right]){
            return false
        }
        left++
        right--
    }
    return true
}
console.log(isPalindromeTwoPointer("level"));