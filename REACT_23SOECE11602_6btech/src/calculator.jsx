import React, { Component } from "react";

class Calculator extends Component {
  constructor(props) {
    super(props);
    this.state = {
      display: ""
    };
  }

  handleClick = (value) => {
    this.setState({ display: this.state.display + value });
  };

  calculate = () => {
    try {
      const expression = this.state.display
        .replace("//", "/")
        .replace("**", "**");


      const result = eval(expression);
      this.setState({ display: result.toString() });
    } catch {
      this.setState({ display: "Error" });
    }
  };

  clearDisplay = () => {
    this.setState({ display: "" });
  };

  renderButton(value) {
    return (
      <button onClick={() => this.handleClick(value)}>
        {value}
      </button>
    );
  }

  render() {
    return (
      <div style={styles.container}>
        <input
          type="text"
          value={this.state.display}
          readOnly
          style={styles.display}
        />

        <div style={styles.grid}>
          {this.renderButton("7")}
          {this.renderButton("8")}
          {this.renderButton("9")}
          {this.renderButton("/")}

          {this.renderButton("4")}
          {this.renderButton("5")}
          {this.renderButton("6")}
          {this.renderButton("*")}

          {this.renderButton("1")}
          {this.renderButton("2")}
          {this.renderButton("3")}
          {this.renderButton("-")}

          {this.renderButton("0")}
          {this.renderButton(".")}
          {this.renderButton("+")}
          {this.renderButton("//")}

          {this.renderButton("**")}
          <button onClick={this.calculate} style={styles.equals}>
            =
          </button>
          <button onClick={this.clearDisplay} style={styles.clear}>
            C
          </button>
        </div>
      </div>
    );
  }
}

const styles = {
  container: {
    width: "260px",
    margin: "40px auto",
    padding: "20px",
    border: "2px solid #333",
    borderRadius: "10px",
    background: "#f5f5f5"
  },
  display: {
    width: "100%",
    height: "50px",
    fontSize: "20px",
    marginBottom: "10px",
    textAlign: "right",
    paddingRight: "10px"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "10px"
  },
  equals: {
    gridColumn: "span 2",
    backgroundColor: "#4caf50",
    color: "white"
  },
  clear: {
    gridColumn: "span 2",
    backgroundColor: "#f44336",
    color: "white"
  }
};

export default Calculator;
