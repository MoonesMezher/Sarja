import { useState } from 'react'
import { Plus, ShieldAlert, Users, X } from 'lucide-react'
import { Seo } from '@/components/seo'
import { Button, Card, EmptyState, Input, LoadingState, Select } from '@/components/ui'
import { AdminLayout, AdminSideMenu, AdminTopBar, MobileHeader } from '@/components/layout'
import { useConfirm } from '@/context/ConfirmContext'
import {
    useAdminFraudReport,
    useAdminWorkers,
    useCreateAdminWorkerMutation,
    useUpdateAdminWorkerMutation,
} from '@/services/api/hooks/useLoyalty'
import { getApiErrorMessage } from '@/utils'

const OUTLET_OPTIONS = [
    { value: 'gas_station', label: 'محطة وقود (gas_station)' },
    { value: 'grocery_store', label: 'متجر (grocery_store)' },
]

export const AdminLoyaltyPage = () => {
    const confirm = useConfirm()
    const [menuOpen, setMenuOpen] = useState(false)
    const [activeTab, setActiveTab] = useState('workers')
    const [createModalOpen, setCreateModalOpen] = useState(false)
    const [days, setDays] = useState('7')

    const [phone, setPhone] = useState('')
    const [password, setPassword] = useState('')
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [outletType, setOutletType] = useState('gas_station')
    const [actionError, setActionError] = useState('')
    const [actionSuccess, setActionSuccess] = useState('')

    const {
        data: workers = [],
        isLoading: workersLoading,
        isError: workersError,
        error: workersErr,
    } = useAdminWorkers()
    const createWorker = useCreateAdminWorkerMutation()
    const updateWorker = useUpdateAdminWorkerMutation()

    const {
        data: fraudReport,
        isLoading: fraudLoading,
        isError: fraudError,
        error: fraudErr,
    } = useAdminFraudReport(days, { enabled: activeTab === 'fraud' && Boolean(days.trim()) })

    const handleCreateWorker = async (e) => {
        e.preventDefault()
        setActionError('')
        setActionSuccess('')
        if (!phone.trim() || password.length < 8) {
            setActionError('رقم الهاتف مطلوب وكلمة المرور يجب أن تكون 8 أحرف على الأقل')
            return
        }
        try {
            await createWorker.mutateAsync({
                phone: phone.trim(),
                password,
                firstName: firstName.trim() || undefined,
                lastName: lastName.trim() || undefined,
                outletType,
            })
            setPhone('')
            setPassword('')
            setFirstName('')
            setLastName('')
            setCreateModalOpen(false)
            setActionSuccess('تمت إضافة العامل بنجاح')
        } catch (err) {
            setActionError(getApiErrorMessage(err) || 'تعذر إضافة العامل')
        }
    }

    const handleToggleWorker = async (worker) => {
        const nextActive = !worker.isActive
        const ok = await confirm({
            title: nextActive ? 'تفعيل العامل' : 'تعطيل العامل',
            message: `هل أنت متأكد من ${nextActive ? 'تفعيل' : 'تعطيل'} حساب "${worker.firstName || worker.phone}"؟`,
            confirmText: nextActive ? 'تفعيل' : 'تعطيل',
            variant: nextActive ? 'primary' : 'danger',
        })
        if (!ok) return
        setActionError('')
        setActionSuccess('')
        try {
            await updateWorker.mutateAsync({ id: worker.workerId, isActive: nextActive })
            setActionSuccess(nextActive ? 'تم تفعيل العامل' : 'تم تعطيل العامل')
        } catch (err) {
            setActionError(getApiErrorMessage(err) || 'تعذر تحديث حالة العامل')
        }
    }

    const hasFraudData = fraudReport && typeof fraudReport === 'object'
    const fraudSinceDays = hasFraudData ? (fraudReport.sinceDays ?? days) : days
    const fraudWorkers = Array.isArray(fraudReport?.workers) ? fraudReport.workers : []
    const fraudSuspiciousPairs = Array.isArray(fraudReport?.suspiciousPairs)
        ? fraudReport.suspiciousPairs
        : []

    return (
        <>
            <Seo title="إدارة نقاط الولاء | سرجة" path="/admin/loyalty" noindex />
            <AdminSideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
            <MobileHeader onMenuOpen={() => setMenuOpen(true)} showLogin={false} admin />
            <AdminLayout>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <AdminTopBar title="إدارة نقاط الولاء" className="mb-0 flex-1" />
                    {activeTab === 'workers' && (
                        <Button
                            type="button"
                            size="md"
                            className="icon-row"
                            onClick={() => {
                                setActionError('')
                                setCreateModalOpen(true)
                            }}
                        >
                            <Plus className="size-4" aria-hidden />
                            إضافة عامل
                        </Button>
                    )}
                </div>

                <h1 className="mb-5 text-start text-2xl font-bold text-dark lg:hidden">
                    إدارة نقاط الولاء
                </h1>

                <div className="mb-6 flex flex-wrap gap-2 border-b border-gold/20 pb-3" role="tablist">
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'workers'}
                        onClick={() => setActiveTab('workers')}
                        className={`focus-ring inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors md:text-base ${
                            activeTab === 'workers'
                                ? 'bg-dark text-gold-light shadow-sm'
                                : 'bg-white text-dark hover:bg-gold/10'
                        }`}
                    >
                        <Users className="size-4" aria-hidden />
                        العمال ({Array.isArray(workers) ? workers.length : 0})
                    </button>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'fraud'}
                        onClick={() => setActiveTab('fraud')}
                        className={`focus-ring inline-flex cursor-pointer items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold transition-colors md:text-base ${
                            activeTab === 'fraud'
                                ? 'bg-dark text-gold-light shadow-sm'
                                : 'bg-white text-dark hover:bg-gold/10'
                        }`}
                    >
                        <ShieldAlert className="size-4" aria-hidden />
                        تقارير الاحتيال
                    </button>
                </div>

                {actionError && (
                    <p className="mb-4 text-start text-sm text-danger" role="alert">
                        {actionError}
                    </p>
                )}
                {actionSuccess && (
                    <p className="mb-4 text-start text-sm text-success" role="status">
                        {actionSuccess}
                    </p>
                )}

                {activeTab === 'workers' && (
                    <>
                        {workersLoading ? (
                            <LoadingState fullSection label="جاري تحميل قائمة العمال..." />
                        ) : workersError ? (
                            <p className="py-8 text-start text-sm text-danger">
                                {getApiErrorMessage(workersErr)}
                            </p>
                        ) : !Array.isArray(workers) || workers.length === 0 ? (
                            <EmptyState title="لا يوجد عمال" description="أضف أول عامل للبدء." />
                        ) : (
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                                {workers.map((w) => (
                                    <Card key={w.workerId} padding className="flex flex-col justify-between">
                                        <div className="text-start">
                                            <div className="flex items-start justify-between gap-2">
                                                <p className="font-bold text-dark">
                                                    {[w.firstName, w.lastName].filter(Boolean).join(' ') ||
                                                        w.phone}
                                                </p>
                                                <span
                                                    className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                                                        w.isActive
                                                            ? 'bg-success/15 text-success'
                                                            : 'bg-danger/15 text-danger'
                                                    }`}
                                                >
                                                    {w.isActive ? 'نشط' : 'معطّل'}
                                                </span>
                                            </div>
                                            <p className="mt-1 text-xs text-muted" dir="ltr">
                                                {w.phone}
                                            </p>
                                            {w.outlet?.name && (
                                                <p className="mt-2 text-xs text-dark/80">
                                                    المنفذ: {w.outlet.name} ({w.outlet.type})
                                                </p>
                                            )}
                                        </div>
                                        <div className="mt-4 flex justify-end border-t border-gold/15 pt-3">
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant={w.isActive ? 'outline' : 'primary'}
                                                loading={updateWorker.isPending}
                                                onClick={() => handleToggleWorker(w)}
                                            >
                                                {w.isActive ? 'تعطيل' : 'تفعيل'}
                                            </Button>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        )}
                    </>
                )}

                {activeTab === 'fraud' && (
                    <div className="space-y-4">
                        <Card padding className="flex flex-wrap items-center gap-3">
                            <label htmlFor="fraud-days" className="text-sm font-bold text-dark">
                                عدد الأيام (days):
                            </label>
                            <Input
                                id="fraud-days"
                                type="number"
                                min="1"
                                value={days}
                                onChange={(e) => setDays(e.target.value)}
                                className="w-28 rounded-xl"
                            />
                        </Card>

                        {fraudLoading ? (
                            <LoadingState fullSection label="جاري تحميل تقارير الاحتيال..." />
                        ) : fraudError ? (
                            <p className="py-6 text-start text-sm text-danger" role="alert">
                                {getApiErrorMessage(fraudErr)}
                            </p>
                        ) : !hasFraudData ? (
                            <EmptyState
                                title="لا توجد بيانات"
                                description="لم يتم استلام بيانات التقرير."
                            />
                        ) : (
                            <div className="space-y-5">
                                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                                    <Card padding className="text-start">
                                        <p className="text-xs text-muted">فترة التقرير</p>
                                        <p className="mt-1 text-xl font-bold text-dark">
                                            آخر {fraudSinceDays} أيام
                                        </p>
                                    </Card>
                                    <Card padding className="text-start">
                                        <p className="text-xs text-muted">العمال المشمولون</p>
                                        <p className="mt-1 text-xl font-bold tabular-nums text-dark">
                                            {fraudWorkers.length}
                                        </p>
                                    </Card>
                                    <Card padding className="text-start">
                                        <p className="text-xs text-muted">الأزواج المشبوهة</p>
                                        <p className="mt-1 text-xl font-bold tabular-nums text-dark">
                                            {fraudSuspiciousPairs.length}
                                        </p>
                                    </Card>
                                </div>

                                <Card padding>
                                    <h3 className="mb-3 text-start text-base font-bold text-dark">
                                        ملخص العمال
                                    </h3>
                                    {fraudWorkers.length === 0 ? (
                                        <EmptyState
                                            title="لا توجد سجلات عمال"
                                            description={`لا توجد ملاحظات على العمال خلال آخر ${fraudSinceDays} أيام.`}
                                        />
                                    ) : (
                                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                            {fraudWorkers.map((item, idx) => (
                                                <div
                                                    key={item?.workerPhone ?? idx}
                                                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold/20 bg-surface p-4 text-start"
                                                >
                                                    <div>
                                                        <p className="text-xs text-muted">هاتف العامل</p>
                                                        <p className="font-bold text-dark" dir="ltr">
                                                            {item?.workerPhone ?? '—'}
                                                        </p>
                                                    </div>
                                                    <div className="flex gap-4 text-center">
                                                        <div>
                                                            <p className="text-xs text-muted">رموز QR</p>
                                                            <p className="font-bold tabular-nums text-dark">
                                                                {item?.qrCount ?? 0}
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <p className="text-xs text-muted">اللترات</p>
                                                            <p className="font-bold tabular-nums text-gold-dark">
                                                                {item?.liters ?? 0}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </Card>

                                <Card padding>
                                    <h3 className="mb-3 text-start text-base font-bold text-dark">
                                        الأزواج المشبوهة
                                    </h3>
                                    {fraudSuspiciousPairs.length === 0 ? (
                                        <EmptyState
                                            title="لا توجد أزواج مشبوهة"
                                            description={`لم يتم رصد أي أزواج مشبوهة خلال آخر ${fraudSinceDays} أيام.`}
                                        />
                                    ) : (
                                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                                            {fraudSuspiciousPairs.map((pair, idx) => (
                                                <div
                                                    key={`${pair?.workerPhone ?? idx}-${pair?.customerPhone ?? idx}`}
                                                    className="rounded-xl border border-danger/20 bg-surface p-4 text-start"
                                                >
                                                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold/15 pb-2.5">
                                                        <div>
                                                            <p className="text-xs text-muted">العامل</p>
                                                            <p className="text-sm font-bold text-dark" dir="ltr">
                                                                {pair?.workerPhone ?? '—'}
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <p className="text-xs text-muted">الزبون</p>
                                                            <p className="text-sm font-bold text-dark" dir="ltr">
                                                                {pair?.customerPhone ?? '—'}
                                                            </p>
                                                        </div>
                                                    </div>
                                                    <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                                                        <div>
                                                            <p className="text-xs text-muted">المطالبات</p>
                                                            <p className="font-bold tabular-nums text-dark">
                                                                {pair?.claims ?? 0}
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <p className="text-xs text-muted">اللترات</p>
                                                            <p className="font-bold tabular-nums text-dark">
                                                                {pair?.liters ?? 0}
                                                            </p>
                                                        </div>
                                                        <div>
                                                            <p className="text-xs text-muted">النقاط</p>
                                                            <p className="font-bold tabular-nums text-danger">
                                                                {pair?.points ?? 0}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </Card>
                            </div>
                        )}
                    </div>
                )}
            </AdminLayout>

            {createModalOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="create-worker-title"
                >
                    <div className="w-full max-w-md rounded-2xl border border-gold/25 bg-white p-6 shadow-card">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 id="create-worker-title" className="text-lg font-bold text-dark">
                                إضافة عامل جديد
                            </h2>
                            <button
                                type="button"
                                onClick={() => setCreateModalOpen(false)}
                                className="focus-ring cursor-pointer rounded-lg p-1 text-muted hover:bg-dark/5 hover:text-dark"
                                aria-label="إغلاق"
                            >
                                <X className="size-5" aria-hidden />
                            </button>
                        </div>
                        <form onSubmit={handleCreateWorker} className="space-y-3">
                            <Input
                                id="worker-phone"
                                label="رقم الهاتف"
                                placeholder="0988000111"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                className="rounded-xl"
                            />
                            <Input
                                id="worker-password"
                                type="password"
                                label="كلمة المرور (8 أحرف على الأقل)"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="rounded-xl"
                            />
                            <div className="grid grid-cols-2 gap-3">
                                <Input
                                    id="worker-first-name"
                                    label="الاسم الأول"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    className="rounded-xl"
                                />
                                <Input
                                    id="worker-last-name"
                                    label="الاسم الأخير"
                                    value={lastName}
                                    onChange={(e) => setLastName(e.target.value)}
                                    className="rounded-xl"
                                />
                            </div>
                            <Select
                                id="worker-outlet-type"
                                label="نوع المنفذ"
                                value={outletType}
                                onChange={(e) => setOutletType(e.target.value)}
                                options={OUTLET_OPTIONS}
                                className="rounded-xl"
                            />
                            <div className="flex justify-end gap-2 pt-2">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    onClick={() => setCreateModalOpen(false)}
                                >
                                    إلغاء
                                </Button>
                                <Button
                                    type="submit"
                                    loading={createWorker.isPending}
                                    disabled={createWorker.isPending}
                                >
                                    إضافة
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    )
}
