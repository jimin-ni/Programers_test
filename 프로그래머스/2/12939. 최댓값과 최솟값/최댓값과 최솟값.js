function solution(s) {
    var answer = '';
    let arr = s.split(' ')
    for(let i = 0; i < arr.length; i++){
        arr[i] = Number(arr[i])
    }
    let maxNum = Math.max(...arr)
    let minNum = Math.min(...arr)
    answer = minNum.toString() + " " + maxNum.toString()
    return answer;
}