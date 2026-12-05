function multiplyValue(value: number, multiplier?: number): number {
    
    if (multiplier === undefined) {
        return value * 2;
    } else if (multiplier === 0) {
        return 0;
    } else {
        return value * multiplier;
    }
}


