"use client";

import React from "react";

const books = [
  { id: 1, title: "Buch 1", author: "Autor 1" },
  { id: 2, title: "Buch 2", author: "Autor 2" },
];

const BookList = () => {
  return (
    <section className="container mt-5">
      <div className="row">
        {books.map((book) => (
          <div key={book.id} className="col-md-4 mb-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">{book.title}</h5>
                <p className="card-text">{book.author}</p>
                <button
                  className="btn btn-outline-primary me-2"
                  onClick={() => console.log("Favorite clicked")}
                >
                  ❤️
                </button>
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => console.log("QR code clicked")}
                >
                  QR
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BookList;
