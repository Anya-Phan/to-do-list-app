export default function logger(reducer) {
    return (prevState, action, args) => {
        console.group(action);
        console.log("previous State", prevState);
        console.log("arguments", args);

        const nextState = reducer(prevState, action, args);
        console.log("next State", nextState);

        console.groupEnd();
        return nextState;
    };
}
