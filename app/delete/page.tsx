'use client'

import React, { useState } from 'react'
import { api } from '../services/api'
import Link from 'next/link'

export default function DeleteUser() {
  const [userId, setUserId] = useState('')
  const [user, setUser] = useState<any | null>(null)
  const [loading, setLoading] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showConfirm, setShowConfirm] = useState(false)

  const handleFetchUser = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setUser(null)
    setShowConfirm(false)

    if (!userId.trim()) {
      setError('Please enter a user ID')
      return
    }

    setLoading(true)
    try {
      const res = await api.get(`/${userId}`)
      setUser(res.data)
    } catch (err: any) {
      setError(err.response?.data?.message || 'User not found')
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteUser = async () => {
    setDeleting(true)
    setError('')
    try {
      await api.delete(`/${userId}`)
      setSuccess('User deleted successfully!')
      setUser(null)
      setUserId('')
      setShowConfirm(false)
      setTimeout(() => setSuccess(''), 3000)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete user')
    } finally {
      setDeleting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="text-blue-400 hover:text-blue-300 text-sm mb-4 inline-block">
            ← Back to home
          </Link>
          <h1 className="text-4xl font-bold text-white mb-2">Delete User</h1>
          <p className="text-slate-400">Remove a user from the system</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Search Form */}
          <div className="bg-slate-800 rounded-2xl shadow-2xl p-8 border border-slate-700">
            <h2 className="text-xl font-bold text-white mb-6">Find User</h2>

            {error && (
              <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
                {error}
              </div>
            )}

            {success && (
              <div className="mb-4 p-3 bg-green-500/10 border border-green-500/30 rounded-lg text-green-400 text-sm">
                {success}
              </div>
            )}

            <form onSubmit={handleFetchUser} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">User ID</label>
                <input
                  type="number"
                  value={userId}
                  onChange={(e) => setUserId(e.target.value)}
                  placeholder="Enter user ID"
                  className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/50 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {loading ? 'Searching...' : 'Search User'}
              </button>
            </form>
          </div>

          {/* User Details & Delete */}
          {user && (
            <div className="bg-slate-800 rounded-2xl shadow-2xl p-8 border border-slate-700">
              <h2 className="text-xl font-bold text-white mb-6">User Details</h2>

              <div className="space-y-4 mb-8">
                <div className="flex items-center mb-4">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-red-500 to-pink-600 rounded-full">
                    <span className="text-2xl font-bold text-white">
                      {user.name?.charAt(0).toUpperCase() || 'U'}
                    </span>
                  </div>
                  <div className="ml-4">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide">ID</p>
                    <p className="text-white text-lg font-semibold">{user.id}</p>
                  </div>
                </div>

                <div className="p-3 bg-slate-700/50 rounded-lg border border-slate-600">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Name</label>
                  <p className="text-white text-lg font-semibold mt-1">{user.name || 'N/A'}</p>
                </div>

                <div className="p-3 bg-slate-700/50 rounded-lg border border-slate-600">
                  <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Email</label>
                  <p className="text-white text-lg font-semibold mt-1 break-all">{user.email || 'N/A'}</p>
                </div>

                {user.url && (
                  <div className="p-3 bg-slate-700/50 rounded-lg border border-slate-600">
                    <label className="text-xs font-semibold text-slate-400 uppercase tracking-wide">Website</label>
                    <p className="text-white text-lg font-semibold mt-1 break-all">{user.url}</p>
                  </div>
                )}
              </div>

              {!showConfirm ? (
                <button
                  onClick={() => setShowConfirm(true)}
                  className="w-full py-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-lg hover:from-red-600 hover:to-red-700 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/50"
                >
                  Delete User
                </button>
              ) : (
                <div className="space-y-3">
                  <p className="text-yellow-400 text-sm p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                    ⚠️ Are you sure? This action cannot be undone.
                  </p>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setShowConfirm(false)}
                      disabled={deleting}
                      className="py-3 bg-gradient-to-r from-slate-600 to-slate-700 text-white font-semibold rounded-lg hover:from-slate-700 hover:to-slate-800 transition-all duration-300 disabled:opacity-70"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleDeleteUser}
                      disabled={deleting}
                      className="py-3 bg-gradient-to-r from-red-600 to-red-700 text-white font-semibold rounded-lg hover:from-red-700 hover:to-red-800 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {deleting ? 'Deleting...' : 'Confirm Delete'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Add User Card */}
        <div className="mt-8 bg-slate-800 rounded-2xl shadow-2xl p-8 border border-slate-700">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white mb-2">Want to add a new user?</h2>
              <p className="text-slate-400">Create a new account in the system</p>
            </div>
            <Link
              href="/register"
              className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/50 whitespace-nowrap"
            >
              Add User
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
