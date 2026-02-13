import React, { Component } from "react";

class bookmanager extends Component {
  constructor(props) {
    super(props);

    this.state = {
      books: [],
      title: "",
      author: "",
      search: ""
    };
  }

  // Handle input change
  handleChange = (e) => {
    this.setState({
      [e.target.name]: e.target.value
    });
  };

  // Add book
  addBook = (e) => {
    e.preventDefault();

    const { title, author, books } = this.state;

    if (!title || !author) {
      alert("Please enter both title and author");
      return;
    }

    const newBook = {
      id: Date.now(),
      title,
      author
    };

    this.setState({
      books: [...books, newBook],
      title: "",
      author: ""
    });
  };

  render() {
    const { books, title, author, search } = this.state;

    // Filter books by search (title or author)
    const filteredBooks = books.filter(
      (book) =>
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase())
    );

    return (
      <div style={styles.container}>
        <h2>📚 Book Management</h2>

        {/* Add Book Form */}
        <form onSubmit={this.addBook} style={styles.form}>
          <input
            type="text"
            name="title"
            placeholder="Book Title"
            value={title}
            onChange={this.handleChange}
          />

          <input
            type="text"
            name="author"
            placeholder="Author Name"
            value={author}
            onChange={this.handleChange}
          />

          <button type="submit">Add Book</button>
        </form>

        {/* Search */}
        <input
          type="text"
          name="search"
          placeholder="Search by title or author"
          value={search}
          onChange={this.handleChange}
          style={styles.search}
        />

        {/* Book List */}
        {filteredBooks.length === 0 && <p>No matching books found</p>}

        {filteredBooks.map((book) => (
          <div key={book.id} style={styles.card}>
            <strong>{book.title}</strong>
            <p>✍️ {book.author}</p>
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
    marginBottom: "15px"
  },
  search: {
    marginBottom: "15px",
    padding: "6px"
  },
  card: {
    border: "1px solid #ccc",
    padding: "10px",
    marginBottom: "8px",
    borderRadius: "5px"
  }
};

export default bookmanager;
