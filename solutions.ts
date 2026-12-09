// Problem 1
const multiplyValue = (value: number, multiplier?: number): number => {
    
    if (multiplier === undefined) {
        return value * 2;
    } else if (multiplier === 0) {
        return 0;
    } else {
        return value * multiplier;
    }
}


// Problem 2
const processInput = (value: string | number | boolean): string | number => {
    if (typeof value === "string") {
        return value.trim().toLowerCase();

    } else if (typeof value === "number") {
        return value * 10;

    } else {
        if (value) {
            return "Active";
        } else {
            return "Inactive";
        }
    }
}


// Problem 3
const formatCoordinate = (coordinate: readonly [number, number, string]): string => {
  const [latitude, longitude, locationName] = coordinate;
  
  return `Location: ${locationName} (${latitude}, ${longitude})`;
}

// Problem 4
const concatenateArrays = <T> (...arrays: T[][]) => {
    const restult: T[] = [];

    for(const arr of arrays) {
        restult.push(... arr);
    }
    return restult;
}

// Problem 5
interface Course {
    title: string;
    students: number;
    isPublished: boolean;
}

const getPopularCourses = (
    courses: Course[],
    minStudents: number,
): Course[] => {
    const popularCourses = courses.filter((course) => {
        return course.isPublished === true && course.students >= minStudents;
    })

    return popularCourses;
}


// Problem 6
const pluckValues = <T, K extends keyof T>(
    items: T[],
    key: K
): T[K][] => {
    return items.map((item) => item[key]);
}


// Problem 8
const validateAgeAsync = (age: number): Promise<string> => {
    return new Promise((resolve, reject) => {
        if(age >= 18 ) {
            setTimeout(() => {
                resolve("Access Granted");
            }, 1000)
        } else {
            reject(new Error("Access Denied: Must be 18 or older"));
        }
    })
}