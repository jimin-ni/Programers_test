function solution(my_string) {
    var answer = '';
    
    for(const ch of my_string){
        if(/^[A-Z]$/.test(ch)){
            answer += ch.toLowerCase()
        }else{
            answer += ch.toUpperCase()
        }
    }
    return answer;
}