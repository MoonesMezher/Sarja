import { useState } from 'react'
import {
    Camera,
    Check,
    Copy,
    Fuel,
    Gift,
    KeyRound,
    RefreshCw,
    Star,
    TrendingDown,
    TrendingUp,
} from 'lucide-react'
import { Seo } from '@/components/seo'
import { Button, Card, Container, EmptyState, Input, LoadingState } from '@/components/ui'
import { QrScannerModal } from '@/components/ui/QrScannerModal'
import {
    useClaimFuelPointsMutation,
    useLoyaltyBalance,
    useLoyaltyRedeemKey,
    useLoyaltyRewards,
} from '@/services/api/hooks/useLoyalty'
import { getApiErrorMessage } from '@/utils'

export const LoyaltyDashboardPage = () => {
    const [onlyAffordable, setOnlyAffordable] = useState(false)
    const [copiedKey, setCopiedKey] = useState(false)
    const [fuelQr, setFuelQr] = useState('')
    const [scannerOpen, setScannerOpen] = useState(false)
    const [fuelFeedback, setFuelFeedback] = useState({ type: '', text: '' })

    const {
        data: balanceData,
        isLoading: balanceLoading,
        isError: balanceError,
        error: balanceErr,
        refetch: refetchBalance,
    } = useLoyaltyBalance()

    const {
        data: redeemKeyData,
        isLoading: keyLoading,
        isError: keyError,
        error: keyErr,
    } = useLoyaltyRedeemKey()

    const {
        data: rewardsData,
        isLoading: rewardsLoading,
        isError: rewardsError,
        error: rewardsErr,
        refetch: refetchRewards,
    } = useLoyaltyRewards(onlyAffordable ? { affordable: true } : {})

    const claimFuel = useClaimFuelPointsMutation()

    const rewards = Array.isArray(rewardsData?.rewards) ? rewardsData.rewards : []

    const handleCopyKey = async () => {
        const key = redeemKeyData?.redeemKey
        if (!key) return
        try {
            await navigator.clipboard.writeText(key)
            setCopiedKey(true)
            setTimeout(() => setCopiedKey(false), 2000)
        } catch {
            // Clipboard API may be blocked in non-HTTPS contexts
        }
    }

    const submitFuelClaim = async (rawQr) => {
        const trimmed = String(rawQr ?? '').trim()
        if (!trimmed) {
            setFuelFeedback({ type: 'error', text: 'يرجى إدخال بيانات رمز QR الخاص بالوقود' })
            return
        }
        if (claimFuel.isPending) return
        setFuelFeedback({ type: '', text: '' })
        try {
            const res = await claimFuel.mutateAsync({
                qrCodeData: trimmed,
                scannedAt: Date.now(),
            })
            setFuelQr('')
            setFuelFeedback({
                type: 'success',
                text: `تمت إضافة ${res?.points ?? 0} نقطة بنجاح (${res?.status ?? 'claimed'})`,
            })
        } catch (err) {
            setFuelFeedback({
                type: 'error',
                text: getApiErrorMessage(err) || 'تعذر المطالبة بنقاط الوقود',
            })
        }
    }

    const handleClaimFuel = async (e) => {
        e.preventDefault()
        await submitFuelClaim(fuelQr)
    }

    return (
        <>
            <Seo title="نادي سرجا — نقاط الولاء | سرجة" path="/loyalty" noindex />
            <Container className="py-6 md:py-10">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div className="text-start">
                        <h1 className="text-2xl font-bold text-dark md:text-3xl">
                            نادي سرجا — نقاط الولاء والمكافآت
                        </h1>
                        <p className="mt-1 text-sm text-muted md:text-base">
                            تابع رصيد نقاطك، استبدل المكافآت، وطالب بنقاط تعبئة الوقود.
                        </p>
                    </div>
                </div>

                {/* Balance Card */}
                {balanceLoading ? (
                    <LoadingState fullSection label="جاري تحميل رصيد النقاط..." />
                ) : balanceError ? (
                    <Card padding className="mb-6 text-start">
                        <p className="text-sm text-danger">{getApiErrorMessage(balanceErr)}</p>
                        <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            className="mt-3 icon-row"
                            onClick={() => refetchBalance()}
                        >
                            <RefreshCw className="size-4" aria-hidden />
                            إعادة المحاولة
                        </Button>
                    </Card>
                ) : (
                    <div className="mb-6 overflow-hidden rounded-2xl border border-gold/30 bg-dark p-6 text-white shadow-card md:rounded-3xl md:p-8">
                        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
                            <div className="flex items-center gap-4">
                                <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gold-gradient text-white shadow-sm">
                                    <Star className="size-7 fill-white" aria-hidden />
                                </div>
                                <div className="text-start">
                                    <p className="text-sm font-medium text-gold-light">
                                        الرصيد المتاح حالياً
                                    </p>
                                    <p className="mt-1 text-3xl font-bold tabular-nums md:text-4xl">
                                        {balanceData?.balance ?? 0}{' '}
                                        <span className="text-base font-medium text-surface/75">
                                            نقطة
                                        </span>
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 sm:gap-6">
                                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-start">
                                    <p className="flex items-center gap-1.5 text-xs text-surface/70">
                                        <TrendingUp className="size-3.5 text-gold-light" aria-hidden />
                                        إجمالي المكتسب
                                    </p>
                                    <p className="mt-1 text-xl font-bold tabular-nums text-white">
                                        {balanceData?.totalEarned ?? 0}
                                    </p>
                                </div>
                                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-start">
                                    <p className="flex items-center gap-1.5 text-xs text-surface/70">
                                        <TrendingDown className="size-3.5 text-gold-light" aria-hidden />
                                        إجمالي المستبدل
                                    </p>
                                    <p className="mt-1 text-xl font-bold tabular-nums text-white">
                                        {balanceData?.totalRedeemed ?? 0}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Redeem Key + Fuel Claim */}
                <div className="mb-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
                    <Card padding>
                        <div className="mb-3 flex items-center gap-2 text-start">
                            <KeyRound className="size-5 text-gold-dark" aria-hidden />
                            <h2 className="text-lg font-bold text-dark">مفتاح الاستبدال</h2>
                        </div>
                        {keyLoading ? (
                            <LoadingState size="sm" label="جاري التحميل..." />
                        ) : keyError ? (
                            <p className="text-sm text-danger">{getApiErrorMessage(keyErr)}</p>
                        ) : (
                            <div className="space-y-3">
                                <p className="text-xs leading-relaxed text-muted">
                                    استخدم هذا المفتاح عند استبدال المكافآت في المحطة.
                                </p>
                                <div className="flex items-center justify-between gap-2 rounded-xl border border-gold/25 bg-surface px-3 py-2.5">
                                    <code className="truncate text-xs font-mono text-dark" dir="ltr">
                                        {redeemKeyData?.redeemKey || '—'}
                                    </code>
                                    <button
                                        type="button"
                                        onClick={handleCopyKey}
                                        disabled={!redeemKeyData?.redeemKey}
                                        className="focus-ring inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg bg-gold/15 px-2.5 py-1 text-xs font-semibold text-gold-dark hover:bg-gold/25"
                                    >
                                        {copiedKey ? (
                                            <>
                                                <Check className="size-3.5" aria-hidden />
                                                تم النسخ
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="size-3.5" aria-hidden />
                                                نسخ
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>
                        )}
                    </Card>

                    <Card padding>
                        <div className="mb-3 flex items-center gap-2 text-start">
                            <Fuel className="size-5 text-gold-dark" aria-hidden />
                            <h2 className="text-lg font-bold text-dark">المطالبة بنقاط الوقود</h2>
                        </div>
                        <form onSubmit={handleClaimFuel} className="space-y-3">
                            <Input
                                id="fuel-qr-input"
                                placeholder="أدخل بيانات رمز QR للوقود"
                                value={fuelQr}
                                onChange={(e) => setFuelQr(e.target.value)}
                                className="rounded-xl"
                            />
                            {fuelFeedback.text && (
                                <p
                                    className={`text-xs ${
                                        fuelFeedback.type === 'error' ? 'text-danger' : 'text-success'
                                    }`}
                                    role={fuelFeedback.type === 'error' ? 'alert' : 'status'}
                                >
                                    {fuelFeedback.text}
                                </p>
                            )}
                            <div className="flex gap-2">
                                <Button
                                    type="button"
                                    size="sm"
                                    variant="outline"
                                    className="icon-row shrink-0"
                                    onClick={() => setScannerOpen(true)}
                                    disabled={claimFuel.isPending}
                                >
                                    <Camera className="size-4" aria-hidden />
                                    مسح بالكاميرا
                                </Button>
                                <Button
                                    type="submit"
                                    size="sm"
                                    className="flex-1"
                                    loading={claimFuel.isPending}
                                    disabled={claimFuel.isPending}
                                >
                                    المطالبة بالنقاط
                                </Button>
                            </div>
                        </form>
                    </Card>
                </div>

                <QrScannerModal
                    open={scannerOpen}
                    onClose={() => setScannerOpen(false)}
                    onScan={(qr) => {
                        setFuelQr(qr)
                        submitFuelClaim(qr)
                    }}
                    title="مسح رمز QR للوقود"
                />

                {/* Rewards Catalog */}
                <section aria-labelledby="rewards-heading">
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                            <Gift className="size-5 text-gold-dark" aria-hidden />
                            <h2 id="rewards-heading" className="text-xl font-bold text-dark">
                                كتالوج المكافآت
                            </h2>
                        </div>
                        <label className="flex cursor-pointer items-center gap-2 text-sm font-medium text-dark">
                            <input
                                type="checkbox"
                                checked={onlyAffordable}
                                onChange={(e) => setOnlyAffordable(e.target.checked)}
                                className="size-4 accent-gold"
                            />
                            عرض المتاح لرصيدي فقط
                        </label>
                    </div>

                    {rewardsLoading ? (
                        <LoadingState fullSection label="جاري تحميل المكافآت..." />
                    ) : rewardsError ? (
                        <Card padding>
                            <p className="text-sm text-danger">{getApiErrorMessage(rewardsErr)}</p>
                            <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                className="mt-3 icon-row"
                                onClick={() => refetchRewards()}
                            >
                                <RefreshCw className="size-4" aria-hidden />
                                إعادة المحاولة
                            </Button>
                        </Card>
                    ) : rewards.length === 0 ? (
                        <EmptyState
                            title="لا توجد مكافآت متاحة"
                            description="لا توجد مكافآت مطابقة للفلتر الحالي."
                        />
                    ) : (
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {rewards.map((reward) => (
                                <Card key={reward.id} padding className="flex flex-col justify-between">
                                    <div className="text-start">
                                        <div className="flex items-start justify-between gap-2">
                                            <h3 className="text-lg font-bold text-dark">
                                                {reward.title}
                                            </h3>
                                            <span className="shrink-0 rounded-full bg-gold/15 px-3 py-1 text-xs font-bold text-gold-dark">
                                                {reward.pointsCost} نقطة
                                            </span>
                                        </div>
                                        {reward.description && (
                                            <p className="mt-2 text-sm text-muted">
                                                {reward.description}
                                            </p>
                                        )}
                                    </div>
                                    <div className="mt-4 flex items-center justify-between border-t border-gold/15 pt-3 text-xs">
                                        <span className="text-muted">{reward.category}</span>
                                        {reward.affordable ? (
                                            <span className="font-bold text-success">متاح للاستبدال</span>
                                        ) : (
                                            <span className="font-medium text-muted">
                                                ينقصك {reward.missingPoints} نقطة
                                            </span>
                                        )}
                                    </div>
                                </Card>
                            ))}
                        </div>
                    )}
                </section>
            </Container>
        </>
    )
}
