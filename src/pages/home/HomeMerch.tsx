import React from 'react';
import { Link } from 'react-router-dom';
import { storeSummary } from '../merch/merchData';
import './HomeMerch.css';

// A strip pointing to the merch shop.
function HomeMerch() {
  return (
    <div className='home-merch'>
      <div>
        <h2>Merch</h2>
        <p>{storeSummary()}</p>
      </div>
      <Link to='/merch' className='home-button home-button--primary'>Shop merch</Link>
    </div>
  );
}

export default HomeMerch;
