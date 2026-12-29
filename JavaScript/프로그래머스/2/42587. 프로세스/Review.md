# 문제 제목

## **📝문제 설명**

### **⚠제한사항**

### **입출력 예**

## **🧐CODE REVIEW**

### **😫나의 오답 풀이**

### **🧾나의 풀이**

```js
function solution(priorities, location) {
    var answer = 0;
    let arr = []
    let arrProcess = []
    arr = priorities
    // 숫자가 크다 = 우선순위기 높다 = 먼저 실행
    for(let i = 0; i < priorities.length; i++){
        let maxNum = Math.max(...arr)
        let maxValue = arr.indexOf(maxNum)
        //최대값이 나온 인덱스 값을 arr에 넣는다
        arrProcess.push(maxValue)
        arr[maxValue] = 0
    }
    console.log(arrProcess)
    
    // location은 초기 priorites INDEX 의미
    for(let i = 0; i <arrProcess.length; i++){
        if(arrProcess[i]===location){
            answer = i+1
        }
    }
    return answer
}
```

#### **📝해설**

```js
```

#### **😅개선점**

1. 회전 규칙을 반영하지 않았다. 즉, 큐의 구조를 반영하고 있지 않다. <br> 
   1,2,3,4 중에서 3을 arrProcess에 넣었다면, 그 다음인 4를 검토해야 한다.<br> 
   그런데 지금은 다시 1로 돌아가 검토를 처음부터 진행한다.<br> 
   그래서 동일한 우선순위의 값이 여러개 들어있을 경우 오답을 출력한다. <br> 

### **다른 풀이**

```js
function solution(priorities, location) {
    var answer = 0;
    let arr = priorities.map((priority, idx) => [priority, idx]);
    let arrProcess = []
   
    // 숫자가 크다 = 우선순위기 높다 = 먼저 실행
    for(let i = 0; i < priorities.length; i++){
        let maxNum = Math.max(...arr.map(item => item[0]));
        let maxValue = arr.findIndex(item => item[0] === maxNum);
        // 회전해도 안 바뀌는 '초기 인덱스'를 넣음
        arrProcess.push(arr[maxValue][1]);
        
        // maxValue 바로 뒤부터 끝까지 자르기
        const afterMax = arr.slice(maxValue + 1)
        
        // 맨 앞부터 실행된 항목 직전까지 자르기
         const beforeMax = arr.slice(0, maxValue)
         
        // arr 배열은 이제, 뒷쪽을 먼저 두고, 앞쪽을 뒤에 붙여서 큐  회전
        arr = [...afterMax, ...beforeMax]
        
    }
    console.log(arrProcess)
    
    // location은 초기 priorites INDEX 의미
    for(let i = 0; i <arrProcess.length; i++){
        if(arrProcess[i]===location){
            answer = i+1
            break;
        }
    }
    return answer
}
```

#### **📝해설**

```js
```

#### **다른 풀이2**

```js
function solution(priorities, location) {
  // [우선순위, 초기 인덱스] 쌍으로 큐 구성
  const queue = priorities.map((priority, index) => [priority, index]);
  let order = 0;

  while (queue.length > 0) {
    const [priority, index] = queue.shift();

    // 뒤에 더 높은 우선순위가 있는지 확인
    const hasHigher = queue.some(([p]) => p > priority);

    if (hasHigher) {
      queue.push([priority, index]);
    } else {
      order += 1;
      if (index === location) {
        return order;
      }
    }
  }
}
```

### **🔖정리**

1. 배운점

## 📚참고 사이트

- **🔗문제 링크**<br/>
사이트 주소

- **[제목]**<br/>
사이트 주소
