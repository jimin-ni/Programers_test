function solution(s){
    var answer = 0;
    
    // 짝이 아닌 글자만 넣는 통
    const stack = [];
    
    for(let i = 0; i < s.length; i++){
        const current = s[i];
        const top = stack[stack.length - 1];
        
        if(current === top){
            // 짝이 맞다
            stack.pop(); // stack의 맨 뒤 글자 제거 = stack의 맨 위
        }else{
            stack.push(current); // 짝이 아닌 글자에 넣기
        }
        
    }
    
    if(stack.length===0){
        answer = 1
    }else{
        answer = 0
    }
    
    return answer;
}