import React from "react"
//With JSX clean and readable
export const Card = ()=>{
    return (
        <div id="card">
            <h1>Welcome</h1>
            <p>This is a <span id="highlight">paragraph</span> with text</p>
            <button>Click Me!</button>
        </div>
    )
}

//Without JSX --getting messy!
export const CardWithoutJSX = ()=>{
    return React.createElement(
        "div",
        {id:"card"},
        React.createElement("h1",null,"Welcome"),
        React.createElement(
            "p",
            null,
            "This is a ",
            React.createElement("span",{id:"highlight"},"paragraph"),
             " with text"   
            ),
            React.createElement("button",null,"Click Me!")
        )
}