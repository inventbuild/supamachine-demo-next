export const LogLevel = {
    NONE: 0,
    ERROR: 1,
    WARN: 2,
    INFO: 3,
    DEBUG: 4,
};
const PREFIX = '[Supamachine]';
export function createLogger(subsystem, level) {
    const prefix = `${PREFIX}[${subsystem}]`;
    return {
        error: level >= LogLevel.ERROR
            ? (msg, ...a) => console.error(prefix, msg, ...a)
            : () => { },
        warn: level >= LogLevel.WARN
            ? (msg, ...a) => console.warn(prefix, msg, ...a)
            : () => { },
        info: level >= LogLevel.INFO
            ? (msg, ...a) => console.log(prefix, msg, ...a)
            : () => { },
        debug: level >= LogLevel.DEBUG
            ? (msg, ...a) => console.log(prefix, msg, ...a)
            : () => { },
    };
}
export function parseLogLevel(value) {
    if (!value)
        return LogLevel.WARN;
    const v = value.toLowerCase();
    if (v === 'none')
        return LogLevel.NONE;
    if (v === 'error')
        return LogLevel.ERROR;
    if (v === 'warn')
        return LogLevel.WARN;
    if (v === 'info')
        return LogLevel.INFO;
    if (v === 'debug')
        return LogLevel.DEBUG;
    return LogLevel.WARN;
}
