# Type Alias vs Interface in TypeScript: Differences and Usage

## Introduction

TypeScript-এ Type Alias এবং Interface ব্যবহার করে বিভিন্ন Data Type ও Object-এর Structure ঠিক করা হয়। এগুলো কোডকে পরিষ্কার ও সহজে পরিচালনাযোগ্য করতে সাহায্য করে। তবে এদের বেশ কিছু গুরুত্বপূর্ণ পার্থক্য রয়েছে

## Detailed Explanation with Code Examples

### 1. Type Alias

`type` Keyword ব্যবহার করে কোনো Type-এর জন্য একটি নির্দিষ্ট নাম তৈরি করা হয়। এটি Object, Primitive, Union এবং Intersection Type তৈরি করতে ব্যবহার করা যায়

**Example:**

```typescript
type Student = {
  name: string;
  age: number;
};

const student: Student = {
  name: "Khademul",
  age: 24
};
```

এখানে `Student` দিয়ে একটি Object-এর Structure নির্ধারণ করা হয়েছে। Object তৈরির সময় নির্ধারিত Property ও Data Type অনুসরণ করতে হবে

### 2. Interface

`interface` Keyword মূলত Object-এর Structure নির্ধারণ করতে ব্যবহার করা হয়। এটি Object-এর প্রয়োজনীয় Property এবং তাদের Data Type নির্ধারণ করে

**Example:**

```typescript
interface Teacher {
  name: string;
  subject: string;
}

const teacher: Teacher = {
  name: "Jhankar Mahbub",
  subject: "Web Developer"
};
```

এখানে `Teacher` Interface অনুসরণ করে একটি Object তৈরি করা হয়েছে

### 3. Core Differences

- Type Alias দিয়ে Primitive, Union, Intersection এবং Tuple Type তৈরি করা যায়
- Interface-এ `extends` ব্যবহার করে অন্য Interface-এর Property গ্রহণ করা যায়
- Type Alias-এর ক্ষেত্রে `&` ব্যবহার করে একাধিক Type একত্র করা যায়
- একই নামে একাধিক Interface ঘোষণা করলে সেগুলো একত্রিত হতে পারে একে Declaration Merging বলে। Type Alias-এর ক্ষেত্রে এটি সম্ভব নয়

## When to Use Which?

Object-এর Structure তৈরি এবং Declaration Merging প্রয়োজন হলে Interface ব্যবহার করা ভালো। অন্যদিকে, Union, Intersection, Primitive এবং Tuple Type তৈরিতে Type Alias বেশি সুবিধাজনক। সাধারণ Object Structure-এর ক্ষেত্রে দুটিই ব্যবহার করা যায়

## Conclusion

Type Alias এবং Interface দুটিই TypeScript-এর গুরুত্বপূর্ণ Feature। এদের পার্থক্য বুঝে প্রয়োজন অনুযায়ী ব্যবহার করলে কোড আরও পরিষ্কার, গোছানো এবং সহজে রক্ষণাবেক্ষণ করা যায়