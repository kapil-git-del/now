
function outer(){
    let count = 0;

    return function inner(){
        count++ ;
        console.log(count) ;
    }
}

let fn = outer() ;
fn() ;
fn() ;
fn() ;
fn = outer() ;
fn() ;
