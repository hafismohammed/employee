async function getdata() {
  try {
    const response = await fetch('http://localhost:3000/employees')
    const data = await response.json()
    console.log(data)
  } catch (error) {
    console.log(error)
  }
  
}
getdata()