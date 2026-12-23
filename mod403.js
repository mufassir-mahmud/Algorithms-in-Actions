class Stack{
    constructor(){
        this.items = []
    }
    isEmpty(){
        return this.items.length === 0;
    }

    push(value){
        return this.items.push(value)
    }
    pop(){
        if(this.isEmpty()){
            return undefined
        }

        return this.items.pop()
    }
    peak(){
        if(this.isEmpty()){
            return undefined
        }
        return this.items[this.items.length -1]
    }
    print(){
        console.log(this.items.slice().reverse().join("=>"))
    }
}

const bracketChecker = (str) =>{
    const stack = new Stack();
    const bracketMap =  {
        ")" : "(",
        "}" : "{" ,
        "]" : "[",
        
    }
    for(let i = 0; i < str.length; i++){
        const char = str[i];
        if(char === "(" || char === "[" || char === "{"){
            stack.push(char);
        }
        else if(char === ")" || char === "]" || char === "}"){
            if(stack.isEmpty() || stack.pop() !== bracketMap[char]){
                return false
            }
        }
    }
    return stack.isEmpty()
}

console.log(bracketChecker("([{ }])"));