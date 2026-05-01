import { useRef, useState } from "react"

export default function useStopwatch() {

    const [time, setTime] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const intervalRef = useRef(null);

    const start = () => {
        if (!isRunning) {
            setIsRunning(true);
            intervalRef.current = setInterval(() => {
                setTime(prev => prev + 10)
            }, 10)
        }
    }
    const stop = () => {
        setIsRunning(false);
        clearInterval(intervalRef.current)
    }

    const reset = () => {
        stop();
        setTime(0)
    }
    return { time, isRunning, start, stop, reset }
}