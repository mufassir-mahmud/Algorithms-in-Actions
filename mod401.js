const dataCatche = new Map()
const expensiveTask = (id) =>{
    console.log('Run the expensiveTask for this id', id);
    return {
        id: id,
        data: `Some data from id: ${id}`,
        timeStamp: new Date().getTime()
    }
}

const getData=(id)=>{
    if(dataCatche.has(id)){
        console.log('Catche Hit for this id', id);
        return dataCatche.get(id)
    }
     console.log('Catche Miss for this id', id);
     const data = expensiveTask(id)
     dataCatche.set(id,data)
     return data
}
console.log(dataCatche);
console.log(getData(123));
console.log(getData(123));
console.log(dataCatche);