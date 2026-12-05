# TypeScript Type Hierarchy: any, unknown, and never

## Introduction

TypeScript-এ `any`, `unknown` এবং `never` তিনটি গুরুত্বপূর্ণ Type। এগুলোর কাজ ও Type System-এ অবস্থান আলাদা। এদের পার্থক্য বুঝলে আরও নিরাপদ ও নির্ভরযোগ্য Code লেখা সম্ভব

## Detailed Explanation with Code Examples

### 1. Any Type

`any` ব্যবহার করলে TypeScript-এর Type Checking বন্ধ হয়ে যায়। একটি Variable-এ যেকোনো ধরনের Value রাখা যায় এবং Type Check ছাড়াই বিভিন্ন Operation করা যায়

**Example:**

```typescript
let user: any = "Apon";

user = 23;
user = true;
```

এখানে String, Number এবং Boolean—সব ধরনের Value রাখা সম্ভব

### 2. Unknown Type

`unknown` যেকোনো ধরনের Value গ্রহণ করতে পারে। তবে কোনো Operation করার আগে Value-এর Type Check করতে হয়

**Example:**

```typescript
let name: unknown = "Ibrahim";

if (typeof name === "string") {
  console.log(name.length);
}
```

এখানে Type Check করার পর String-এর `length` Property ব্যবহার করা হয়েছে

### 3. Never Type

`never` এমন একটি Type, যা কোনো Value ধারণ করে না। সাধারণত যেসব Function স্বাভাবিকভাবে Return করে না, যেমন Error Throw করে, সেগুলোর Return Type হিসেবে এটি ব্যবহৃত হয়

**Example:**

```typescript
const getError = (msg: string): never => {
  throw new Error(msg);
};
```

এখানে `getError` একটি Parameter গ্রহণ করে এবং Error Throw করে। তাই Function-টি স্বাভাবিকভাবে কোনো Value Return করে না

## Why Is Unknown Preferred Over Any?

`any` ব্যবহার করলে TypeScript ভুল Operation-ও অনুমোদন করতে পারে। অন্যদিকে, `unknown` ব্যবহারের আগে Type Check করতে বাধ্য করে। ফলে সম্ভাব্য ভুল ধরা সহজ হয় এবং Type Safety বজায় থাকে। তাই `any`-এর পরিবর্তে `unknown` ব্যবহার করা নিরাপদ

## Conclusion

`any`, `unknown` এবং `never` TypeScript-এর গুরুত্বপূর্ণ Type। এদের সঠিক ব্যবহার Code-এর নিরাপত্তা ও নির্ভরযোগ্যতা বাড়ায়