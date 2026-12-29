function solution(priorities, location) {
    var answer = 0;
    let arr = priorities.map((priority, idx) => [priority, idx]);
    let arrProcess = []
   
    // 숫자가 크다 = 우선순위기 높다 = 먼저 실행
    for(let i = 0; i < priorities.length; i++){
        let maxNum = Math.max(...arr.map(item => item[0]));
        let maxValue = arr.findIndex(item => item[0] === maxNum);
        // 회전해도 안 바뀌는 '초기 인덱스'를 넣음
        arrProcess.push(arr[maxValue][1]);
        
        // maxValue 바로 뒤부터 끝까지 자르기
        const afterMax = arr.slice(maxValue + 1)
        
        // 맨 앞부터 실행된 항목 직전까지 자르기
         const beforeMax = arr.slice(0, maxValue)
         
        // arr 배열은 이제, 뒷쪽을 먼저 두고, 앞쪽을 뒤에 붙여서 큐  회전
        arr = [...afterMax, ...beforeMax]
        
    }
    console.log(arrProcess)
    
    // location은 초기 priorites INDEX 의미
    for(let i = 0; i <arrProcess.length; i++){
        if(arrProcess[i]===location){
            answer = i+1
            break;
        }
    }
    return answer
}