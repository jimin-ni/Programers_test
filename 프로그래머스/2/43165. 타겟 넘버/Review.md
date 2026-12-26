# 문제 제목

## **📝문제 설명**

### **⚠제한사항**

### **입출력 예**

## **🧐CODE REVIEW**

### **😫나의 오답 풀이**

### **🧾나의 풀이**

```js
function solution(numbers, target) {
    var answer = 0;
    // 더하고 빼서 만들기 
    
    // 일단 다 더한 상태를 전제
    let calc = 0
    for(let e of numbers){
        calc += e
    }
    console.log(calc)
    
    //메소드 선언: 타겟값과 같은지 판단
    function isTarget(calc,target){
        if(calc === target){
            answer++;
        }
        return answer
    }
    
    // 하나씩 빼기
    for(let i = 0; i < numbers.length; i++){
        let numA = numbers[i];
        calc -= 2* numA
        isTarget(calc,target)
        calc += 2*numA
        for(let k = i+1; k < numbers.length; k++){
            let numB = numbers[k]
            calc -= 2*numB
            isTarget(calc,target)
            calc += 2*numB
            }
        }
    
    
    return answer
}
```

#### **📝해설**

```js
```

#### **😅개선점**

1. `for i in range():` 

### **다른 풀이**

```js
```

#### **📝해설**

```js
```

### **🔖정리**

1. 배운점

## 📚참고 사이트

- **🔗문제 링크**<br/>
사이트 주소

- **[제목]**<br/>
사이트 주소
