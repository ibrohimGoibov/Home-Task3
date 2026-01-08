"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

type User = {
  id: number
  name: string
  age: number
  status: boolean
}

export default function About() {
  const [data, setData] = useState<User[]>([
    { id: 1, name: "Ali", age: 20, status: true },
    { id: 2, name: "Alijon", age: 22, status: false }
  ])

  const [newName, setNewName] = useState("")
  const [newAge, setNewAge] = useState("")
  const [editId, setEditId] = useState<number | null>(null)
  const [editName, setEditName] = useState("")
  const [editAge, setEditAge] = useState("")
  const [infoUser, setInfoUser] = useState<User | null>(null)
  const [open, setOpen] = useState(false)

  const deleteUser = (id: number) => {
    setData(data.filter(e => e.id !== id))
  }

  const startEdit = (user: User) => {
    setEditId(user.id)
    setEditName(user.name)
    setEditAge(String(user.age))
  }

  const addUser = () => {
    if (!newName || !newAge) return
    setData([...data, { id: Date.now(), name: newName, age: Number(newAge), status: false }])
    setNewName("")
    setNewAge("")
  }

  const saveEdit = (id: number) => {
    setData(data.map(e => e.id === id ? { ...e, name: editName, age: Number(editAge) } : e))
    setEditId(null)
    setEditName("")
    setEditAge("")
  }

  const openInfo = (user: User) => {
    setInfoUser(user)
    setOpen(true)
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 dark:bg-gray-900/70 border-b">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold tracking-tight">User Dashboard</h1>
          <AnimatedThemeToggler />
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-6">
        <div className="flex flex-wrap gap-4 bg-white dark:bg-gray-900 p-5 rounded-2xl shadow">
          <input
            className="flex-1 min-w-[200px] px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 outline-none"
            placeholder="Name"
            value={newName}
            onChange={e => setNewName(e.target.value)}
          />
          <input
            className="flex-1 min-w-[120px] px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 outline-none"
            placeholder="Age"
            value={newAge}
            onChange={e => setNewAge(e.target.value)}
          />
          <button
            onClick={addUser}
            className="px-6 py-2 rounded-xl bg-black text-white dark:bg-white dark:text-black font-medium"
          >
            Add User
          </button>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map(e => (
            <div key={e.id} className="bg-white dark:bg-gray-900 rounded-2xl p-5 shadow flex flex-col gap-3">
              {editId === e.id ? (
                <>
                  <input value={editName} onChange={ev => setEditName(ev.target.value)} className="px-3 py-2 rounded bg-gray-100 dark:bg-gray-800" />
                  <input value={editAge} onChange={ev => setEditAge(ev.target.value)} className="px-3 py-2 rounded bg-gray-100 dark:bg-gray-800" />
                  <Button onClick={() => saveEdit(e.id)}>Save</Button>
                </>
              ) : (
                <>
                  <div>
                    <h2 className="text-lg font-semibold">{e.name}</h2>
                    <p className="text-sm opacity-70">Age: {e.age}</p>
                  </div>
                  <div className="flex gap-2 mt-auto">
                    <Button variant="outline" onClick={() => startEdit(e)}>Edit</Button>
                    <Button variant="destructive" onClick={() => deleteUser(e.id)}>Delete</Button>
                    <Button onClick={() => openInfo(e)}>Info</Button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[400px] rounded-2xl">
          <DialogHeader>
            <DialogTitle>User Info</DialogTitle>
          </DialogHeader>
          {infoUser && (
            <div className="space-y-2">
              <p>Name: {infoUser.name}</p>
              <p>Age: {infoUser.age}</p>
              <p>Status: {infoUser.status ? "Active" : "Inactive"}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
