import axios from 'axios'

const API_URL = 'https://jsonplaceholder.typicode.com/todos'

export type Todo = {
  id: number
  title: string
  completed: boolean
  userId?: number
}

export const getTodos = async (page: number) => {
  const res = await axios.get(`${API_URL}?_limit=10&_page=${page}`)
  return res.data as Todo[]
}

export const getTodo = async (id: string) => {
  const res = await axios.get(`${API_URL}/${id}`)
  return res.data as Todo
}

export const addTodo = async (title: string) => {
  const res = await axios.post(API_URL, { title, completed: false })
  return res.data as Todo
}

export const updateTodo = async (todo: Todo) => {
  const res = await axios.put(`${API_URL}/${todo.id}`, todo)
  return res.data as Todo
}

export const deleteTodo = async (id: number) => {
  await axios.delete(`${API_URL}/${id}`)
  return id
}
