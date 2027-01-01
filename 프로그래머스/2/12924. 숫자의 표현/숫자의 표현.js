function solution(n) {
    var answer = 0;
    for(let i = 1; i<= n; i++){
        
        // 시그마
        let sumM = ((i - 1) * i) / 2;
        if(sumM >= n){break;}
        
        for(let p = 1; (sumM + i*p)<= n; p++){        
            let k = sumM + i*p
            if(n === k ){
                answer++;
                break;
            }
        }
    }    
    return answer;
}