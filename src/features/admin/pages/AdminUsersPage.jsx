import { useState } from 'react'
import { Seo } from '@/components/seo'
import { Button, EmptyState, LoadingState, PhoneNumber } from '@/components/ui'
import { AdminLayout, AdminTopBar, AdminSideMenu, MobileHeader } from '@/components/layout'
import { useAdminUsers, useUpdateUserStatusMutation } from '@/hooks/api'
import { getApiErrorMessage } from '@/utils'

export const AdminUsersPage = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const [actionError, setActionError] = useState('')
    const { data: users = [], isLoading, isError, error } = useAdminUsers()
    const statusMutation = useUpdateUserStatusMutation()

    const toggleStatus = async (user) => {
        const next = user.status === 'suspended' ? 'active' : 'suspended'
        setActionError('')
        try {
            await statusMutation.mutateAsync({ id: user.id, status: next })
        } catch (err) {
            setActionError(getApiErrorMessage(err))
        }
    }

    return (
        <>
            <Seo title="إدارة المستخدمين | سرجة" path="/admin/users" noindex />
            <AdminSideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
            <MobileHeader onMenuOpen={() => setMenuOpen(true)} showLogin={false} admin />
            <AdminLayout>
                <AdminTopBar title="إدارة المستخدمين" />
                <h1 className="mb-5 text-start text-2xl font-bold text-dark lg:hidden">
                    إدارة المستخدمين
                </h1>

                {actionError && (
                    <p className="mb-4 text-sm text-danger" role="alert">
                        {actionError}
                    </p>
                )}

                {isLoading ? (
                    <LoadingState fullSection />
                ) : isError ? (
                    <p className="py-8 text-sm text-danger">{getApiErrorMessage(error)}</p>
                ) : users.length === 0 ? (
                    <EmptyState title="لا يوجد مستخدمون" description="لم يتم تسجيل مستخدمين بعد." />
                ) : (
                    <ul className="space-y-3">
                        {users.map((user) => (
                            <li
                                key={user.id}
                                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-gold-border/50 bg-white px-4 py-3"
                            >
                                <div className="text-start">
                                    <p className="font-bold text-dark">
                                        {[user.firstName, user.middleName, user.lastName]
                                            .filter(Boolean)
                                            .join(' ') || 'مستخدم'}
                                    </p>
                                    {user.phone && (
                                        <PhoneNumber className="text-sm text-muted">
                                            {user.phone}
                                        </PhoneNumber>
                                    )}
                                    <p className="text-xs text-muted">
                                        {user.role} · {user.status}
                                    </p>
                                </div>
                                {user.role !== 'admin' && (
                                    <Button
                                        size="sm"
                                        variant={user.status === 'suspended' ? 'success' : 'danger'}
                                        loading={
                                            statusMutation.isPending &&
                                            statusMutation.variables?.id === user.id
                                        }
                                        onClick={() => toggleStatus(user)}
                                    >
                                        {user.status === 'suspended' ? 'تفعيل' : 'إيقاف'}
                                    </Button>
                                )}
                            </li>
                        ))}
                    </ul>
                )}
            </AdminLayout>
        </>
    )
}
