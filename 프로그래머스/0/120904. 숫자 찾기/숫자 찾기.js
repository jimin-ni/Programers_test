function solution(num, k) {
    var answer = -1;
    let arr = []
    let stringA = num.toString()
    arr.push(stringA)
    let a = stringA.split("")
    console.log(a)
    
    let stringB = k.toString()
    
    for(let i =0; i < a.length; i++){
        if(a[i] === stringB){
            answer = i + 1
            break;
        } 
    }
    
    return answer;
}