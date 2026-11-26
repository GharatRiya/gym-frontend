export class RegexPattern {
    static ALPHA_NUMERIC = '^[a-zA-Z0-9_]*$';
    static URL = '[-a-zA-Z0-9@:%_+.~#?&//=]{2,256}(.[a-z]{2,4})?\b(/[-a-zA-Z0-9@:%_+.~#?&//=]*)?';
    static NUMBER = '^[0-9_]*$';
    static STRING = '^[a-zA-Z_]*$';
    static EMAIL = '[a-z0-9]+@[a-z]+.[a-z]{2,3}';
    static PASSWORD = '(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[$@$!%*?&])[A-Za-zd$@$!%*?&].{8,}';
    static NAME_REGEX = /(^[\p{L}\d'\.\s\-]*$)/u;
}
