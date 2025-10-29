import React from 'react';
import PropTypes from 'prop-types';
import { Card } from '../App.styles';

function BookCard({ book }) {
  const info = book.volumeInfo || {};
  const thumbnail = info.imageLinks && info.imageLinks.thumbnail;

  return (
    <Card>
      {thumbnail && (
        // eslint-disable-next-line jsx-a11y/img-redundant-alt
        <img src={thumbnail} alt={`${info.title} cover`} style={{ width: '100%', height: 'auto', marginBottom: 8 }} />
      )}
      <h3 style={{ fontSize: 16, margin: '6px 0' }}>{info.title}</h3>
      {info.authors && <div style={{ fontSize: 14, color: '#555' }}>{info.authors.join(', ')}</div>}
      {info.publishedDate && <div style={{ fontSize: 12, color: '#888', marginTop: 8 }}>{info.publishedDate}</div>}
      {info.description && (
        <p style={{ fontSize: 13, color: '#333', marginTop: 8, maxHeight: 72, overflow: 'hidden' }}>{info.description}</p>
      )}
    </Card>
  );
}

BookCard.propTypes = {
  book: PropTypes.object.isRequired,
};

export default BookCard;