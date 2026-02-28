import axios from 'axios'
import React, { useState } from 'react'




const Form = () => {

  const [header, setHeader] = useState("")
  const [email, setEmail] = useState("")

  const handleSubmit = (e) => { 
    e.preventDefault()
    try {
      const data= {
        header,
        content: email
      }
      console.log(data);
      axios.post('http://127.0.0.1:3000/tasks/insert',data)
      
      setHeader("")
      setEmail("")
    } catch (error) {
      console.log('Server Issue');
      
    }
    
  }

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow">
            <div className="card-header text-center bg-primary text-white">
              <h4>Registration Form</h4>
            </div>

            <div className="card-body">
              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <label className="form-label">Header</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter your header"
                    value={header}
                    onChange={(e) => setHeader(e.target.value)}
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Email Content</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Enter content"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="d-grid">
                  <button type="submit" className="btn btn-primary">
                    Submit
                  </button>
                </div>

              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Form