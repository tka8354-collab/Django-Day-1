import { useEffect, useState } from 'react'
import axios from 'axios'

import './App.css'

import { Table } from 'react-bootstrap'

function App() {

  const [stdinfo, setstdinfo] = useState([])
  // console.log(stdinfo)
  

  async function viewallstd() {

    const std = await axios.get('http://127.0.0.1:8000/app/getall/')
    setstdinfo(std.data)
  }

  useEffect(() => {
    viewallstd()
  }, [])

  return (
    <div>
      <h2>View all page</h2>
      <Table>
        <thead>
          <tr>
            <th>Std Id</th>
            <th>Std name</th>
            <th>Std email</th>
          </tr>
        </thead>
        <tbody>
          {
            stdinfo.map((s) => (

              <tr key={s.sid}>
                <td>{s.sid}</td>
                <td>{s.sname}</td>
                <td>{s.email}</td>
              </tr>

            ))
          }
        </tbody>

      </Table>
    </div>
  );
}

export default App
