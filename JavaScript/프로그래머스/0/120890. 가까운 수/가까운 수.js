function solution(array, n) {
    let answer = Infinity;
    let minDiff = Infinity;

    for (let i = 0; i < array.length; i++) {
        const cur = array[i];
        const diff = Math.abs(cur - n);

        if (diff < minDiff) {
            minDiff = diff;
            answer = cur;
        } else if (diff === minDiff && cur < answer) {
            answer = cur;
        }
    }

    return answer;
}