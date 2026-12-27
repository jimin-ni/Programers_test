function solution(n, computers) {
    
    // 연결된 컴퓨터 덩어리(연결요소)가 총 몇개인지 세기 
    let networkCount = 0; // 네트워크 개수
    let visited = new Array(n).fill(false);
    
    // dfs 메소드
    function dfs(current){
        visited[current] = true;
        
        for(let next = 0; next < n; next++){
            if((computers[current][next] === 1) && ( visited[next] === false )){
                dfs(next);
            }
        }
    }
    
    for(let i = 0; i < n; i++){
        if(!visited[i]){ // !false -> 부정 + 부정 -> true if문 하위로 , !true -> 부정 + 긍정 -> false 조건 통가
            dfs(i);
            networkCount++
        }
    }
    return networkCount;
}