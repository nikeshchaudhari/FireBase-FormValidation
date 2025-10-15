import React from 'react'

const App = () => {
  return (
    <div>
      <form>
        <label htmlFor="name">Name : </label>
        <input type="text" id='name' placeholder='Enter Your Name ' /><br /><br />
        <label htmlFor="age">Age  : </label>
        <input type="text" id='age' placeholder='Enter Your Age' />
      </form>
    </div>
  )
}

export default App