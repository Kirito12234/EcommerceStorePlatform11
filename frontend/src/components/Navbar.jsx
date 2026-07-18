import {
  ChevronDown,
  Heart,
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  Star,
  Search,
  ShoppingBag,
  ShoppingCart,
  UserRound,
  X,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useCommerce } from '../hooks/useCommerce.jsx'
import { useAuth } from '../hooks/useAuth.jsx'
import { getProtectedNavigation } from '../utils/routes.js'

const navLinkClassName = ({ isActive }) =>
  `text-sm font-medium transition ${
    isActive ? 'text-brand underline underline-offset-4' : 'text-black hover:text-brand'
  }`

const mobileLinkClassName = ({ isActive }) =>
  `block rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-brand-soft text-brand' : 'text-black hover:bg-[#f5f5f5] hover:text-brand'
  }`

function Navbar() {
  const { isAuthenticated, isSeller, logout, user } = useAuth()
  const isAdmin = user?.role === 'admin'
  const { cartCount, wishlistCount } = useCommerce()
  const navigate = useNavigate()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isNavOpen, setIsNavOpen] = useState(false)
  const menuRef = useRef(null)
  const userInitial = user?.name?.trim()?.charAt(0)?.toLowerCase() ?? 'u'

  const dashboardNavigation = getProtectedNavigation({
    actionKey: 'dashboard',
    isAuthenticated,
    label: 'Dashboard',
    authenticatedState: { title: 'Dashboard' },
  })
  const wishlistNavigation = getProtectedNavigation({
    actionKey: 'wishlist',
    isAuthenticated,
    label: 'Wishlist',
  })
  const cartNavigation = getProtectedNavigation({
    actionKey: 'cart',
    isAuthenticated,
    label: 'Cart',
  })

  const handleLogout = () => {
    setIsMenuOpen(false)
    setIsNavOpen(false)
    logout()
    navigate('/', { replace: true })
  }

  // Close the account dropdown when clicking outside of it.
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (!menuRef.current?.contains(event.target)) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutsideClick)
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick)
    }
  }, [])

  const primaryLinks = [
    { to: '/', label: 'Home' },
    { to: '/contact', label: 'Contact' },
    { to: '/about', label: 'About' },
  ]

  const accountMenuItems = [
    { actionKey: 'account', label: 'Manage My Account', icon: UserRound },
    { actionKey: 'orders', label: 'My Order', icon: Package },
    { actionKey: 'cancellations', label: 'My Cancellations', icon: LayoutDashboard },
    { actionKey: 'reviews', label: 'My Reviews', icon: Star },
  ]

  const closeNav = () => setIsNavOpen(false)

  const searchField = (
    <div className="flex w-full items-center justify-between gap-3 bg-[#f5f5f5] px-3 py-2">
      <input
        className="w-full bg-transparent text-xs text-black outline-none placeholder:text-black/40"
        placeholder="What are you looking for?"
        type="text"
      />
      <Search className="h-4 w-4 text-black" aria-hidden="true" />
    </div>
  )

  return (
    <header className="border-b border-black/10 bg-white">
      <div className="bg-black text-white">
        <div className="mx-auto flex max-w-[1170px] items-center justify-between gap-4 px-4 py-3 text-[10px] sm:text-xs">
          <p className="flex-1 text-center text-white/90">
            Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{' '}
            <Link className="font-semibold underline underline-offset-2" to="/">
              ShopNow
            </Link>
          </p>
          <div className="hidden items-center gap-1 text-white/90 sm:flex">
            <span>English</span>
            <ChevronDown className="h-3 w-3" aria-hidden="true" />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1170px] px-4">
        {/* Main bar: logo (left) | search (center) | icons + profile (right) */}
        <div className="flex items-center justify-between gap-4 py-5">
          <div className="flex items-center gap-2">
            <button
              aria-expanded={isNavOpen}
              aria-label={isNavOpen ? 'Close menu' : 'Open menu'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md text-black transition hover:text-brand md:hidden"
              onClick={() => setIsNavOpen((current) => !current)}
              type="button"
            >
              {isNavOpen ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
            </button>

            <Link className="flex items-center gap-3 text-2xl font-semibold tracking-wide text-black" to="/">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white">
                <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              </span>
              <span>Exclusive</span>
            </Link>
          </div>

          {/* Search bar - centered on desktop, moves into the mobile menu below md */}
          <div className="hidden flex-1 justify-center px-4 md:flex">
            <div className="w-full max-w-[420px]">{searchField}</div>
          </div>

          {/* Right cluster: wishlist, cart, login/profile */}
          <div className="flex items-center gap-3 sm:gap-4">
            <Link
              aria-label="Wishlist"
              className="relative inline-flex h-11 w-11 items-center justify-center text-black transition hover:text-brand"
              state={wishlistNavigation.state}
              to={wishlistNavigation.to}
            >
              <Heart className="h-5 w-5" aria-hidden="true" />
              {wishlistCount > 0 ? (
                <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-medium text-white">
                  {wishlistCount}
                </span>
              ) : null}
            </Link>
            <Link
              aria-label="Cart"
              className="relative inline-flex h-11 w-11 items-center justify-center text-black transition hover:text-brand"
              state={cartNavigation.state}
              to={cartNavigation.to}
            >
              <ShoppingCart className="h-5 w-5" aria-hidden="true" />
              {cartCount > 0 ? (
                <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-brand px-1 text-[10px] font-medium text-white">
                  {cartCount}
                </span>
              ) : null}
            </Link>

            {isAuthenticated ? (
              <div className="relative" ref={menuRef}>
                <button
                  aria-label="Account menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-brand text-white transition hover:bg-brand-dark"
                  onClick={() => setIsMenuOpen((currentState) => !currentState)}
                  type="button"
                >
                  <span className="text-sm font-semibold">{userInitial}</span>
                </button>

                {isMenuOpen ? (
                  <div className="absolute right-0 top-11 z-50 w-[224px] bg-[#3c3142]/90 p-4 text-white shadow-panel backdrop-blur">
                    <div className="space-y-1">
                      {accountMenuItems.map((item) => {
                        const Icon = item.icon
                        const navigation = getProtectedNavigation({
                          actionKey: item.actionKey,
                          isAuthenticated,
                          label: item.label,
                          authenticatedState: { title: item.label },
                        })

                        return (
                          <Link
                            className="flex items-center gap-3 px-2 py-2 text-sm text-white/90 transition hover:text-white"
                            key={item.actionKey}
                            onClick={() => setIsMenuOpen(false)}
                            state={navigation.state}
                            to={navigation.to}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                            <span>{item.label}</span>
                          </Link>
                        )
                      })}

                      <button
                        className="flex w-full items-center gap-3 px-2 py-2 text-left text-sm text-white/90 transition hover:text-white"
                        onClick={handleLogout}
                        type="button"
                      >
                        <LogOut className="h-4 w-4" aria-hidden="true" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>
            ) : (
              <Link
                className="hidden items-center rounded-md bg-brand px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-dark sm:inline-flex"
                to="/login"
              >
                Login
              </Link>
            )}
          </div>
        </div>

        {/* Desktop primary navigation row */}
        <nav className="hidden items-center justify-center gap-8 pb-4 md:flex">
          {primaryLinks.map((link) => (
            <NavLink className={navLinkClassName} key={link.to} to={link.to}>
              {link.label}
            </NavLink>
          ))}
          {isSeller ? (
            <>
              <NavLink className={navLinkClassName} state={dashboardNavigation.state} to={dashboardNavigation.to}>
                Dashboard
              </NavLink>
              <NavLink className={navLinkClassName} to="/manage-orders">
                Manage Orders
              </NavLink>
            </>
          ) : !isAuthenticated ? (
            <NavLink className={navLinkClassName} to="/signup">
              Sign Up
            </NavLink>
          ) : null}
          {isAdmin ? (
            <NavLink className={navLinkClassName} to="/admin">
              Admin
            </NavLink>
          ) : null}
        </nav>
      </div>

      {/* Mobile slide-down menu (below 768px) */}
      <div
        className={`overflow-hidden border-t border-black/10 bg-white transition-all duration-300 ease-in-out md:hidden ${
          isNavOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="mx-auto max-w-[1170px] space-y-4 px-4 py-4">
          {searchField}

          <nav className="space-y-1">
            {primaryLinks.map((link) => (
              <NavLink className={mobileLinkClassName} key={link.to} onClick={closeNav} to={link.to}>
                {link.label}
              </NavLink>
            ))}

            {isSeller ? (
              <>
                <NavLink
                  className={mobileLinkClassName}
                  onClick={closeNav}
                  state={dashboardNavigation.state}
                  to={dashboardNavigation.to}
                >
                  Dashboard
                </NavLink>
                <NavLink className={mobileLinkClassName} onClick={closeNav} to="/manage-orders">
                  Manage Orders
                </NavLink>
              </>
            ) : null}

            {isAdmin ? (
              <NavLink className={mobileLinkClassName} onClick={closeNav} to="/admin">
                Admin
              </NavLink>
            ) : null}

            {isAuthenticated ? (
              <>
                {accountMenuItems.map((item) => {
                  const navigation = getProtectedNavigation({
                    actionKey: item.actionKey,
                    isAuthenticated,
                    label: item.label,
                    authenticatedState: { title: item.label },
                  })

                  return (
                    <NavLink
                      className={mobileLinkClassName}
                      key={item.actionKey}
                      onClick={closeNav}
                      state={navigation.state}
                      to={navigation.to}
                    >
                      {item.label}
                    </NavLink>
                  )
                })}
                <button
                  className="block w-full rounded-md px-3 py-2 text-left text-sm font-medium text-black transition hover:bg-[#f5f5f5] hover:text-brand"
                  onClick={handleLogout}
                  type="button"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <NavLink className={mobileLinkClassName} onClick={closeNav} to="/login">
                  Login
                </NavLink>
                <NavLink className={mobileLinkClassName} onClick={closeNav} to="/signup">
                  Sign Up
                </NavLink>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Navbar
