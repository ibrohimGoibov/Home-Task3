"use client"
import axios from "axios"
import Link from "next/link"
import { useEffect, useState } from "react"

const URL = "http://localhost:3000/data"

type User = {
  id: number
  name: string
  age: string
  status: boolean
}

export default function Home() {
  const [data, setData] = useState<User[]>([])
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [editId, setEditId] = useState<number | null>(null)

  const getTodo = async () => {
    try {
        const res = await axios.get(URL)
        setData(res.data)
    } catch (error) {
        console.error(error);
    }
  }

  const deleteTodo = async (id: number) => {
    try {
        await axios.delete(`${URL}/${id}`)
        getTodo()
    } catch (error) {
        console.error(error);
    }
  }

  const addTodo = async () => {
    try {
        await axios.post(URL, {
        name,
        age,
        id: Date.now(),
          status: false
        })
        setName("")
        setAge("")
        getTodo()
    } catch (error) {
        console.error(error);
    }
  }

  const startEdit = (user: User) => {
    setEditId(user.id)
    setName(user.name)
    setAge(user.age)
  }

  const editTodo = async () => {
    if (editId === null) return

    await axios.put(`${URL}/${editId}`, {
      id: editId,
      name,
      age,
      status: false
    })

    setEditId(null)
    setName("")
    setAge("")
    getTodo()
  }

  useEffect(() => {
    getTodo()
  }, [])

  return (
    <div>
      <input value={name} placeholder="Name" onChange={e => setName(e.target.value)} />
      <input value={age} placeholder="Age" onChange={e => setAge(e.target.value)} />
      {editId === null ? (
        <button onClick={addTodo}>Add</button>
      ) : (
        <button onClick={editTodo}>Save</button>
      )}

      {data.map(e => (
        <div key={e.id}>
          <h1>{e.name}</h1>
          <button onClick={() => deleteTodo(e.id)}>Delete</button>
          <button onClick={() => startEdit(e)}>Edit</button>
          <Link href={`/byId/${e.id}`}>Info</Link>
        </div>
      ))}
    </div>
  )
}
