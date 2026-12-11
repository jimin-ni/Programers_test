function solution(k, dungeons) {
    // 탐험한 최대 던전 수를 저장할 변수 maxCount를 0으로 초기화한다.
    let maxCount = 0;
    // 각 던전의 방문 여부를 기록할 visited 배열(길이 = dungeons.length, 초기값 false)을 만든다.
    let visited = new Array(dungeons.length).fill(false)

    // 재귀 함수 dfs(현재피로도, 탐험한던전수)를 정의한다:
        // a - 현재 피로도
        // b - 탐험한던전수 
    function dfs(a,b){
        // 현재까지 탐험한 던전 수로 maxCount를 갱신한다:
        maxCount = Math.max(maxCount, b);
        
        // 모든 인덱스 확인
        for(let c = 0; c < dungeons.length; c++){
            if((visited[c] === false) && (a >= dungeons[c][0])){
                visited[c] = true;
                dfs((a - dungeons[c][1]), (b + 1));
                visited[c] = false; // 백트래킹
            }
        }
    }
    
    dfs(k, 0)
    
    return maxCount
}