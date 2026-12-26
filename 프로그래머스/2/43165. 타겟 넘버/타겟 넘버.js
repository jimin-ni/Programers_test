function solution(numbers, target) {
    var answer = 0;
    
    //메소드 
    function dfs(idx,currentSum){
        // 모든 숫자를 다 썼다
        if(idx === numbers.length){
            if (currentSum === target){
                answer++
            }
            return;
        }
        dfs(idx +1, currentSum+numbers[idx])
        
        dfs(idx +1, currentSum-numbers[idx])
    }
    
    dfs(0,0)
    return answer
}