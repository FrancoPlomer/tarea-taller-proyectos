import { Link, Route, Routes } from 'react-router-dom';

import { Header } from './layouts';

import { Login, Register, Reserve } from './views';
function App() {
  
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reserve" element={<Reserve />} />
      </Routes>
    </>
  )
}

export default App
