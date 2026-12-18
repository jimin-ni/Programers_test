function solution(n) {
    var answer = [];

    for(let i = 1; i*i <=n; i++){
        if(n%i===0){
            // 약수다
            answer.push(i, (Math.floor(n/i)))
        }
    }
    
    answer = answer.sort((a,b)=>a-b)
    
    return [...new Set(answer)];
}