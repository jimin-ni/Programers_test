function solution(quiz) {
    var answer = [];
    
    for(let i = 0; i < quiz.length; i++){
        let quizString = quiz[i]
        let arr = []
        arr = quizString.split(' ')
        let numA = Number(arr[0])
        let numB = Number(arr[2]) 
        let numC = Number(arr[4]) 
        let calc = arr[1]

        if(calc === '-'){
            
            if(numC === (numA - numB)){
                answer.push("O")
            }else {
               answer.push("X") 
            }
        }else if(calc === '+'){
            if(numC === (numA + numB)){
                answer.push("O")
            }else {
               answer.push("X") 
            }
        }
    }
    return answer
}