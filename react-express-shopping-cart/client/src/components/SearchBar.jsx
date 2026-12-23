export default function SearchBar({ value, onChange, onSubmit, onClear }) {
  return <form className="search" onSubmit={onSubmit}>
    <input value={value} onChange={e => onChange(e.target.value)} placeholder="Search products, e.g. phone" aria-label="Search products" />
    <button type="submit">Search</button>
    <button type="button" className="secondary" onClick={onClear}>Clear</button>
  </form>;
}