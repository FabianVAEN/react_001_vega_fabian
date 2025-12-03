import { useState } from 'react'

function Counter(){
    const [actual, setActual] = useState(1)
    const [anterior, setAnterior] = useState(0)

    function siguienteFibonacci(){
        const nuevo = actual + anterior
        setAnterior(actual)
        setActual(nuevo)
    }

    return(
        <div className="counter">
            <h2>Serie de Fibonacci: {actual}</h2>
            <div className="buttons">
                <button onClick={() => { setActual(1), setAnterior(0)}}>Reset</button>
                <button onClick={siguienteFibonacci}>+</button>
            </div>
        </div>
    )
}

export default Counter