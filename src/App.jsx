import './App.css'

function App() {
  return (
    <div className="chatbox">
      <h1>ChatBox</h1>
      <p>Welcome!</p>
      <p>Your conversations, all in one place.</p>

      <form>
        <label htmlFor="Yourname">Username</label>
        <input id="Yourname" type="text" required />

        <label htmlFor="password">Password</label>
        <input id="password" type="password" required />

        <button type="button" onClick={() => alert('Login clicked!')}>
  Login
</button>
      </form>
    </div>
  )
}

export default App