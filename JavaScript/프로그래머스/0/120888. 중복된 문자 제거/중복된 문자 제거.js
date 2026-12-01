function solution(my_string) {
    let arr = my_string.split('')
    let answer = [...new Set(arr)].join('')
    return answer
}