import { Outlet } from 'react-router'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

<<<<<<< HEAD
// Layout wraps every page. <Outlet /> is where the matched child route renders.
=======
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
function Layout() {
  return (
    <>
      <Header />
      <main className="container">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}

<<<<<<< HEAD
export default Layout
=======
export default Layout
>>>>>>> 8d22b225de9b84a2ea6291d6f87543285b2e548d
