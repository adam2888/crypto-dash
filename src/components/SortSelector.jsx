const SortSelector = ({sortBy,onSortChange}) => {
  return (
    <div className="controls">
      <label htmlFor="sort">Sort By:</label>
      <select id="sort" value={sortBy} onChange={(e) => onSortChange(e.target.value)}>
        <option value="market_cap_desc">Market Cap (High To Low)</option>
        <option value="market_cap_asc">Market Cap (Low to High)</option>
        <option value="name_asc">Name (A-Z)</option>
        <option value="name_desc">Name(Z-A)</option>
        <option value="change_desc">24 hr Change (High To Low)</option>
        <option value="change_asc">24 hr Change (Low to High)</option>
      </select>
    </div>
    );
}
 
export default SortSelector;