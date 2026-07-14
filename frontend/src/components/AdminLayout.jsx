import { Link } from 'react-router-dom'
import AdminSidebar from './AdminSidebar.jsx'
import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx'

function AdminLayout({ title, breadcrumb, children }) {
  return (
    <div className="min-h-screen bg-[#fafafa] text-black">
      <Navbar />

      <main className="mx-auto max-w-[1170px] px-4 pb-20 pt-10">
        <div className="text-sm text-black/60">
          <Link className="hover:text-black" to="/">
            Home
          </Link>{' '}
          /{' '}
          <Link className="hover:text-black" to="/admin">
            Admin
          </Link>
          {breadcrumb ? (
            <>
              {' '}
              / <span className="text-black">{breadcrumb}</span>
            </>
          ) : null}
        </div>

        {title ? <h1 className="mt-6 text-3xl font-semibold sm:text-4xl">{title}</h1> : null}

        <section className="mt-8 grid gap-8 lg:grid-cols-[220px,1fr]">
          <AdminSidebar />
          <div>{children}</div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default AdminLayout
