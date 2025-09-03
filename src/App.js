import {Switch, Route} from 'react-router-dom'

import Homepage from './pages/Homepage'
import Top from './pages/Top'
import Upcoming from './pages/Upcoming'
import Single from './pages/Single'
import './App.css'

// write your code here

const App = () => (
  <Switch>
    <Route exact path="/" component={Homepage} />
    <Route exact path="/top-rated" component={Top} />
    <Route exact path="/upcoming" component={Upcoming} />
    <Route exact path="/movies/:id" component={Single} />
  </Switch>
)

export default App
