import {useEffect, useState} from "react"
import { BaseReady } from "./BaseReady"

export function useReady<T>(model: BaseReady<T>): T {
    const [state, setState] = useState<T>(model.getState())

    useEffect(() => {
        const unsubscribe = model.subscribe(() => {
            setState(model.getState())
        })
        return () => unsubscribe()
    }, [model])

    return state
}