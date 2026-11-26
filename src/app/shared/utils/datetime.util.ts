export const secondToHHMMSS = (seconds: number): string => {
    var measuredTime = new Date(seconds * 1000);

    measuredTime.setSeconds(seconds); // specify value of SECONDS
    return measuredTime.toISOString().substring(11, 19);
};

export const addTime = (first: any, second: any) => {
    if (!first && !second) {
        return first;
    }
    if (first && !second) {
        return first;
    }
    if (!first && second) {
        return second;
    }
    const sFirst = first.split(':');
    const sSecond = second.split(':');
    const cFirst = sFirst[2].split('.');
    const cSecond = sSecond[2].split('.');
    let change = 0;

    let firstCents = 0; //Cents
    if (cFirst.length > 1) {
        firstCents = parseInt(cFirst[1], 10);
    }
    let secondCents = 0;
    if (cSecond.length > 1) {
        secondCents = parseInt(cSecond[1], 10);
    }
    let cents = firstCents + secondCents;
    change = Math.floor(cents / 100);
    cents = cents - change * 100;
    let cent = cents.toString();
    if (Math.floor(cents) < 10) {
        cent = '0' + cents.toString();
    }

    let secs = parseInt(cFirst[0], 10) + parseInt(cSecond[0], 10) + change; //Seconds
    change = Math.floor(secs / 60);
    secs = secs - change * 60;
    let sec = secs.toString();
    if (Math.floor(secs) < 10) {
        sec = '0' + secs.toString();
    }

    let mins = parseInt(sFirst[1], 10) + parseInt(sSecond[1], 10) + change; //Minutes
    change = Math.floor(mins / 60);
    mins = mins - change * 60;
    let min = mins.toString();
    if (mins < 10) {
        min = '0' + mins.toString();
    }

    const hours = parseInt(sFirst[0], 10) + parseInt(sSecond[0], 10) + change; //Hours
    let hour = hours.toString();
    if (hours < 10) {
        hour = '0' + hours.toString();
    }

    if (cent != '00') {
        return hour + ':' + min + ':' + sec + '.' + cent;
    } else {
        return hour + ':' + min + ':' + sec;
    }
};

export const isInTheFuture = (date: Date): boolean => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date > today;
};

export const addMinutes = (date: Date, minutes: number) => {
    return new Date(date.getTime() + minutes * 60000);
};
