import React, { Component } from 'react';

class Name extends Component {
    constructor(props) {
        super(props);
        this.state = { name: "saran" };
    }

    display = () => {
        console.log(this.state.name);
    }

    render() {
        return (
            <div>
                <h2>The name is: {this.state.name}</h2>
                <button onClick={this.display}>Log Name</button>
            </div>
        );
    }
}

export default Name;
/*
class Day8 extends Component {
    constructor(prop){
        super(prop);
        this.state={count:0};
    }
    increment=()=>{
        this.setState({count:this.state.count+10});
    };
    increment1=()=>{
        this.setState({count:this.state.count+1});
    }
    decreament1=()=>{
        this.setState({count:this.state.count-1});
    }
    decreament=()=>{
        this.setState({count:this.state.count-10});
    }
    render() {
        return (
            <div>
                <h2>Class Count:{this.state.count}</h2>
                <button onClick={this.increment1}>Increment by 1</button>
                <button onClick={this.decreament1}>Decreament by 1</button>
                <button onClick={this.increment}>Increment by 10</button>
                <button onClick={this.decreament}>Decreament by 10</button>
            </div>
        );
    };
}
export default Day8;
*/
