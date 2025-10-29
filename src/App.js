import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import BookList from './components/BookList';
import { AppContainer, Header } from './App.styles';

function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSearch(query) {
    if (!query) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}`
      );
      const data = await res.json();
      setBooks(data.items || []);
    } catch (err) {
      setError('Failed to fetch books.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppContainer>
      <Header>Book Finder</Header>
      <SearchBar onSearch={handleSearch} />
      {error && <div style={{ color: 'red' }}>{error}</div>}
      <BookList books={books} loading={loading} />
    </AppContainer>
  );
}

export default App;