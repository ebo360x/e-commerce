export const API_URL = 'https://fakestoreapi.com'

let productsPromise = null

export function getProducts() {
  if (!productsPromise) {
    productsPromise = fetch(`${API_URL}/products`)
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`)
        return res.json()
      })
      .catch((err) => {
        productsPromise = null
        throw err
      })
  }
  return productsPromise
}

export async function login(username, password) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  })
  if (!res.ok) throw new Error('Username or password is incorrect')
  return res.json()
}
