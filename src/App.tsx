import './App.css'
import Home from './components/home'
import Footer from './components/layout/footer'
import Header from './components/layout/header'


function App() {

  return (
    <>
      <main className="min-h-screen flex flex-col">
        <Header />
        <Home />
        <Footer />
      </main>
    </>
  )
}

export default App
