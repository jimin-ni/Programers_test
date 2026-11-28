function solution(numbers) {
    const digits = numbers.split('');
    const visited = Array(digits.length).fill(false);
    const diffArr = new Set();

    // 소수 판별 함수
    function isPrime(num) {
        if (num <= 1) return false;
        if (num === 2) return true;
        if (num % 2 === 0) return false;

        for (let i = 3; i <= Math.sqrt(num); i++) {
            if (num % i === 0) {
                return false;
            }
        }
        return true;
    }

    // 순열 생성 함수
    function getPermutations(current) {
        if (current.length > 0) {
            diffArr.add(Number(current));
        }

        for (let i = 0; i < digits.length; i++) {
            if (visited[i]) continue;

            visited[i] = true;
            getPermutations(current + digits[i]);
            visited[i] = false;
        }
    }

    getPermutations("");

    let answer = 0;
    for (const testNum of diffArr) {
        if (isPrime(testNum)) {
            answer++;
        }
    }

    return answer;
}