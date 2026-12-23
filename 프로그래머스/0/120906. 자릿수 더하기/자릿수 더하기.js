function solution(n) {
    var answer = 0;
    let numToString = n.toString()
    let arr = [];
    arr = (numToString.split(''))
    for(let i = 0; i< arr.length; i++){
        answer += Number(arr[i])
    }
    return answer;
}