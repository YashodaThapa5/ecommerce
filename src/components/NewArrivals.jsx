import { useQuery } from '@tanstack/react-query'
import axios from 'axios'

const NewArrivals = () => {

  const {data, isLoading, isError, error} = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await axios.get('https://api.escuelajs.co/api/v1/products')
      return response.data
    }
  })

  console.log(data);

  return (
    <div className='bg-blue-50'>
      <div className='container'>
        <h1 className='text-3xl font-bold text-slate-800'>New Arrivals</h1>
      </div>
    </div>
  )
}

export default NewArrivals