import React, { Component } from "react";

class ContactList extends Component {
  constructor(props) {
    super(props);

    this.state = {
      contacts: [],
      name: "",
      phone: "",
      email: ""
    };
  }

  // Handle input change
  handleChange = (e) => {
    this.setState({
      [e.target.name]: e.target.value
    });
  };

  // Add contact
  addContact = (e) => {
    e.preventDefault();

    const { name, phone, email, contacts } = this.state;

    if (!name || !phone || !email) {
      alert("Please fill all fields");
      return;
    }

    const newContact = {
      id: Date.now(),
      name,
      phone,
      email,
      viewed: false
    };

    this.setState({
      contacts: [...contacts, newContact],
      name: "",
      phone: "",
      email: ""
    });
  };

  // Toggle view / uncheck
  toggleView = (id) => {
    const updatedContacts = this.state.contacts.map(contact =>
      contact.id === id
        ? { ...contact, viewed: !contact.viewed }
        : contact
    );

    this.setState({ contacts: updatedContacts });
  };

  // Delete contact
  deleteContact = (id) => {
    const filteredContacts = this.state.contacts.filter(
      contact => contact.id !== id
    );

    this.setState({ contacts: filteredContacts });
  };

  render() {
    const { contacts, name, phone, email } = this.state;

    return (
      <div style={styles.container}>
        <h2>📞 Contact List (Class Component)</h2>

        {/* Add Contact Form */}
        <form onSubmit={this.addContact} style={styles.form}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={name}
            onChange={this.handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone"
            value={phone}
            onChange={this.handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={email}
            onChange={this.handleChange}
          />

          <button type="submit">Add Contact</button>
        </form>

        {/* Contact List */}
        {contacts.length === 0 && <p>No contacts added</p>}

        {contacts.map(contact => (
          <div key={contact.id} style={styles.card}>
            <strong>{contact.name}</strong>

            {contact.viewed && (
              <div style={styles.details}>
                <p>📱 {contact.phone}</p>
                <p>📧 {contact.email}</p>
              </div>
            )}

            <div style={styles.buttons}>
              <button onClick={() => this.toggleView(contact.id)}>
                {contact.viewed ? "Uncheck" : "View"}
              </button>

              <button
                onClick={() => this.deleteContact(contact.id)}
                style={styles.deleteBtn}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    );
  }
}

const styles = {
  container: {
    width: "400px",
    margin: "40px auto",
    fontFamily: "Arial"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginBottom: "20px"
  },
  card: {
    border: "1px solid #ccc",
    padding: "10px",
    marginBottom: "10px",
    borderRadius: "5px"
  },
  details: {
    marginTop: "8px"
  },
  buttons: {
    marginTop: "10px",
    display: "flex",
    gap: "10px"
  },
  deleteBtn: {
    backgroundColor: "red",
    color: "white",
    border: "none",
    padding: "5px 10px",
    cursor: "pointer"
  }
};

export default ContactList;
