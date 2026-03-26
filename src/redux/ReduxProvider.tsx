'use client'

import { store } from "@/redux/store"
import { JSX } from "react"
import { Provider } from "react-redux"

type ReduxProviderProps={
    children:JSX.Element
}
export default function ReduxProvide(props:ReduxProviderProps) {
    return (
        <Provider store={store}>
                    {props.children}
        </Provider>

    )
}