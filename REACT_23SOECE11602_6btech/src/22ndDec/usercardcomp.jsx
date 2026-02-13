import React, { Component } from "react";
import "./usercard.css";

class UserCard1 extends Component {
  render() {
    return (
      <>
        <div className="card">
          <img src="https://i.pinimg.com/1200x/03/4e/9f/034e9fc8017a1f04b5b31fdb8a93a453.jpg" alt="user" className="card-img" />
          <button className="save-btn">Save</button>
          <h3>This is just an experiment</h3>
        </div>
      </>
    );
  }
}

export default UserCard1;
