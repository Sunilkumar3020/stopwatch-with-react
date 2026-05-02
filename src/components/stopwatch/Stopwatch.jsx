import useStopwatch from "../../hooks/useStopwatch"
import Controls from "./Controls"
import Display from "./Display"

export default function Stopwatch() {
    const { time, isRunning, start, stop, reset } = useStopwatch()

    return (
        <>
            <h1>Stopwatch</h1>
            <Display time={time} />
            <Controls
                isRunning={isRunning}
                start={start}
                stop={stop}
                reset={reset}
            />
        </>

    )
}