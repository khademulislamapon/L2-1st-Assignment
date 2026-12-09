const multiplyValue = (value: number, multiplier?: number): number => {
    
    if (multiplier === undefined) {
        return value * 2;
    } else if (multiplier === 0) {
        return 0;
    } else {
        return value * multiplier;
    }
}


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


const formatCoordinate = (coordinate: readonly [number, number, string]): string => {
  const [latitude, longitude, locationName] = coordinate;
  
  return `Location: ${locationName} (${latitude}, ${longitude})`;
}

const concatenateArrays = <T> (...arrays: T[][]) => {
    const restult: T[] = [];

    for(const arr of arrays) {
        restult.push(... arr);
    }
    return restult;
};