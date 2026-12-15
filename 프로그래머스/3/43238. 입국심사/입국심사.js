function solution(n, times) {
  let left = 1;
  let right = Math.max(...times) * n; // 가장 느린 사람이 혼자 다 할 때
  let answer = right;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    // mid분 동안 심사할 수 있는 총 인원 계산
    let people = 0;
    for (const t of times) {
      people += Math.floor(mid / t);
    }

    if (people >= n) {
      answer = mid;       // 가능하니까 일단 정답 후보로 저장
      right = mid - 1;    // 더 짧은 시간도 되는지 확인하러 왼쪽으로 이동
    } else {
      left = mid + 1;     // 시간이 부족하니 더 늘리기 위해 오른쪽으로 이동
    }
  }

  return answer;
}