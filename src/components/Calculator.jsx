import { useState } from "react"

const Calculator = () => {
    const [num1, setNum1] = useState("")
    const [num2, setNum2] = useState("")


    const Somar = () => {
        alert(parseInt(num1) + parseInt(num2))
    }

    const Subtrair = () => {
        alert(parseInt(num1) - parseInt(num2))
    }

    const Multiplicar = () => {
        alert(parseInt(num1) * parseInt(num2))
    }

    const Dividir = () => {
        alert(parseInt(num1) / parseInt(num2))
    }
    

    return (
        <div>
            <input type="number" name="num1" id="num1" placeholder="Digite um número" onChange={(e) => setNum1(e.target.value)}/>
            <input type="number" name="num2" id="num2" placeholder="Digite um número" onChange={(e) => setNum2(e.target.value)}/>

            <button onClick={Somar}>Somar</button>
            <button onClick={Subtrair}>Subtrair</button>
            <button onClick={Multiplicar}>Multiplicar</button>
            <button onClick={Dividir}>Dividir</button>
            
        </div>
    )
}

export default Calculator