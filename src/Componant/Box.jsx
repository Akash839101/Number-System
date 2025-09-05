import React from 'react'
import './Box.css'
import From from "./From"
import To from "./To"
import Input from "./Input"
import Result from "./Result"
import { useState } from 'react'

const Box = () => {

    const [from, setfrom] = useState("Binary")
    const [to, setto] = useState("Binary")
    const [input, setinput] = useState("")
    const [result, setresult] = useState("")


    let showResult= () => {


        if (from === "Binary" && to === "Binary") {
            setresult(input)
        }
        else if (from === "Binary" && to === "Decimal") {
            setresult(parseInt(input, 2))
        }
        else if (from === "Binary" && to === "Octal") {
            let binary = input;
            let decimal = parseInt(binary, 2);
            let octal = decimal.toString(8);
            setresult(octal)
        }
        else if (from === "Binary" && to === "Hexadecimal") {
            let binary = input;
            let decimal = parseInt(binary, 2);
            let hex = decimal.toString(16).toUpperCase();


            setresult(hex)
        }
        else if (from === "Decimal" && to === "Binary") {
            let decimal = input;
            let binary = parseInt(decimal).toString(2);
            setresult(binary);

        }
        else if (from === "Decimal" && to === "Decimal") {
            setresult(input)
        }
        else if (from === "Decimal" && to === "Octal") {
            let decimal = input;
            let octal = parseInt(decimal).toString(8);
            setresult(octal);

        }
        else if (from === "Decimal" && to === "Hexadecimal") {
            let decimal = input;
            let hex = parseInt(decimal).toString(16).toUpperCase();
            setresult(hex);


        }
        else if (from === "Octal" && to === "Binary") {
            let octal = input;
            let decimal = parseInt(octal, 8);
            let binary = decimal.toString(2);
            setresult(binary);

        }
        else if (from === "Octal" && to === "Decimal") {
            let octal = input;
            let decimal = parseInt(octal, 8);
            setresult(decimal.toString());


        }
        else if (from === "Octal" && to === "Octal") {
            setresult(input)
        }
        else if (from === "Octal" && to === "Hexadecimal") {
            let octal = input;
            let decimal = parseInt(octal, 8);
            let hex = decimal.toString(16).toUpperCase();
            setresult(hex);

        }
        else if (from === "Hexadecimal" && to === "Binary") {
            let hex = input;
            let decimal = parseInt(hex, 16);
            let binary = decimal.toString(2);
            setresult(binary);

        }
        else if (from === "Hexadecimal" && to === "Decimal") {
            let hex = input;
            let decimal = parseInt(hex, 16);
            setresult(decimal.toString());

        }
        else if (from === "Hexadecimal" && to === "Octal") {
            let hex = input;
            let decimal = parseInt(hex, 16);
            let octal = decimal.toString(8);
            setresult(octal);

        }
        else if (from === "Hexadecimal" && to === "Hexadecimal") {
            setresult(input)
        }

    }




    return (
        <div className='box'>
            <div className='transfer'>
                <From from={from} setfrom={setfrom} />
                <To to={to} setto={setto} />


            </div>

            <Input setinput={setinput} input={input} setresult={setresult}/>
            <p>{input} {from} <i class="fa-solid fa-right-left"></i> {result} {to}</p>
            <Result result={result} />

            <button onClick={showResult} className='my-button'>Convert</button>


        </div>
    )
}

export default Box