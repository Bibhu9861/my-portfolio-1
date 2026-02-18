import { useState } from "react";

export function EmiCalculator(){

    const [amount, setAmount] = useState(100000);
    const [years, setYears] = useState(1);
    const [rate, setRate] = useState(10.45);
    const [emi, setEmi] = useState(0);
    const [msg, setMsg] = useState("");

    function handleCalculateClick(){
        let P = parseInt(amount);
        let R = parseFloat(rate) / 12 / 100;
        let N = parseInt(years) * 12;

        if (P < 100000 || P > 1000000 || isNaN(P)) {
            setMsg("Loan amount must be between ₹1,00,000 and ₹10,00,000");
            setEmi(0);
            return;
        }

        setMsg("");

        let EMI = (P * R * Math.pow((1 + R), N)) / (Math.pow((1 + R), N) - 1);
        setEmi(EMI);
    }

    return (
        <div className="bg-secondary container-fluid p-6" style={{height:'100vh'}}>
            <h5 className="text-center text-white">Personal Loan EMI Calculator</h5>
            <div className="bg-light text-dark">
                
                <div className="row p-4">
                    <div className="col">
                        Amount: ₹ <input type="text" value={amount} onChange={(e)=>setAmount(e.target.value)} />
                    </div>
                    <div className="col">
                        Years: <input type="text" value={years} onChange={(e)=>setYears(e.target.value)} />
                    </div>
                    <div className="col">
                        Rate: <input type="text" value={rate} onChange={(e)=>setRate(e.target.value)} /> %
                    </div>
                </div>

                <div className="row p-4">
                    <div className="col">
                        <input type="range" className="form-range" min="100000" max="1000000" step="1000" value={amount} onChange={(e)=>setAmount(e.target.value)} />
                        <div><span>₹1,00,000</span><span className="float-end">₹10,00,000</span></div>
                    </div>

                    <div className="col">
                        <input type="range" className="form-range" min="1" max="5" value={years} onChange={(e)=>setYears(e.target.value)} />
                        <div><span>1 Year</span><span className="float-end">5 Years</span></div>
                    </div>

                    <div className="col">
                        <input type="range" className="form-range" min="10.45" max="18.45" step="0.01" value={rate} onChange={(e)=>setRate(e.target.value)} />
                        <div><span>10.45%</span><span className="float-end">18.45%</span></div>
                    </div>
                </div>

                <div className="row p-4">
                    <div className="col text-end">
                        <button onClick={handleCalculateClick} className="btn btn-primary">Calculate</button>
                    </div>
                </div>

                {/* Validation Message */}
                {msg && <div className="text-danger text-center fw-bold pb-2">{msg}</div>}

                {emi > 0 &&
                    <div className="row p-4">
                        <div className="col text-center">
                            Your monthly EMI is 
                            <span className="fs-3 fw-bold"> {Math.round(emi).toLocaleString('en-IN',{style:'currency',currency:'INR'})}</span>
                            for next {years * 12} months
                        </div>
                    </div>
                }
            </div>
        </div>
    )
}