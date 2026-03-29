import { useQuery } from '@tanstack/react-query';
import './App.css'
import { RandomNumber } from './components/RandomNumber';

const getCryptoNumber = async ():Promise<number> => {
  const resp = await fetch(
    "https://www.random.org/integers/?num=1&min=1&max=500&col=1&base=10&format=plain&rnd=new"
  ).then((resp)=> resp.json());

  return Number(resp);
}

/*
isLoading vs isFetching en TanStack Query
La diferencia clave está en cuándo se activan:
isLoading

Es true solo la primera vez que se hace la petición y no hay datos en caché.
Indica que la query está en un estado de carga inicial.
Se vuelve false una vez que los datos llegan por primera vez.

isFetching

Es true cada vez que hay una petición en vuelo, incluyendo recargas en segundo plano, refetches manuales, o cuando la ventana recupera el foco.
Abarca cualquier momento en que la query está haciendo una llamada a la red.
*/

function App() {

  const { 
    isLoading, 
    isFetching,
    data: number, //Aqui data:number. EL useQuery infiere el tipo de dato que devuelve la funciona a llamar (getCryptoNumber)
    error,
    refetch, //Esto se usa para vovler a llamar la peticion cuando se requiera
  } = useQuery({ 
    queryKey: ['randomNumber'], //Nombre con que se identifica esta query
    queryFn: getCryptoNumber,
    staleTime: 1000 * 5,
    refetchOnWindowFocus: false, // SI esto esta en true, cada que cambie de ventana y veulva, se va ahacer un refetch
    //retry: 5, //Hace retries cuanod falla una peticion
    //retryDelay: 1, //Espera esto antes de hacer un retry
    retry: false
  })

  return (
    <>
      {isFetching ? <h1>Cargando</h1> : <h1>Numero: {number}</h1>}

      {/* <RandomNumber/> SI tiene el mismo ID pues va a devovler el mismo dato */}

      <div>{JSON.stringify(error)}</div>

      <button disabled={isLoading} onClick={()=> refetch()}>
        Nuevo número
      </button>
    </>
  )
}

export default App
