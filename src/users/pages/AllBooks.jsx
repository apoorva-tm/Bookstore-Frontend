import React, { useState, useEffect, useContext } from 'react'
import Header from '../components/Header'
import { Button, Card } from "flowbite-react";
import PageFooter from '../../components/PageFooter';
import { getAllBookAPI } from '../../services/allAPIs';
import { Link } from 'react-router-dom';
import { SearchContext } from '../../context/ContextShare';

function AllBooks() {
  const {searchKey,setSearchKey}=useContext(SearchContext)
  console.log(searchKey);
  //to hold token
  const [token, setToken] = useState("")
  //to hold all the book details
  const [homeBooks, setHomeBooks] = useState([]) 
  //to hold temporary books data
  const [tempData,setTempData]=useState([])

  const getAllBooks = async (searchKey,token) => {
   console.log("get all books");
   console.log(token);
   //create req header includes token
 const reqHeader = {
        Authorization: `Bearer ${token}`
      }
   
    try {
     //api call
      const result = await getAllBookAPI(searchKey,reqHeader)
      console.log(result);
      setHomeBooks(result.data)
        setTempData(result.data)//assign book details
      
    } catch (err) {
      console.log(err);
    }
  }
const handleFilter = (data) => {
  console.log(data);

  if (data === "No-filter") {
    // Reset to all books
    setHomeBooks(tempData);
  } else {
    const filtered = tempData.filter(
      (item) => item.category.toLowerCase().trim() === data.toLowerCase().trim()
    );
    setHomeBooks(filtered);
  }
};

//to get a token
  useEffect(() => {
   setToken( sessionStorage.getItem("token"))
   
  }, [])
  //call get All Books

  useEffect(() => {
    if (token) {
      getAllBooks(searchKey,token); //send both
    }
  }, [token,searchKey])
  console.log(token); //token assigned...
  

  return (
    <div>
      <Header />
      <h1 className='text-center mt-25 text-4xl font-bold'>Collections</h1>

      <div className='text-center'>
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 ms-100 sm:grid-cols-6">
          <div className="sm:col-span-4">
            <div className="mt-5 mx-20">
              <div className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-indigo-600">
                <div className="shrink-0 text-base text-gray-500 select-none sm:text-sm/6">Search Book Name</div>
                <input
                value={searchKey}
                onChange={e=>setSearchKey(e.target.value)}
                  id="username"
                  name="username"
                  type="text"
                  placeholder="Eg: Alchemist"
                  className="block min-w-0 grow py-1.5 pr-3 pl-1 text-base text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/6"
                />
                <Button className="flex flex-wrap gap-2 !bg-amber-950">Search</Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className='flex mt-20'>
        <div className='w-64 ms-30 mb-8 flex-none'>
          <h1 className='mb-5 font-bold mt-12'>Filters</h1>
          <div>
  <input type="radio" onClick={() => handleFilter("Literary Fiction")} id="Literary Fiction" name="filter" className='mb-4 me-1' />
  <label htmlFor="Literary Fiction">Literary Fiction</label>
</div>
<div>
  <input type="radio" onClick={() => handleFilter("Philosophy")} id="Philosophy" name="filter" className='mb-4 me-1' />
  <label htmlFor="Philosophy">Philosophy</label>
</div>
<div>
  <input type="radio" onClick={() => handleFilter("Thriller")} id="Thriller" name="filter" className='mb-4 me-1' />
  <label htmlFor="Thriller">Thriller</label>
</div>
<div>
  <input type="radio" onClick={() => handleFilter("Romance")} id="Romance" name="filter" className='mb-4 me-1' />
  <label htmlFor="Romance">Romance</label>
</div>
<div>
  <input type="radio" onClick={() => handleFilter("Horror")} id="Horror" name="filter" className='mb-4 me-1' />
  <label htmlFor="Horror">Horror</label>
</div>
<div>
  <input type="radio" onClick={() => handleFilter("Auto/Biography")} id="Auto/Biography" name="filter" className='mb-4 me-1' />
  <label htmlFor="Auto/Biography">Auto/Biography</label>
</div>
<div>
  <input type="radio" onClick={() => handleFilter("Self-Help")} id="Self-Help" name="filter" className='mb-4 me-1' />
  <label htmlFor="Self-Help">Self-Help</label>
</div>
<div>
  <input type="radio" onClick={() => handleFilter("Politics")} id="Politics" name="filter" className='mb-4 me-1' />
  <label htmlFor="Politics">Politics</label>
</div>
<div>
  <input type="radio" onClick={() => handleFilter("No-filter")} id="No-filter" name="filter" className='mb-4 me-1' />
  <label htmlFor="No-filter">No-filter</label>
</div>

        </div>

        <div className="flex flex-wrap justify-evenly">
          {
            homeBooks.length > 0 ?
              homeBooks.map(item => (
                <div className="py-4" hidden={item?.status=='pending' || item?.status=='sold'} >
                 <Link to={`/viewBook/${item._id}`}>
                  <Card className="flex flex-wrap !bg-amber-100 h-100 w-70 p-2 text-center" horizontal>
                    <img src={item.imageUrl} className="h-70 w-80 p-2 object-cover" alt={item.title} />
                    <h5 className="text-2xl text-wrap font-bold tracking-tight text-amber-900">
                      {item.title}
                    </h5>
                    <p className="font-normal text-gray-700 dark:text-gray-400">
                      ₹{item.price}
                    </p>
                  </Card>
                 </Link>
                </div>
              ))
              :<div className='flex justify-center items-center flex-col mx-40'>
                                <img src="https://i.pinimg.com/originals/b4/13/34/b41334a036d6796c281a6e5cbb36e4b5.gif" alt="no image" style={{ width: '200px', height: '200px' }} />
                                <p className='text-red-600 text-2xl'>No Book Purchased Yet</p>
                            </div>


              // <p className='text-lg font-semibold text-red-600'>No books added</p>
          }
        </div>
      </div>

      <div className='mb-15'></div>
      <PageFooter />
    </div>
  )
}

export default AllBooks
