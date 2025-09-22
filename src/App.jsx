import { Suspense } from "react"
import Bottles from "./component/Bottles"


function App() {
  const bottlePromise = fetch('bottles.json').then(res=>res.json());

  return (
    <>
      <h1 className="text-5xl font-bold text-blue-900 text-center">Buy Awesome Water Bottle</h1>
      <hr className="h-1 mx-auto bg-gray-300 mt-2 border-none w-8/12" />

      <Suspense fallback={<h3 className="text-red-600 font-semibold ">Bottles are loading....</h3>}>
        <Bottles bottlePromise={bottlePromise}></Bottles>
      </Suspense>
    </>
  )
}

export default App
