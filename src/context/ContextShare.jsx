import React, { createContext } from 'react'
import { useState } from 'react'
//create a context for searching
export const SearchContext=createContext("")
function ContextShare({children}) {
    const [searchKey,setSearchKey]=useState("")
  return (
   <SearchContext.Provider value={{searchKey,setSearchKey}}>
    {children}
   </SearchContext.Provider>
  )
}

export default ContextShare
