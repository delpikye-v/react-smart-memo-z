export type AccessMap = Set<string>;
export declare function createTracker(target: any, access: AccessMap, path?: string[]): any;
export declare function getByPath(obj: any, path: string): any;
export declare function hasUsedPropChanged(prev: any, next: any, used: Set<string>): boolean;
export declare function diffUsedProps(prev: any, next: any, used: Set<string>): string[];
