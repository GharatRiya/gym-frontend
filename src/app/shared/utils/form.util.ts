export const validate = (seconds: number): string => {
    var measuredTime = new Date(seconds * 1000);

    measuredTime.setSeconds(seconds); // specify value of SECONDS
    return measuredTime.toISOString().substring(11, 19);
};
