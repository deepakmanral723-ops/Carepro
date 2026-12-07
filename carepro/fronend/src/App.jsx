

import { useEffect, useState } from 'react'
import { Context } from './components/context'
import { Rout } from './components/routes'
import { Userhead } from './components/userheader'
import { Admin } from './components/adminheader'

function App() {

  const [email, setemail] = useState("")
  const [utype, setuype] = useState("")
  const [userid, setuserid] = useState("")


  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("keyname"))
    if (data) {
      const parts = data.split(".")
      if (parts.length === 3) {
        const payload = parts[1]
        const enc = payload.replace(/-/g, '+').replace(/_/g, '/')
        const str = atob(enc)
        const decode = JSON.parse(str)
        setuserid(decode.id)
        setemail(decode.email)
        setuype(decode.utype)
      }
    }


  }, [])



  return (
    <>
      <div>
        <Context.Provider value={{ userid, setuserid, email, setemail, utype, setuype }}>
          {
            utype === "Admin" ?<Admin></Admin>: <Userhead></Userhead> 
          }
          <Rout></Rout>
        </Context.Provider>
      </div>

    </>
  )
}

export default App
