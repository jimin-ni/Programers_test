# 문제 제목

## **📝문제 설명**

### **⚠제한사항**

### **입출력 예**

## **🧐CODE REVIEW**

### **😫나의 오답 풀이**

### **🧾나의 풀이**

```js
function solution(n) {
    var answer = 0;
    for(let i = 1; i<= n; i++){
        let sumM = 0
        for(let m = 1; m<i; m++){
            sumM += m;
        }
        
        for(let p = 1; p <= n; p++){        
            let k = sumM + i*p
            if(n === k ){
                answer++
            }
        }
    }    
    return answer;
}

```

#### **📝해설**

```js
```

#### **😅개선점**

1. 이문제가 답은 다 맞는데, 효율성 테스트에서 다 틀렸다고 나와 오답이다.
2. 제한사항의 입력 크기가 곧 시간복잡도 힌트 역할
3. 이 문제에 적힌 제한사항: n은 10,000 이하의 자연수
4. 보통 코딩 테스트에서는 JavaScript 기준 1초에 약 1억 번 정도의 연산을 안전선으로 보기 때문에, <br>
제한사항에 n <= 10,000이 주어지면:$O(N^2)$ → $10,000^2 = 1\text{억}$  <br>
(아슬아슬하거나 효율성 테스트에서 시간 초과)$O(N)$ → $10,000$ (여유롭게 통과)$O(\sqrt{N})$ → $100$ (매우 빠름)

### **다른 풀이**

```js
function solution(n) {
    var answer = 0;
    for(let i = 1; i<= n; i++){
        
        // 시그마
        let sumM = ((i - 1) * i) / 2;
        if(sumM >= n){break;}
        
        for(let p = 1; (sumM + i*p)<= n; p++){        
            let k = sumM + i*p
            if(n === k ){
                answer++;
                break;
            }
        }
    }    
    return answer;
}
```

#### **📝해설**

1. for문으로 누적합 즉 시그마 값을 구하던 것을, i=1일때의 공식을 참고하여 아래와 같이 정리
```js
        let sumM = ((i - 1) * i) / 2;
```

2. 두 번째 for문의 제한 범위를 수정. 즉 모든 경우에 대해서 n^2번 연산하는 게 아님
```js
        for(let p = 1; (sumM + i*p)<= n; p++)
```
3. 

### **🔖정리**

1. 배운점

## 📚참고 사이트

- **🔗문제 링크**<br/>
사이트 주소

- **[제목]**<br/>
사이트 주소
