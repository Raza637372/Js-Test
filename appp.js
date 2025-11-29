var arr=[1,2,3,4,5,6,7,8,9,10]
var count=0
for(i=0; i < arr.length; i++){
    if(arr[i] % 2 ===0){
        count++;
    }
}
document.writeln("Total Even Number" + count);


var constanttemp =[98.4,101.1,99.0,102.5, 100.1]
var HighFever=0;
var temp;
var NormalFever=0;

for(var i=0; i<constanttemp.length; i++){
if(constanttemp[i]>100.4){
    document.writeln(constanttemp[i]+ "highfever <br>")
    HighFever++;
} else {
    document.writeln(constanttemp[i]+ "NormalFever <br>")
    NormalFever++;
}
}
    document.writeln("Total Fever Case" +HighFever + "<br>")
    document.writeln("Total Normal Case" + NormalFever +"<br>")

var arr=[2,3,4,2,4,3,7,9,7]
for(var i=0; i< arr.length; i++){
    for(var j=i+1; j<arr.length; j++)
    if(arr[i] == arr[j]){
        arr.splice(j,1)
        j--
    }
}
document.writeln(arr);


