function solution(s) {
    var answer = '';
    let arr = s.split(' ') 
    
    for(let i = 0; i < arr.length; i++){
        if(arr[i]===''){
            continue;
        }else{
        let string = arr[i]
        string = string.toString()
        string = string.toLowerCase()
            
        let stringSper = string.split('')
        stringSper[0] = stringSper[0].toUpperCase()

        arr[i] = stringSper.join('')
        }
    }
    
    return arr.join(' ');
}