export declare const LogLevel: {
    readonly NONE: 0;
    readonly ERROR: 1;
    readonly WARN: 2;
    readonly INFO: 3;
    readonly DEBUG: 4;
};
export type LogLevel = (typeof LogLevel)[keyof typeof LogLevel];
export declare function createLogger(subsystem: string, level: LogLevel): {
    error: (message: string, ...args: unknown[]) => void;
    warn: (message: string, ...args: unknown[]) => void;
    info: (message: string, ...args: unknown[]) => void;
    debug: (message: string, ...args: unknown[]) => void;
};
export declare function parseLogLevel(value: string | undefined): LogLevel;
