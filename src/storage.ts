
// 1. `saveToStorage<T>(key: string, value: T): boolean`
//    - try/catch mein `localStorage.setItem(key, JSON.stringify(value))` karo
//    - Success par `true`, error par `console.error` aur `false` return karo
export const saveToStorage = <T>(key: string, value: T): boolean => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (err) {
        const error: string = err instanceof Error ? err.message : "fail to run savetoStorage";
        console.error(`error while saveToStorage : ${error}`);
        return false;
    }
};

// 2. `loadFromStorage<T>(key: string, fallback: T, isValid: (data: unknown) => data is T): T`
//    - `localStorage.getItem(key)` padho; agar `null` ho toh `fallback` return karo
//    - try/catch mein `const parsed: unknown = JSON.parse(raw)` karo
//    - Agar `isValid(parsed)` true ho toh `parsed` return karo, warna `fallback`
//    - Catch block mein `fallback` return karo (taaki corrupted JSON par app crash na ho!)
export const loadFromStorage = <T>(key: string, fallback: T, isValid: (data: unknown) => data is T
): T => {


    try {
        const raw = localStorage.getItem(key);
        if (raw === null) return fallback;
        const parsed: unknown = JSON.parse(raw);
        return isValid(parsed) ? parsed : fallback;
    } catch (err) {
        return fallback;

    }
};