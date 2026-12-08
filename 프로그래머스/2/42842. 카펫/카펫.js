function solution(brown, yellow) {
    
    let x = 0; // 카펫 가로 길이
    let y = 0; // 키펫 세로 길이
    
    // 전체 카펫의 칸 수 
    //brown + yellow = x * y 
    
    // 카펫 내 갈색 칸 = x + x + (y-2) + (y-2)
    // brown = x + x + (y-2) + (y-2) = 2x + 2y -4
    // brown/2 +2 = x + y
    // x = brown/2 +2 - y
    
    // brown + yellow = x * y = y(brown/2 +2 - y)
    // brown + yellow = -y^2 + (brown/2 +2)y
    // y^2 - (brown/2 +2)y + (brown + yellow) = 0
    
    let b = (brown/2 +2);
    let c = (brown + yellow);
    
    let d = Math.sqrt(b*b - 4*c);
    
     x = (b + d)/2;
     y = (b - d)/2;
    let arr = [x, y]
    return arr;
}