import React from 'react';

const SearchBar = ({ onChange }) => {
    return (
        <div className="search-bar">
            <input
                type="text"
                placeholder="Search currrency..."
                onChange={onChange}
            />
        </div>
    );
};
export default SearchBar;
