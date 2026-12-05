function solution(order) {
    var answer = 0;
    let orderArr = String(order)
    let num = orderArr.split('')
    for(let i = 0; i<num.length; i++){
        if(num[i]==='3'){
            answer++
        }else if(num[i]==='6'){
            answer++
        }else if(num[i]==='9'){
            answer++
        }
    }
    return answer;
}