import { Route, Routes } from 'react-router-dom'
import Home from './component/view/home/home.jsx'
import Tours from './component/view/tours/index.jsx'
import AboutUs from './component/view/aboutus/index.jsx'
import Layout from './component/layout/index.jsx'
import OurStyle from './component/ourstyle/index.jsx'
import PrivateTour from './component/view/privatetours/privatetour.jsx'

function App() {
  return (
    <Layout>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/tours" element={<Tours/>}></Route>
      <Route path="/about" element={<AboutUs />}></Route>
      <Route path="/ourstyle" element={<OurStyle />}></Route>
      <Route path='/privatetours' element={<PrivateTour/>}></Route>
    </Routes>
    </Layout>
  )
}

export default App
