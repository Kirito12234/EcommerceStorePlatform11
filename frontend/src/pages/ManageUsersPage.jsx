import { useCallback, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import AdminLayout from '../components/AdminLayout.jsx'
import AdminUsersTable from '../components/AdminUsersTable.jsx'
import ConfirmDialog from '../components/ConfirmDialog.jsx'
import { deleteAdminUser, getAdminUsers } from '../api/api.js'

function ManageUsersPage() {
  const [users, setUsers] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [userToDelete, setUserToDelete] = useState(null)
  const [deletingId, setDeletingId] = useState('')

  const loadUsers = useCallback(async () => {
    try {
      const data = await getAdminUsers()
      setUsers(Array.isArray(data) ? data : [])
    } catch {
      setUsers([])
    }
  }, [])

  useEffect(() => {
    let isMounted = true

    const run = async () => {
      try {
        const data = await getAdminUsers()
        if (isMounted) setUsers(Array.isArray(data) ? data : [])
      } catch {
        if (isMounted) setUsers([])
      } finally {
        if (isMounted) setIsLoading(false)
      }
    }

    run()

    return () => {
      isMounted = false
    }
  }, [])

  const handleConfirmDelete = async () => {
    if (!userToDelete) return
    setDeletingId(userToDelete._id)
    try {
      await deleteAdminUser(userToDelete._id)
      toast.success('User deleted.')
      setUserToDelete(null)
      await loadUsers()
    } catch {
      // API client already shows an error toast.
    } finally {
      setDeletingId('')
    }
  }

  return (
    <AdminLayout breadcrumb="Manage Users" title="Manage Users">
      {isLoading ? (
        <p className="text-sm text-black/50">Loading users...</p>
      ) : (
        <AdminUsersTable deletingId={deletingId} onDelete={setUserToDelete} users={users} />
      )}

      <ConfirmDialog
        confirmLabel="Delete User"
        loading={Boolean(deletingId)}
        message={`This permanently removes ${userToDelete?.name || 'this user'} from the platform.`}
        onCancel={() => setUserToDelete(null)}
        onConfirm={handleConfirmDelete}
        open={Boolean(userToDelete)}
        title="Delete user?"
      />
    </AdminLayout>
  )
}

export default ManageUsersPage
