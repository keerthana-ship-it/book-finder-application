import React, { useState } from 'react';
import PropTypes from 'prop-types';

function SearchBar({ onSearch }) {
  const [value, setValue] = useState('');

  function submit(e) {
    e.preventDefault();
    onSearch(value.trim());
  }

  return (
    <form onSubmit={submit} style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
      <input
        aria-label="Search books"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Search by title, author, or ISBN"
        style={{ flex: 1, padding: '8px 10px', fontSize: 16 }}
      />
      <button type="submit" style={{ padding: '8px 12px' }}>
        Search
      </button>
    </form>
  );
}

SearchBar.propTypes = {
  onSearch: PropTypes.func.isRequired,
};

export default SearchBar;