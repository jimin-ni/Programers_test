function solution(numbers) {
    var answer = 0;
    const words = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine" ]
    
    // one 하는지 파악하기 
    words.forEach((words, index) => {
        numbers = numbers.replaceAll(words, String(index))
    })
    
    
    return Number(numbers);
}