import { Outlet } from 'react-router'

function Home() {
  // const { data } = useFruits()

  return (
    <>
      <div className="Home">
        <h1>Homepage</h1>
      </div>
      {/* Outlet to show either the Home page or Form page */}
      <Outlet></Outlet>
    </>
  )
}

export default Home
