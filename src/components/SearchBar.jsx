import React, { useState, useEffect } from 'react';
import { MdSearch } from 'react-icons/md';
import { useDebounce } from '../hooks/useDebounce';

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedTerm = useDebounce(searchTerm, 300);

  useEffect(() => {
    onSearch(debouncedTerm);
  }, [debouncedTerm, onSearch]);

  return (
    <div className="search-bar">
      <MdSearch className="search-icon" />
      <input 
        type="text" 
        placeholder="Search transactions by title or notes..." 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
