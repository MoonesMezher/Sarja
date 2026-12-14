import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Star } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Seo } from '@/components/seo'
import { BackButton, Button, Input, LoadingState } from '@/components/ui'
import { Container } from '@/components/ui/Container'
import { ROUTES } from '@/constants/routes'
import { useAuth } from '@/context/AuthContext'
import { useConfirm } from '@/context/ConfirmContext'
import {
    useChangePasswordMutation,
    useDeleteAccountMutation,
    useUpdateProfileMutation,
} from '@/hooks/api'
import { useLoyaltyBalance } from '@/services/api/hooks/useLoyalty'
import { cn } from '@/lib/cn'
import { setSession, getStoredToken } from '@/services/api'
import { getApiErrorMessage, mapUser } from '@/utils'

const TABS = [
    { id: 'profile', label: 'الملف الشخصي' },
    { id: 'password', label: 'تغيير كلمة المرور' },
    { id: 'delete', label: 'حذف الحساب' },
]

const profileSchema = z.object({
    firstName: z.string().min(2, 'الاسم الأول مطلوب'),
    middleName: z.string().optional(),
    lastName: z.string().min(2, 'اسم العائلة مطلوب'),
    phone: z.string().min(8, 'رقم الهاتف مطلوب'),
    location: z.string().optional(),
})

const passwordSchema = z
    .object({
        currentPassword: z.string().min(6, 'كلمة المرور الحالية مطلوبة'),
        newPassword: z.string().min(8, 'كلمة المرور الجديدة يجب أن تكون 8 أحرف على الأقل'),
        confirmPassword: z.string().min(1, 'تأكيد كلمة المرور مطلوب'),
    })
    .refine((data) => data.newPassword === data.confirmPassword, {
        message: 'كلمتا المرور غير متطابقتين',
        path: ['confirmPassword'],
    })

