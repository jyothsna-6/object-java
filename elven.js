function one(){
    let sum=0;
    console.log("the total arguments:",arguments.length);

    for(let i=0;i<arguments.length;i++){
        console.log(arguments[i]);
        sum+=arguments[i];
    }
    console.log("the total arguments:",sum);
    console.log("_____");
}
one(10,20,30,40,50,60,70,80,90,100,110);

function five(){
    let sum=0;
    console.log("the total arguments:",arguments.length);

    for(let i=9;i<arguments.length;i++){
        console.log(arguments[i]);
        sum+=arguments[i];
    }
    console.log("the total arguments:",sum);
    console.log("_______");
}
five(1,2,3,4,5,6,7,8,9);