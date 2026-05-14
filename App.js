/**
 *  <div id="parent">
*       <div id="child1">
*           <h1>Hello I'm h1</h1>
*           <h2>Hello I'm h2</h2>
        </div>
        <div id="child2">
            <h1>Hello I'm h1</h1>
            <h2>Hello I'm h2</h2>
        </div>
    </div>      
 */


const heading = React.createElement(
    "div",
    { id: 'parent' },
    [React.createElement('div', { id: 'child1'}, [
        React.createElement('h1', {}, "Hello I'm h1"),
        React.createElement('h2', {}, "Hello I'm h2"),
    ]),
    React.createElement('div', {id: 'child2'}, [
        React.createElement('h1', {}, "Hello I'm h1"),
        React.createElement("h2", {}, "Hello I'm h2")
    ])
],
);
console.log(heading);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(heading);