export const ProfilePage = () => {
    const { user, setUser, logout } = useAuth()
    const confirm = useConfirm()
    const navigate = useNavigate()
    const updateProfile = useUpdateProfileMutation()
    const changePassword = useChangePasswordMutation()
    const deleteAccount = useDeleteAccountMutation()
    const {
        data: loyaltyData,
        isLoading: loyaltyLoading,
        isError: loyaltyError,
        error: loyaltyErr,
    } = useLoyaltyBalance()

    const [activeTab, setActiveTab] = useState('profile')
    const [profileMsg, setProfileMsg] = useState('')
    const [profileErr, setProfileErr] = useState('')
    const [passwordMsg, setPasswordMsg] = useState('')
    const [passwordErr, setPasswordErr] = useState('')
    const [deleteErr, setDeleteErr] = useState('')
    const [deletePassword, setDeletePassword] = useState('')

    const profileForm = useForm({
        resolver: zodResolver(profileSchema),
        values: {
            firstName: user?.firstName ?? '',
            middleName: user?.middleName ?? '',
            lastName: user?.lastName ?? '',
            phone: user?.phone ?? '',
            location: user?.location ?? '',
        },
    })

    const passwordForm = useForm({
        resolver: zodResolver(passwordSchema),
        defaultValues: {
            currentPassword: '',
            newPassword: '',
            confirmPassword: '',
        },
    })

    if (!user) {
        return <LoadingState fullSection label="جاري التحميل..." />
    }

    const onSaveProfile = async (data) => {
        setProfileErr('')
        setProfileMsg('')
        try {
            const result = await updateProfile.mutateAsync({
                firstName: data.firstName,
                middleName: data.middleName || undefined,
                lastName: data.lastName,
                phone: data.phone,
                location: data.location || undefined,
            })
            const mapped = mapUser(result?.user ?? result)
            if (mapped) {
                setSession(getStoredToken(), mapped)
                setUser(mapped)
            }
            setProfileMsg('تم تحديث الملف الشخصي')
        } catch (err) {
            setProfileErr(getApiErrorMessage(err) || 'تعذر تحديث الملف')
        }
    }

    const onChangePassword = async (data) => {
        setPasswordErr('')
        setPasswordMsg('')
        try {
            await changePassword.mutateAsync({
                currentPassword: data.currentPassword,
                newPassword: data.newPassword,
            })
            passwordForm.reset()
            setPasswordMsg('تم تغيير كلمة المرور')
        } catch (err) {
            setPasswordErr(getApiErrorMessage(err) || 'تعذر تغيير كلمة المرور')
        }
    }

    const onDeleteAccount = async () => {
        setDeleteErr('')
        if (!deletePassword) {
            setDeleteErr('أدخل كلمة المرور للتأكيد')
            return
        }
        const ok = await confirm({
            title: 'حذف الحساب نهائياً؟',
            message: 'لا يمكن التراجع عن هذا الإجراء. سيتم حذف حسابك وكل بياناتك المرتبطة.',
            confirmLabel: 'حذف الحساب',
            cancelLabel: 'إلغاء',
            variant: 'danger',
        })
        if (!ok) return
        try {
            await deleteAccount.mutateAsync({ password: deletePassword })
            logout()
            navigate(ROUTES.home, { replace: true })
        } catch (err) {
            setDeleteErr(getApiErrorMessage(err) || 'تعذر حذف الحساب')
        }
    }

    return (
        <>
            <Seo title="الملف الشخصي | سرجة" description="تعديل الملف الشخصي" path={ROUTES.profile} noindex />
            <Container className="pb-10 pt-4 md:pt-8">
                <BackButton to={ROUTES.dashboard} className="mb-4" />

                <div className="mx-auto max-w-lg">
                    <h1 className="mb-6 text-center text-2xl font-bold text-dark">الملف الشخصي</h1>

                    <div className="mb-6 rounded-2xl border border-gold/30 bg-dark p-4 text-white shadow-card">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3 text-start">
                                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gold-gradient text-white">
                                    <Star className="size-5 fill-white" aria-hidden />
                                </div>
                                <div>
                                    <p className="text-xs text-gold-light">رصيد نقاط سرجا</p>
                                    {loyaltyLoading ? (
                                        <p className="text-sm text-surface/75">جاري التحميل...</p>
                                    ) : loyaltyError ? (
                                        <p className="text-xs text-red-300">
                                            {getApiErrorMessage(loyaltyErr)}
                                        </p>
                                    ) : (
                                        <p className="text-lg font-bold tabular-nums text-white">
                                            {loyaltyData?.balance ?? 0} نقطة
                                        </p>
                                    )}
                                </div>
                            </div>
                            <Link
                                to={ROUTES.loyalty}
                                className="focus-ring inline-flex items-center rounded-xl bg-gold/20 px-3.5 py-2 text-xs font-bold text-gold-light transition-colors hover:bg-gold/30"
                            >
                                نادي سرجا والمكافآت
                            </Link>
                        </div>
                    </div>

                    <div
                        className="mb-8 flex flex-wrap items-center justify-center gap-2"
                        role="tablist"
                        aria-label="أقسام الملف الشخصي"
                    >
                        {TABS.map(({ id, label }) => {
                            const selected = activeTab === id
                            return (
                                <button
                                    key={id}
                                    type="button"
                                    role="tab"
                                    id={`profile-tab-${id}`}
                                    aria-selected={selected}
                                    aria-controls={`profile-panel-${id}`}
                                    tabIndex={selected ? 0 : -1}
                                    onClick={() => setActiveTab(id)}
                                    className={cn(
                                        'focus-ring min-h-10 cursor-pointer rounded-full border-2 px-4 py-2 text-sm font-bold transition-all duration-200 active:scale-[0.98]',
                                        selected
                                            ? 'border-gold bg-gold text-white'
                                            : 'border-border bg-white text-muted hover:border-gold/40 hover:text-dark',
                                    )}
                                >
                                    {label}
                                </button>
                            )
                        })}
                    </div>

                    {activeTab === 'profile' && (
                        <div
                            role="tabpanel"
                            id="profile-panel-profile"
                            aria-labelledby="profile-tab-profile"
                        >
                            <form
                                onSubmit={profileForm.handleSubmit(onSaveProfile)}
                                className="space-y-4"
                            >
                                <h2 className="text-center text-base font-bold text-dark">
                                    البيانات الأساسية
                                </h2>
                                <Input
                                    id="firstName"
                                    label="الاسم الأول"
                                    error={profileForm.formState.errors.firstName?.message}
                                    {...profileForm.register('firstName')}
                                />
                                <Input
                                    id="middleName"
                                    label="الاسم الأوسط"
                                    error={profileForm.formState.errors.middleName?.message}
                                    {...profileForm.register('middleName')}
                                />
                                <Input
                                    id="lastName"
                                    label="اسم العائلة"
                                    error={profileForm.formState.errors.lastName?.message}
                                    {...profileForm.register('lastName')}
                                />
                                <Input
                                    id="phone"
                                    label="رقم الهاتف"
                                    type="tel"
                                    error={profileForm.formState.errors.phone?.message}
                                    {...profileForm.register('phone')}
                                />
                                <Input
                                    id="location"
                                    label="الموقع"
                                    error={profileForm.formState.errors.location?.message}
                                    {...profileForm.register('location')}
                                />
                                {profileErr && (
                                    <p className="text-center text-sm text-danger" role="alert">
                                        {profileErr}
                                    </p>
                                )}
                                {profileMsg && (
                                    <p className="text-center text-sm text-success" role="status">
                                        {profileMsg}
                                    </p>
                                )}
                                <div className="flex justify-center">
                                    <Button
                                        type="submit"
                                        loading={updateProfile.isPending}
                                        disabled={updateProfile.isPending}
                                    >
                                        حفظ التعديلات
                                    </Button>
                                </div>
                            </form>
                        </div>
                    )}

                    {activeTab === 'password' && (
                        <div
                            role="tabpanel"
                            id="profile-panel-password"
                            aria-labelledby="profile-tab-password"
                        >
                            <form
                                onSubmit={passwordForm.handleSubmit(onChangePassword)}
                                className="space-y-4"
                            >
                                <h2 className="text-center text-base font-bold text-dark">
                                    تغيير كلمة المرور
                                </h2>
                                <Input
                                    id="currentPassword"
                                    label="كلمة المرور الحالية"
                                    showPasswordToggle
                                    error={passwordForm.formState.errors.currentPassword?.message}
                                    {...passwordForm.register('currentPassword')}
                                />
                                <Input
                                    id="newPassword"
                                    label="كلمة المرور الجديدة"
                                    showPasswordToggle
                                    error={passwordForm.formState.errors.newPassword?.message}
                                    {...passwordForm.register('newPassword')}
                                />
                                <Input
                                    id="confirmPassword"
                                    label="تأكيد كلمة المرور"
                                    showPasswordToggle
                                    error={passwordForm.formState.errors.confirmPassword?.message}
                                    {...passwordForm.register('confirmPassword')}
                                />
                                {passwordErr && (
                                    <p className="text-center text-sm text-danger" role="alert">
                                        {passwordErr}
                                    </p>
                                )}
                                {passwordMsg && (
                                    <p className="text-center text-sm text-success" role="status">
                                        {passwordMsg}
                                    </p>
                                )}
                                <div className="flex justify-center">
                                    <Button
                                        type="submit"
                                        variant="outline"
                                        loading={changePassword.isPending}
                                        disabled={changePassword.isPending}
                                    >
                                        تغيير كلمة المرور
                                    </Button>
                                </div>
                            </form>
                        </div>
                    )}

                    {activeTab === 'delete' && (
                        <div
                            role="tabpanel"
                            id="profile-panel-delete"
                            aria-labelledby="profile-tab-delete"
                            className="space-y-3 rounded-2xl border border-danger/30 bg-danger/5 p-4"
                        >
                            <h2 className="text-center text-base font-bold text-danger">حذف الحساب</h2>
                            <p className="text-center text-sm text-muted">
                                لا يمكن التراجع عن هذا الإجراء. أدخل كلمة المرور للتأكيد.
                            </p>
                            <Input
                                id="deletePassword"
                                label="أكد بكلمة المرور"
                                showPasswordToggle
                                value={deletePassword}
                                onChange={(e) => setDeletePassword(e.target.value)}
                            />
                            {deleteErr && (
                                <p className="text-center text-sm text-danger" role="alert">
                                    {deleteErr}
                                </p>
                            )}
                            <div className="flex justify-center">
                                <Button
                                    type="button"
                                    variant="danger"
                                    loading={deleteAccount.isPending}
                                    disabled={deleteAccount.isPending}
                                    onClick={onDeleteAccount}
                                >
                                    حذف الحساب نهائياً
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </Container>
        </>
    )
}
