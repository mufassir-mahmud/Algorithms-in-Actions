const userCount = 50000;
let usersA = [];
let usersB = [];

const createUser = id => ({id : `user_${id}`, name: `User ${id}`});
for(let i = 0; i < userCount; i++){
    usersA.push(createUser(i));
    usersB.push(createUser(i+25000));
}

// Common Friends Slow
// const commonnFriendsSlow = (usersA,usersB) =>{
//     const startTime = performance.now();
//     const commonFriends = []
//     usersA.forEach((usersA)=>{
//         usersB.forEach((usersB)=>{
//             if(usersA.id === usersB.id){
//                 commonFriends.push(usersB)
//             }
//         })
            
//     })
//     const endTime = performance.now();
//     return {count: commonFriends.length, timeTookToFinished: endTime - startTime}
// }

// console.log(commonnFriendsSlow(usersA,usersB));
const commonnFriendsFast = (usersA,usersB) =>{
    const startTime = performance.now();
    const commonFriends = [];
    const idListA = new Set(usersA.map((user)=> user.id));
   
   usersB.forEach((userB)=>{
    if(idListA.has(userB.id)){
        commonFriends.push(userB)
    }
   })
    const endTime = performance.now();
    return {count: commonFriends.length, timeTookToFinished: endTime - startTime}
}

console.log(commonnFriendsFast(usersA,usersB));