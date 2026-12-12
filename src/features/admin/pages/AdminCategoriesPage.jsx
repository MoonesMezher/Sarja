import { useMemo, useState } from 'react'
import { Seo } from '@/components/seo'
import { Button, Card, EmptyState, Input, LoadingState, Select } from '@/components/ui'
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
                <AdminTopBar title="إدارة الفئات" />
                <h1 className="mb-5 text-start text-2xl font-bold text-dark lg:hidden">
                    إدارة الفئات
                </h1>

                <Card padding className="mb-6">
                    <h2 className="mb-4 text-start text-lg font-bold text-dark">إضافة فئة جديدة</h2>
                    <form onSubmit={onCreate} className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                        <Input
                            id="new-category-name"
                            placeholder="اسم الفئة (مثال: Apartments)"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="rounded-2xl"
                        />
                        <Select
                            id="new-category-type"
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
                            value={parentId}
                            onChange={(e) => setParentId(e.target.value)}
                            options={parentOptions}
                            className="rounded-2xl"
                        />
                        <Button
                            type="submit"
                            size="md"
                            loading={createCategory.isPending}
                            disabled={createCategory.isPending}
                        >
                            إضافة
                        </Button>
                    </form>
                </Card>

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
                    <ul className="space-y-2">
                        {flatCategories.map((cat) => {
                            const isEditing = editingId === cat.id
                            const indentClass =
                                cat.level === 'detail'
                                    ? 'ms-8'
                                    : cat.level === 'sub'
                                      ? 'ms-4'
                                      : ''
                            return (
                                <li
                                    key={cat.id}
                                    className={`rounded-2xl border border-gold-border/50 bg-white px-4 py-3 ${indentClass}`}
                                >
                                    {isEditing ? (
                                        <div className="flex flex-wrap items-center gap-2">
                                            <Input
                                                id={`edit-cat-${cat.id}`}
                                                value={editingName}
                                                onChange={(e) => setEditingName(e.target.value)}
                                                className="rounded-xl"
                                            />
                                            <Button
                                                type="button"
                                                size="sm"
                                                loading={updateCategory.isPending}
                                                onClick={() => onSaveEdit(cat.id)}
                                            >
                                                حفظ
                                            </Button>
                                            <Button
                                                type="button"
                                                size="sm"
                                                variant="ghost"
                                                onClick={() => setEditingId('')}
                                            >
                                                إلغاء
                                            </Button>
                                        </div>
                                    ) : (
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
                                                    className="text-xs font-semibold text-gold"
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
                                                    className="text-xs font-semibold text-danger"
                                                    onClick={() => onDelete(cat)}
                                                    disabled={deleteCategory.isPending}
                                                >
                                                    حذف
                                                </button>
                                            </div>
                                        </div>
                                    )}
                                </li>
                            )
                        })}
                    </ul>
                )}
            </AdminLayout>
        </>
    )
}
