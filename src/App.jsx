import React from 'react'

const App = () => {
  return (
    <>
    <div>
      <h1 className='text-center'>Form Validation</h1>
      <div className=' w-full '>
        <form className='w-[300px] px-2 mx-auto bg-white/80 border rounded mt-5 p-2'>
          <p>Full_Name</p>
          <input type="text " placeholder='Enter your name' className='border-1' />
          <p>Address</p>
          <input type="text " placeholder='Enter your address' className='border-1' />
          <p>College Name</p>
          <input type="text " placeholder='Enter your college name' className='border-1' />
          <p>Faculty</p>
          <input type="text " placeholder='Enter your Faculty' className='border-1' /><br />
          <button type='submit' className='bg-green-700 px-5 py-1 cursor-pointer mt-2 text-white rounded'>Submit</button>
        </form>
      </div>
    </div>
    </>
  )
}

export default App