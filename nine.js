function three(){
    let sum=0;
        console.log("total arguments are:",arguments.length);

        for(let i=0;i<arguments.length;i++){
            console.log(arguments[i]);
            sum+=arguments[i];
        }
        console.log("the total arguments:",sum);
        console.log("----------");
}
three(11,22,33,44,55);

function seven(){
    let sum=0;
    console.log("total arguments are:",arguments.lenght);

    for(let i=0;i<arguments.length;i++){
        console.log(arguments[i]);
        sum+=arguments[i];
    }
    console.log("the total arguments:",sum);
    console.log("--------");
}
seven(10,20,30,40,50,);

function SVGMatrix(){
    let result="";
    console.log("total arguments are:",arguments.length);
    
    for(let i=0;i<arguments.length;i++){
        console.log(arguments[i]);
        result+=arguments[i];
    }
    console.log("concatenated string:",result);
    console.log("__________");
}
SVGMatrix("hello","","india")



function five(){
    let result="";
    console.log("total arguments are:",arguments.length);

    for(let i=0;i<arguments.length;i++){
        console.log(arguments[i]);
        result+=arguments[i];
    }
    console.log("concatenated string:",result);
    console.log("_________");
}

five("hi","","kavya")

   console.log("total arguments are:",arguments.length);
function ten(){
 
    let result="";
    for(let i=0;i<arguments.length;i++){
        console.log(arguments[i]);
        result+=arguments[i];
    }
        console.log("concatenated string:",resuslt);
console.log("_________");
} 
ten("hello","","sai")                                                                                                                                                                                                                     