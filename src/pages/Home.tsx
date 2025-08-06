import SearchBar from "@/components/SearchBar"
import GifGrid from "@/components/GifGrid"
import React from "react"

const Home = () => {

    const [query, setQuery] = React.useState ("");
    


  return (
    <div className="w-full max-e-4xl mx-auto text-center space-y-6 p-5">
        <h1 className="text-3xl font-bold">Giffy</h1>
        <SearchBar query={query} setQuery={setQuery}/>
        <GifGrid query={query}/>
    </div>
  )
}

export default Home

