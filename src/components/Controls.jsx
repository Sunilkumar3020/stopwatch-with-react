export default function Controls({ isRunning, start, stop, reset }) {
    return (
        <>
            {!isRunning ? (<button onClick={start}>Start</button>) : (<button onClick={stop}>Stop</button>)}
            <button onClick={reset}>Reset</button>
        </>
    )
}