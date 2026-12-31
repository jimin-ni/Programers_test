# 문제 제목

## **📝문제 설명**

### **⚠제한사항**

### **입출력 예**

## **🧐CODE REVIEW**

### **😫나의 오답 풀이**

### **🧾나의 풀이**

```js
function solution(s) {
    let arr = s.split(' ');

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === ' ') {
            continue;
        }

        let lower = arr[i].toLowerCase();
        let stringSper = lower.split('');
        stringSper[0] = stringSper[0].toUpperCase();
        arr[i] = stringSper.join('');
    }

    return arr.join(' ');
}
```

#### **📝해설**


#### **😅개선점**

1. 지금 있는 빈 배열 중에서는 공백이 있는 배열만 걸러지는 상태. 빈 문자열 자체인 ('')을 걸러내지 못함.

### **다른 풀이**

```js
```

#### **📝해설**

```js
function solution(s) {
    let arr = s.split(' ');

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === ' ') {
            continue;
        }

        let lower = arr[i].toLowerCase();
        let stringSper = lower.split(' ');
        stringSper[0] = stringSper[0].toUpperCase();
        arr[i] = stringSper.join('');
    }

    return arr.join(' ');
}
```

### **🔖배운점**

1. 숫자가 포함된 경우를 분리해 계산했으나, 숫자가 있다면 해당 단어를 다 소문자로 바꿔야하므로 구분에 의미가 없다
2. 설령 숫자 '3' 을 toUpperCase()를 적용해도 그대로 '3' 이므로 상관 없다.

## 📚참고 사이트

- **🔗문제 링크**<br/>
사이트 주소

- **[제목]**<br/>
사이트 주소
