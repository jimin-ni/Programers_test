function solution(s1, s2) {
    var answer = 0;
    for(let i = 0; i < s1.length; i++){
        let aS1 = s1[i];
        for(let j = 0; j < s2.length; j++){
            let aS2 = s2[j];
            if(aS1 === aS2){
                answer++
            }
        }
    }
    return answer;
}