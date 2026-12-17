function solution(s) {
    var answer = '';
    
    // 알파벳 정렬
    let arr = s.split('')
    arr.sort();
    
    // 중복 제거
    let arrSort = [...new Set(arr)]
    
    // 중복 횟수 확인
    let arrNum = [];
    
    for(let i =0; i < arrSort.length; i++){
        let count = 0
        let strArrSort = arrSort[i]
        for(let e = 0; e< arr.length; e++){
            let strArr = arr[e]
            if(strArr===strArrSort){
                count++
            }
            
        }
        arrNum.push(count)
    }
    
    
    for(let i =0; i <arrNum.length; i++){
        if(arrNum[i]===1){
            answer+=arrSort[i]
        }
    }
    
    return answer;
}