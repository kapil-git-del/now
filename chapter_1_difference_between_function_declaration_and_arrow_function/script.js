console.log("Difference between function declaration and arrow function") ;


let obj1 = {
    name1:"Kapil Chauhan",
    getName: function(){
        return this.name1 ;
    }
}
console.log("function declaration: ",obj1.getName()) ;


let obj2 = {
    name2:"Gulshan Chauhan",
    getName:()=>{
        return this.name2 ;
    }
}
console.log("Arrow function: ",obj2.getName()) ;