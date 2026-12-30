function solution(A,B){
    var answer = 0;

    // 배열을 오름차순, 내림차순으로 각각 정렬하기
    let sortA = A.sort((a,b) => a-b)
    let sortB = B.sort((a,b) => b-a)

    for(let i = 0; i < sortA.length; i++){
        let num = sortA[i] * sortB[i]
        answer += num
    }
    
    return answer    
}