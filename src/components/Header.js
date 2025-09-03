import {Link} from 'react-router-dom'
import {useState} from 'react'

const Header = () => {
  const [search, setSearch] = useState('')
  const changeSearch = e => {
    setSearch(e.target.value)
  }

  const handleSearch = () => {}
  return (
    <div>
      <div>
        <h1>movieDB</h1>
      </div>
      <ul>
        <Link to="/">
          <li>popular</li>
        </Link>
        <Link to="/search">
          <li>Search</li>
        </Link>
        <Link to="/top">
          <li>Top Rated</li>
        </Link>
        <Link to="/upcoming">
          <li>upcoming</li>
        </Link>
      </ul>
      <input
        type="text"
        onChange={changeSearch}
        value={search}
        placeholder="enter the search text"
      />
      <button onChange={handleSearch}>Search</button>
    </div>
  )
}
export default Header
