import { useMemo, useState } from 'react'
import { Plus, X } from 'lucide-react'
import { Seo } from '@/components/seo'
import { Button, EmptyState, Input, LoadingState, Select } from '@/components/ui'
import { AdminLayout, AdminSideMenu, AdminTopBar, MobileHeader } from '@/components/layout'
import { useConfirm } from '@/context/ConfirmContext'
import {
    useCategories,
    useCreateCategoryMutation,
    useDeleteCategoryMutation,
    useUpdateCategoryMutation,
} from '@/hooks/api'
import { categoryDisplayLabel, flattenCategories } from '@/utils/listingMappers'
import { getApiErrorMessage } from '@/utils'

const TYPE_OPTIONS = [
    { value: 'real_estate', label: 'عقارات' },
    { value: 'car', label: 'سيارات' },
]

export const AdminCategoriesPage = () => {
    const confirm = useConfirm()
    const [menuOpen, setMenuOpen] = useState(false)

    const { data: categories = [], isLoading, isError, error } = useCategories()
    const createCategory = useCreateCategoryMutation()
    const updateCategory = useUpdateCategoryMutation()
    const deleteCategory = useDeleteCategoryMutation()

    const [createModalOpen, setCreateModalOpen] = useState(false)
    const [name, setName] = useState('')
    const [type, setType] = useState('real_estate')
    const [parentId, setParentId] = useState('')
    const [editingId, setEditingId] = useState('')
    const [editingName, setEditingName] = useState('')
    const [actionError, setActionError] = useState('')
    const [actionSuccess, setActionSuccess] = useState('')

    const flatCategories = useMemo(() => flattenCategories(categories), [categories])

    const parentOptions = useMemo(
        () => [
            { value: '', label: 'بدون فئة أب (رئيسية)' },
            ...flatCategories
                .filter((c) => c.type === type && c.id)
                .map((c) => ({
                    value: c.id,
                    label: `${categoryDisplayLabel(c.name)} (${c.name})`,
                })),
        ],
        [flatCategories, type],
    )

    const onCreate = async (e) => {
        e.preventDefault()
        const trimmed = name.trim()
        if (!trimmed) {
            setActionError('يرجى إدخال اسم الفئة')
            return
        }
        setActionError('')
        setActionSuccess('')
        try {
            await createCategory.mutateAsync({
                name: trimmed,
                type,
                ...(parentId ? { parentId } : {}),
            })
            setName('')
            setParentId('')
            setCreateModalOpen(false)
            setActionSuccess('تمت إضافة الفئة بنجاح')
        } catch (err) {
            setActionError(getApiErrorMessage(err) || 'تعذر إضافة الفئة')
        }
    }

    const onSaveEdit = async (id) => {
        const trimmed = editingName.trim()
        if (!trimmed) {
            setActionError('يرجى إدخال اسم الفئة')
            return
        }
        setActionError('')
        setActionSuccess('')
        try {
            await updateCategory.mutateAsync({ id, name: trimmed })
            setEditingId('')
            setEditingName('')
            setActionSuccess('تم تحديث الفئة بنجاح')
        } catch (err) {
            setActionError(getApiErrorMessage(err) || 'تعذر تحديث الفئة')
        }
    }

    const onDelete = async (category) => {
        const ok = await confirm({
            title: 'حذف الفئة',
            message: `هل أنت متأكد من حذف "${categoryDisplayLabel(category.name)}"؟`,
            confirmText: 'حذف',
            variant: 'danger',
        })
        if (!ok) return
        setActionError('')
        setActionSuccess('')
        try {
            await deleteCategory.mutateAsync(category.id)
            setActionSuccess('تم حذف الفئة')
        } catch (err) {
            setActionError(getApiErrorMessage(err) || 'تعذر حذف الفئة')
        }
    }

    return (
        <>
            <Seo title="إدارة الفئات | سرجة" path="/admin/categories" noindex />
            <AdminSideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
            <MobileHeader onMenuOpen={() => setMenuOpen(true)} showLogin={false} admin />
            <AdminLayout>
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <AdminTopBar title="إدارة الفئات" />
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
                        إضافة فئة جديدة
                    </Button>
                </div>
                <h1 className="mb-5 text-start text-2xl font-bold text-dark lg:hidden">
                    إدارة الفئات
                </h1>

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

                {isLoading ? (
                    <LoadingState fullSection label="جاري تحميل الفئات..." />
                ) : isError ? (
                    <p className="py-8 text-start text-sm text-danger">{getApiErrorMessage(error)}</p>
                ) : flatCategories.length === 0 ? (
                    <EmptyState title="لا توجد فئات" description="أضف أول فئة للبدء." />
                ) : (
                    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {flatCategories.map((cat) => (
                            <li
                                key={cat.id}
                                className="rounded-2xl border border-gold-border/50 bg-white px-4 py-3"
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="text-start">
                                        <p className="font-bold text-dark">
                                            {categoryDisplayLabel(cat.name)}
                                        </p>
                                        <p className="text-xs text-muted">
                                            {cat.name} · {cat.type === 'car' ? 'سيارات' : 'عقارات'}
                                            {cat.level ? ` · ${cat.level}` : ''}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <button
                                            type="button"
                                            className="cursor-pointer text-xs font-semibold text-gold hover:underline"
                                            onClick={() => {
                                                setEditingId(cat.id)
                                                setEditingName(cat.name)
                                                setActionError('')
                                            }}
                                        >
                                            تعديل
                                        </button>
                                        <button
                                            type="button"
                                            className="cursor-pointer text-xs font-semibold text-danger hover:underline"
                                            onClick={() => onDelete(cat)}
                                            disabled={deleteCategory.isPending}
                                        >
                                            حذف
                                        </button>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </AdminLayout>

            {createModalOpen && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="create-category-title"
                >
                    <div className="w-full max-w-md rounded-2xl border border-gold/25 bg-white p-6 shadow-card">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 id="create-category-title" className="text-lg font-bold text-dark">
                                إضافة فئة جديدة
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
                        <form onSubmit={onCreate} className="space-y-4">
                            <Input
                                id="new-category-name"
                                label="اسم الفئة"
                                placeholder="مثال: Apartments"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="rounded-2xl"
                            />
                            <Select
                                id="new-category-type"
                                label="النوع"
                                value={type}
                                onChange={(e) => {
                                    setType(e.target.value)
                                    setParentId('')
                                }}
                                options={TYPE_OPTIONS}
                                className="rounded-2xl"
                            />
                            <Select
                                id="new-category-parent"
                                label="الفئة الأب"
                                value={parentId}
                                onChange={(e) => setParentId(e.target.value)}
                                options={parentOptions}
                                className="rounded-2xl"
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
                                    loading={createCategory.isPending}
                                    disabled={createCategory.isPending}
                                >
                                    إضافة
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {editingId && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="edit-category-title"
                >
                    <div className="w-full max-w-md rounded-2xl border border-gold/25 bg-white p-6 shadow-card">
                        <div className="mb-4 flex items-center justify-between">
                            <h2 id="edit-category-title" className="text-lg font-bold text-dark">
                                تعديل الفئة
                            </h2>
                            <button
                                type="button"
                                onClick={() => setEditingId('')}
                                className="focus-ring cursor-pointer rounded-lg p-1 text-muted hover:bg-dark/5 hover:text-dark"
                                aria-label="إغلاق"
                            >
                                <X className="size-5" aria-hidden />
                            </button>
                        </div>
                        <form
                            onSubmit={(e) => {
                                e.preventDefault()
                                onSaveEdit(editingId)
                            }}
                            className="space-y-4"
                        >
                            <Input
                                id="edit-category-name"
                                label="اسم الفئة"
                                value={editingName}
                                onChange={(e) => setEditingName(e.target.value)}
                                className="rounded-2xl"
                            />
                            <div className="flex justify-end gap-2 pt-2">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    onClick={() => setEditingId('')}
                                >
                                    إلغاء
                                </Button>
                                <Button
                                    type="submit"
                                    loading={updateCategory.isPending}
                                    disabled={updateCategory.isPending}
                                >
                                    حفظ
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    )
}
