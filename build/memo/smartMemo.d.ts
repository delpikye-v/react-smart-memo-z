import React from 'react';
type Options<P> = {
    select?: (props: P) => any;
    debug?: boolean;
    name?: string;
};
export declare function smartMemo<P extends object>(Component: React.FC<P>, options?: Options<P>): React.NamedExoticComponent<P> | React.MemoExoticComponent<(props: P) => React.JSX.Element>;
export {};
