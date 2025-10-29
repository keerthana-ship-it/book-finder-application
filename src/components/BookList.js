import React from 'react';
import PropTypes from 'prop-types';
import BookCard from './BookCard';
import { Grid } from '../App.styles';

function BookList({ books, loading }) {
  if (loading) return <div>Loading...</div>;
  if (!books || books.length === 0) return <div>No results</div>;

  return (
    <Grid>
      {books.map((b) => (
        <BookCard key={b.id} book={b} />
      ))}
    </Grid>
  );
}

BookList.propTypes = {
  books: PropTypes.array,
  loading: PropTypes.bool,
};

export default BookList;