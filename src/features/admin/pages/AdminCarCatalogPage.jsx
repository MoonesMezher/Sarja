import { useState } from 'react'
import { Seo } from '@/components/seo'
import { Button, Card, EmptyState, Input, LoadingState } from '@/components/ui'
import { AdminLayout, AdminSideMenu, AdminTopBar, MobileHeader } from '@/components/layout'
import { useConfirm } from '@/context/ConfirmContext'
import {
    useCarBrands,
    useCarModels,
    useCreateCarBrandMutation,
    useCreateCarModelMutation,
    useDeleteCarBrandMutation,
    useDeleteCarModelMutation,
    useUpdateCarBrandMutation,
    useUpdateCarModelMutation,
} from '@/hooks/api'
import { getApiErrorMessage } from '@/utils'
import { cn } from '@/lib/cn'

export const AdminCarCatalogPage = () => {
    const confirm = useConfirm()
    const [menuOpen, setMenuOpen] = useState(false)
    const [activeTab, setActiveTab] = useState('brands')

    const { data: brands = [], isLoading: brandsLoading, isError: brandsError, error: brandsErr } =
        useCarBrands()
    const [selectedBrandId, setSelectedBrandId] = useState('')

    const activeBrandId =
        selectedBrandId && brands.some((b) => b.id === selectedBrandId)
            ? selectedBrandId
            : (brands[0]?.id ?? '')
    const activeBrand = brands.find((b) => b.id === activeBrandId) ?? null

    const {
        data: models = [],
        isLoading: modelsLoading,
        isError: modelsError,
        error: modelsErr,
    } = useCarModels(activeBrandId)

    const createBrand = useCreateCarBrandMutation()
    const updateBrand = useUpdateCarBrandMutation()
    const deleteBrand = useDeleteCarBrandMutation()

    const createModel = useCreateCarModelMutation()
    const updateModel = useUpdateCarModelMutation()
    const deleteModel = useDeleteCarModelMutation()

    const [newBrandName, setNewBrandName] = useState('')
    const [editingBrandId, setEditingBrandId] = useState('')
    const [editingBrandName, setEditingBrandName] = useState('')
    const [brandError, setBrandError] = useState('')
    const [brandSuccess, setBrandSuccess] = useState('')

    const [newModelName, setNewModelName] = useState('')
    const [editingModelId, setEditingModelId] = useState('')
    const [editingModelName, setEditingModelName] = useState('')
    const [modelError, setModelError] = useState('')
    const [modelSuccess, setModelSuccess] = useState('')

    const onCreateBrand = async (e) => {
        e.preventDefault()
        const name = newBrandName.trim()
        if (!name) {
            setBrandError('يرجى إدخال اسم الشركة المصنعة')
            return
        }
        setBrandError('')
        setBrandSuccess('')
        try {
            const created = await createBrand.mutateAsync({ name })
            setNewBrandName('')
            if (created?.id) setSelectedBrandId(created.id)
            setBrandSuccess('تمت إضافة الشركة بنجاح')
        } catch (err) {
            setBrandError(getApiErrorMessage(err) || 'تعذر إضافة الشركة')
        }
    }

    const onSaveBrand = async (id) => {
        const name = editingBrandName.trim()
        if (!name) {
            setBrandError('يرجى إدخال اسم الشركة المصنعة')
            return
        }
        setBrandError('')
        setBrandSuccess('')
        try {
            await updateBrand.mutateAsync({ id, name })
            setEditingBrandId('')
            setEditingBrandName('')
            setBrandSuccess('تم تحديث اسم الشركة')
        } catch (err) {
            setBrandError(getApiErrorMessage(err) || 'تعذر تحديث الشركة')
        }
    }

    const onDeleteBrand = async (brand) => {
        const ok = await confirm({
            title: 'حذف الشركة المصنعة',
            message: `هل أنت متأكد من حذف "${brand.name}"؟ قد يفشل الحذف إذا كانت مرتبطة بإعلانات.`,
            confirmText: 'حذف',
            variant: 'danger',
        })
        if (!ok) return
        setBrandError('')
        setBrandSuccess('')
        try {
            await deleteBrand.mutateAsync(brand.id)
            if (selectedBrandId === brand.id) setSelectedBrandId('')
            setBrandSuccess('تم حذف الشركة')
        } catch (err) {
            setBrandError(getApiErrorMessage(err) || 'تعذر حذف الشركة')
        }
    }

    const onCreateModel = async (e) => {
        e.preventDefault()
        if (!activeBrandId) return
        const name = newModelName.trim()
        if (!name) {
            setModelError('يرجى إدخال اسم الموديل')
            return
        }
        setModelError('')
        setModelSuccess('')
        try {
            await createModel.mutateAsync({ brandId: activeBrandId, name })
            setNewModelName('')
            setModelSuccess('تمت إضافة الموديل بنجاح')
        } catch (err) {
            setModelError(getApiErrorMessage(err) || 'تعذر إضافة الموديل')
        }
    }

    const onSaveModel = async (id) => {
        if (!activeBrandId) return
        const name = editingModelName.trim()
        if (!name) {
            setModelError('يرجى إدخال اسم الموديل')
            return
        }
        setModelError('')
        setModelSuccess('')
        try {
            await updateModel.mutateAsync({ brandId: activeBrandId, id, name })
            setEditingModelId('')
            setEditingModelName('')
            setModelSuccess('تم تحديث الموديل')
        } catch (err) {
            setModelError(getApiErrorMessage(err) || 'تعذر تحديث الموديل')
        }
    }

    const onDeleteModel = async (model) => {
        if (!activeBrandId) return
        const ok = await confirm({
            title: 'حذف الموديل',
            message: `هل أنت متأكد من حذف "${model.name}"؟`,
            confirmText: 'حذف',
            variant: 'danger',
        })
        if (!ok) return
        setModelError('')
        setModelSuccess('')
        try {
            await deleteModel.mutateAsync({ brandId: activeBrandId, id: model.id })
            setModelSuccess('تم حذف الموديل')
        } catch (err) {
            setModelError(getApiErrorMessage(err) || 'تعذر حذف الموديل')
        }
    }

    return (
        <>
            <Seo title="دليل السيارات | سرجة" path="/admin/cars" noindex />
            <AdminSideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
            <MobileHeader onMenuOpen={() => setMenuOpen(true)} showLogin={false} admin />
            <AdminLayout>
                <AdminTopBar title="دليل السيارات" />
                <h1 className="mb-5 text-start text-2xl font-bold text-dark lg:hidden">
                    دليل السيارات
                </h1>

                <div className="mb-6 flex flex-wrap gap-2 border-b border-gold/20 pb-3" role="tablist">
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'brands'}
                        onClick={() => setActiveTab('brands')}
                        className={`focus-ring cursor-pointer rounded-xl px-5 py-2.5 text-sm font-bold transition-colors md:text-base ${
                            activeTab === 'brands'
                                ? 'bg-dark text-gold-light shadow-sm'
                                : 'bg-white text-dark hover:bg-gold/10'
                        }`}
                    >
                        الشركات المصنعة ({brands.length})
                    </button>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === 'models'}
                        onClick={() => setActiveTab('models')}
                        className={`focus-ring cursor-pointer rounded-xl px-5 py-2.5 text-sm font-bold transition-colors md:text-base ${
                            activeTab === 'models'
                                ? 'bg-dark text-gold-light shadow-sm'
                                : 'bg-white text-dark hover:bg-gold/10'
                        }`}
                    >
                        الموديلات {activeBrand ? `— ${activeBrand.name}` : ''}
                    </button>
                </div>

                {activeTab === 'brands' && (
                    <Card padding>
                        <h2 className="mb-4 text-start text-lg font-bold text-dark">
                            الشركات المصنعة
                        </h2>

                        <form onSubmit={onCreateBrand} className="mb-4 flex gap-2">
                            <Input
                                id="new-brand-name"
                                placeholder="اسم الشركة (مثال: Toyota)"
                                value={newBrandName}
                                onChange={(e) => setNewBrandName(e.target.value)}
                                className="rounded-2xl"
                            />
                            <Button
                                type="submit"
                                size="md"
                                loading={createBrand.isPending}
                                disabled={createBrand.isPending}
                            >
                                إضافة
                            </Button>
                        </form>

                        {brandError && (
                            <p className="mb-3 text-start text-sm text-danger" role="alert">
                                {brandError}
                            </p>
                        )}
                        {brandSuccess && (
                            <p className="mb-3 text-start text-sm text-success" role="status">
                                {brandSuccess}
                            </p>
                        )}

                        {brandsLoading ? (
                            <LoadingState size="sm" label="جاري تحميل الشركات..." />
                        ) : brandsError ? (
                            <p className="text-start text-sm text-danger">
                                {getApiErrorMessage(brandsErr)}
                            </p>
                        ) : brands.length === 0 ? (
                            <EmptyState title="لا توجد شركات" description="أضف أول شركة مصنعة." />
                        ) : (
                            <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {brands.map((brand) => {
                                    const selected = brand.id === activeBrandId
                                    const isEditing = editingBrandId === brand.id
                                    return (
                                        <li
                                            key={brand.id}
                                            className={cn(
                                                'rounded-2xl border px-3 py-2.5 transition-colors',
                                                selected
                                                    ? 'border-gold bg-gold/5'
                                                    : 'border-gold-border/50 bg-white',
                                            )}
                                        >
                                            {isEditing ? (
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <Input
                                                        id={`edit-brand-${brand.id}`}
                                                        value={editingBrandName}
                                                        onChange={(e) =>
                                                            setEditingBrandName(e.target.value)
                                                        }
                                                        className="rounded-xl"
                                                    />
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        loading={updateBrand.isPending}
                                                        onClick={() => onSaveBrand(brand.id)}
                                                    >
                                                        حفظ
                                                    </Button>
                                                    <Button
                                                        type="button"
                                                        size="sm"
                                                        variant="ghost"
                                                        onClick={() => setEditingBrandId('')}
                                                    >
                                                        إلغاء
                                                    </Button>
                                                </div>
                                            ) : (
                                                <div className="flex items-center justify-between gap-2">
                                                    <button
                                                        type="button"
                                                        className="flex-1 text-start font-semibold text-dark"
                                                        onClick={() => setSelectedBrandId(brand.id)}
                                                    >
                                                        {brand.name}
                                                    </button>
                                                    <div className="flex items-center gap-3">
                                                        <button
                                                            type="button"
                                                            className="text-xs font-semibold text-gold"
                                                            onClick={() => {
                                                                setEditingBrandId(brand.id)
                                                                setEditingBrandName(brand.name)
                                                                setBrandError('')
                                                            }}
                                                        >
                                                            تعديل
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="text-xs font-semibold text-danger"
                                                            onClick={() => onDeleteBrand(brand)}
                                                            disabled={deleteBrand.isPending}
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
                    </Card>
                )}

                {activeTab === 'models' && (
                    <Card padding>
                        <h2 className="mb-4 text-start text-lg font-bold text-dark">
                            الموديلات {activeBrand ? `— ${activeBrand.name}` : ''}
                        </h2>

                        {activeBrandId ? (
                            <>
                                <form onSubmit={onCreateModel} className="mb-4 flex gap-2">
                                    <Input
                                        id="new-model-name"
                                        placeholder="اسم الموديل (مثال: Corolla)"
                                        value={newModelName}
                                        onChange={(e) => setNewModelName(e.target.value)}
                                        className="rounded-2xl"
                                    />
                                    <Button
                                        type="submit"
                                        size="md"
                                        loading={createModel.isPending}
                                        disabled={createModel.isPending}
                                    >
                                        إضافة
                                    </Button>
                                </form>

                                {modelError && (
                                    <p className="mb-3 text-start text-sm text-danger" role="alert">
                                        {modelError}
                                    </p>
                                )}
                                {modelSuccess && (
                                    <p
                                        className="mb-3 text-start text-sm text-success"
                                        role="status"
                                    >
                                        {modelSuccess}
                                    </p>
                                )}

                                {modelsLoading ? (
                                    <LoadingState size="sm" label="جاري تحميل الموديلات..." />
                                ) : modelsError ? (
                                    <p className="text-start text-sm text-danger">
                                        {getApiErrorMessage(modelsErr)}
                                    </p>
                                ) : models.length === 0 ? (
                                    <EmptyState
                                        title="لا توجد موديلات"
                                        description="أضف أول موديل لهذه الشركة."
                                    />
                                ) : (
                                    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                        {models.map((model) => {
                                            const isEditing = editingModelId === model.id
                                            return (
                                                <li
                                                    key={model.id}
                                                    className="rounded-2xl border border-gold-border/50 bg-white px-3 py-2.5"
                                                >
                                                    {isEditing ? (
                                                        <div className="flex flex-wrap items-center gap-2">
                                                            <Input
                                                                id={`edit-model-${model.id}`}
                                                                value={editingModelName}
                                                                onChange={(e) =>
                                                                    setEditingModelName(
                                                                        e.target.value,
                                                                    )
                                                                }
                                                                className="rounded-xl"
                                                            />
                                                            <Button
                                                                type="button"
                                                                size="sm"
                                                                loading={updateModel.isPending}
                                                                onClick={() =>
                                                                    onSaveModel(model.id)
                                                                }
                                                            >
                                                                حفظ
                                                            </Button>
                                                            <Button
                                                                type="button"
                                                                size="sm"
                                                                variant="ghost"
                                                                onClick={() =>
                                                                    setEditingModelId('')
                                                                }
                                                            >
                                                                إلغاء
                                                            </Button>
                                                        </div>
                                                    ) : (
                                                        <div className="flex items-center justify-between gap-2">
                                                            <span className="font-semibold text-dark">
                                                                {model.name}
                                                            </span>
                                                            <div className="flex items-center gap-3">
                                                                <button
                                                                    type="button"
                                                                    className="text-xs font-semibold text-gold"
                                                                    onClick={() => {
                                                                        setEditingModelId(model.id)
                                                                        setEditingModelName(
                                                                            model.name,
                                                                        )
                                                                        setModelError('')
                                                                    }}
                                                                >
                                                                    تعديل
                                                                </button>
                                                                <button
                                                                    type="button"
                                                                    className="text-xs font-semibold text-danger"
                                                                    onClick={() =>
                                                                        onDeleteModel(model)
                                                                    }
                                                                    disabled={deleteModel.isPending}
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
                            </>
                        ) : (
                            <EmptyState
                                title="اختر شركة مصنعة"
                                description="اختر شركة من القائمة لعرض موديلاتها."
                            />
                        )}
                    </Card>
                )}
            </AdminLayout>
        </>
    )
}
