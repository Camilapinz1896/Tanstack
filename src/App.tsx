import './App.css'
import { useRandom } from './hooks/useRandom';


function App() {

  const { randomQuery } = useRandom(); //Es mejor recibir los datos asi con nombre del variabale cuando hay mas de una query de tanstack en el mismo sitio. Asi cuando acceda a los datos puedo usar el nombre_var.data... .isFetching..., etc

  
  return (
    <>
      {randomQuery.isFetching ? <h1>Cargando</h1> : <h1>Numero: {randomQuery.data}</h1>}

      {/* <RandomNumber/> SI tiene el mismo ID pues va a devovler el mismo dato */}

      <div>{JSON.stringify(randomQuery.error)}</div>

      <button disabled={randomQuery.isLoading} onClick={()=> randomQuery.refetch()}>
        Nuevo número
      </button>
    </>
  )
}

export default App
