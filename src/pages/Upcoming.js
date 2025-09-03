import {Component} from 'react'
import {Link} from 'react-router-dom'
import Loader from 'react-loader-spinner'

import Header from '../components/Header'

class Upcoming extends Component {
  state = {isLoading: true}

  componentDidMount = () => {
    this.fetchData()
  }

  fetchData = async () => {
    const API_KEY = '22291b76a4c6bd138603117d16d323a5'
    const api = `https://api.themoviedb.org/3/movie/upcoming?api_key=${API_KEY}&language=en-US&page=1`
    const res = await fetch(api)
    const data = await res.json()
    const {results} = data
    console.log(data)
    this.setState({isLoading: false, data: results})
  }

  renderList = () => {
    const {data} = this.state
    return (
      <ul>
        {data.map(x => (
          <li key={x.id}>
            <h2>{x.title}</h2>
            <img src={x.backdrop_path} alt="backdrop" />
            <img src={x.poster_path} alt="poster" />
            <p>{x.vote_average}</p>
            <Link to={`/movies/${x.id}`}>
              <button>View Details</button>
            </Link>
          </li>
        ))}
      </ul>
    )
  }

  renderLoader = () => (
    <div>
      <Loader type="TailSpin" height={30} width={30} />
    </div>
  )

  render() {
    const {isLoading} = this.state
    return (
      <>
        <Header />
        {isLoading ? this.renderLoader() : this.renderList()}
      </>
    )
  }
}

export default Upcoming
