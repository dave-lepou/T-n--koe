import { Outlet, Link } from 'react-router'

function Home() {
  return (
    <>
      <header className="Home">
        <h1>Tēnā Koe Aotearoa!</h1>
        <p className="homeTag">say thank you to someone today</p>
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/createMessage">Say Tēnā koe to someone</Link>
            </li>
          </ul>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </>
  )
}

export default Home
