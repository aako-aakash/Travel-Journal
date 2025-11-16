import './App.css'
import Header from './Components/Navbar' 
import Entry from './Components/Entry'
import data from './data'
import Footer from './Components/Footer'

function App(){
  
  const entryElements = data.map((entry)=>{
    return (
      <Entry
        key={entry.id}
        entry={entry}
      />
    )
  })

  return(
    <>
      <Header />
      <main >
        {entryElements}
      </main>
      <Footer />
    </>
  )
}

export default App

   