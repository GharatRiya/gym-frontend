export const groupBy = function (xs: any, key: string) {
    return xs.reduce(function (rv: any, x: any) {
        (rv[x[key]] = rv[x[key]] || []).push(x);
        return rv;
    }, {});
};

export const groupByKeyValue = function (xs: any, key: string, key1: string): any {
    return Array.from(
        xs.reduce(function (rv: any, x: any) {
            rv.set(
                x[key],
                (rv.get(x[key]) || new Map()).set(
                    x[key1],
                    (rv.get(x[key]) ? rv.get(x[key]).get(x[key1]) || [] : []).concat(x),
                ),
            );
            return rv;
        }, new Map()),
        ([key, values]) => ({ key, values }),
    );
};

export const groupByFirstValue = function (xs: any, key: string) {
    return xs.reduce(function (rv: any, x: any) {
        rv[x[key]] = x;
        return rv;
    }, {});
};

export const arrayIntersection = function (arr1: any[], arr2: any[]): any[] {
    const intersectionResult = arr1.filter((x) => arr2.indexOf(x) !== -1);
    return intersectionResult;
};

export const hasAllElements = function (arr1: any[], arr2: any[]): boolean {
    return arr1.every(function (elem) {
        return arr2.indexOf(elem) > -1;
    });
};

export const objectArrayUnion = function (arr1: any, arr2: any, equalityFunc: any): any[] {
    var union = arr1.concat(arr2);
    for (var i = 0; i < union.length; i++) {
        for (var j = i + 1; j < union.length; j++) {
            if (equalityFunc(union[i], union[j])) {
                union.splice(j, 1);
                j--;
            }
        }
    }
    return union;
};
