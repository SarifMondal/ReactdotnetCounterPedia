

import { useState } from "react";
import attackImg from "./Images/attack.png"
import defendImg from "./Images/defend.png"




function Counter() {
    const [count, setCount] = useState(0);
    function handleIncrement() {
        setCount(function (prev) {
            return prev + 1;
        });

    }
    function handleDecrement() {
        setCount(function (prev) {
            return prev - 1;
        });

    }
    return (
        <div className="container">
            <div className="row text-white text-center ">
                <h1>Game Score:  {count}  </h1>
                <p>You wint at +5 points and lose at -5 points!</p>

                <p>Game Status:</p>

                <div className="col-6 col-md-3 offset-md-3">
                    <img src={attackImg}
                        style={
                            {
                                width: "100%",
                                cursor: "pointer",
                                border: "1px solid green"

                            }
                        } className="p-4 rounded">
                    </img>

                </div>
                <div className="col-6 col-md-3 offset-md-3">
                    <img src={defendImg}
                        style={
                            {
                                width: "100%",
                                cursor: "pointer",
                                border: "1px solid red"

                            }
                        } className="p-4 rounded">
                    </img>

                </div>
                <button
                    onClick={handleIncrement} className="btn btn-success m-2">
                    +1
                </button>
                <button className="btn btn-danger m-2"
                    onClick={handleDecrement} className="btn btn-success m-2">
                    -1
                </button>
            </div>
        </div>
    );
}

export default Counter;