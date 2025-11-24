function getRandomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function getRandomFloat(min, max, decimals = 6) {
    return parseFloat((Math.random() * (max - min) + min).toFixed(decimals));
}

function getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

function getByPath(obj, path) {
    return path.split('.').reduce((o, key) => o?.[key], obj);
}

function setByPath(obj, path, value) {
    if (typeof obj !== 'object' || obj === null) {
        throw new Error("First argument must be an object");
    }

    if (typeof path !== 'string') {
        throw new Error("Path must be a string");
    }

    const keys = path.split('.');
    let current = obj;

    for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];
        const nextKey = keys[i + 1];
        const isArray = !isNaN(Number(nextKey));

        if (
            typeof current[key] !== 'object' ||
            current[key] === null
        ) {
            current[key] = isArray ? [] : {};
        }

        current = current[key];
    }

    const lastKey = keys[keys.length - 1];
    current[lastKey] = value;

    return obj;
}