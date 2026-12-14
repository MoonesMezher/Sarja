import { useState } from 'react'
import { Building2, Camera, Fuel, QrCode, ShieldAlert } from 'lucide-react'
import { Seo } from '@/components/seo'
import { Button, Card, Container, Input, LoadingState } from '@/components/ui'
import { QrScannerModal } from '@/components/ui/QrScannerModal'
import {
    useReportFuelQrMutation,
    useVerifyRedemptionMutation,
    useWorkerProfile,
} from '@/services/api/hooks/useLoyalty'
import { getApiErrorMessage } from '@/utils'

export const WorkerLoyaltyPage = () => {
    const [reportQr, setReportQr] = useState('')
    const [reportFeedback, setReportFeedback] = useState({ type: '', text: '' })
    const [verifyQr, setVerifyQr] = useState('')
    const [verifyFeedback, setVerifyFeedback] = useState({ type: '', text: '' })
    const [scannerMode, setScannerMode] = useState('')

    const { data: worker, isLoading, isError, error } = useWorkerProfile()
    const reportFuel = useReportFuelQrMutation()
    const verifyRedemption = useVerifyRedemptionMutation()

    const handleReportFuel = async (e) => {
        e.preventDefault()
        const trimmed = reportQr.trim()
        if (!trimmed) {
            setReportFeedback({ type: 'error', text: 'يرجى إدخال بيانات رمز QR' })
            return
        }
        setReportFeedback({ type: '', text: '' })
        try {
            const res = await reportFuel.mutateAsync({ qrCodeData: trimmed })
            setReportQr('')
            setReportFeedback({
                type: 'success',
                text: res?.ok ? 'تم تسجيل رمز الوقود بنجاح' : 'تمت العملية بنجاح',
            })
        } catch (err) {
            setReportFeedback({
                type: 'error',
                text: getApiErrorMessage(err) || 'تعذر تسجيل رمز الوقود',
            })
        }
    }

    const handleVerifyRedemption = async (e) => {
        e.preventDefault()
        const trimmed = verifyQr.trim()
        if (!trimmed) {
            setVerifyFeedback({ type: 'error', text: 'يرجى إدخال بيانات رمز الاستبدال (QR)' })
            return
        }
        setVerifyFeedback({ type: '', text: '' })
        try {
            const res = await verifyRedemption.mutateAsync({ qrCodeData: trimmed })
            setVerifyQr('')
            setVerifyFeedback({
                type: 'success',
                text: `تم التحقق: ${res?.reward?.title ?? res?.status ?? 'verified'} (${res?.pointsUsed ?? 0} نقطة)`,
            })
        } catch (err) {
            setVerifyFeedback({
                type: 'error',
                text: getApiErrorMessage(err) || 'تعذر التحقق من الاستبدال',
            })
        }
    }

    return (
        <>
            <Seo title="واجهة العامل — نقاط سرجا | سرجة" path="/loyalty/worker" noindex />
            <Container className="py-6 md:py-10">
                <h1 className="mb-6 text-start text-2xl font-bold text-dark md:text-3xl">
                    واجهة العامل — محطة سرجا
                </h1>

                {isLoading ? (
                    <LoadingState fullSection label="جاري التحقق من صلاحيات العامل..." />
                ) : isError || !worker ? (
                    <Card padding className="text-center">
                        <ShieldAlert className="mx-auto size-10 text-danger" aria-hidden />
                        <h2 className="mt-3 text-lg font-bold text-dark">
                            غير مصرح بالوصول إلى واجهة العامل
                        </h2>
                        <p className="mt-1 text-sm text-muted">
                            {getApiErrorMessage(error) || 'هذه الصفحة مخصصة لحسابات العمال المعتمدين فقط.'}
                        </p>
                    </Card>
                ) : (
                    <>
                        <Card padding className="mb-6">
                            <div className="flex items-center gap-3 text-start">
                                <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-dark text-gold-light">
                                    <Building2 className="size-6" aria-hidden />
                                </div>
                                <div>
                                    <p className="text-lg font-bold text-dark">
                                        {worker.outletName || 'منفذ سرجا'}
                                    </p>
                                    <p className="text-xs text-muted">
                                        النوع: {worker.outletType === 'gas_station' ? 'محطة وقود' : worker.outletType}
                                    </p>
                                </div>
                            </div>
                        </Card>

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <Card padding>
                                <div className="mb-3 flex items-center gap-2 text-start">
                                    <Fuel className="size-5 text-gold-dark" aria-hidden />
                                    <h2 className="text-lg font-bold text-dark">تسجيل رمز وقود (QR)</h2>
                                </div>
                                <form onSubmit={handleReportFuel} className="space-y-3">
                                    <Input
                                        id="worker-report-qr"
                                        placeholder="أدخل بيانات رمز QR"
                                        value={reportQr}
                                        onChange={(e) => setReportQr(e.target.value)}
                                        className="rounded-xl"
                                    />
                                    {reportFeedback.text && (
                                        <p
                                            className={`text-xs ${
                                                reportFeedback.type === 'error'
                                                    ? 'text-danger'
                                                    : 'text-success'
                                            }`}
                                            role={reportFeedback.type === 'error' ? 'alert' : 'status'}
                                        >
                                            {reportFeedback.text}
                                        </p>
                                    )}
                                    <div className="flex gap-2">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            className="icon-row shrink-0"
                                            onClick={() => setScannerMode('report')}
                                            disabled={reportFuel.isPending}
                                        >
                                            <Camera className="size-4" aria-hidden />
                                            مسح
                                        </Button>
                                        <Button
                                            type="submit"
                                            className="flex-1"
                                            loading={reportFuel.isPending}
                                            disabled={reportFuel.isPending}
                                        >
                                            إرسال التقرير
                                        </Button>
                                    </div>
                                </form>
                            </Card>

                            <Card padding>
                                <div className="mb-3 flex items-center gap-2 text-start">
                                    <QrCode className="size-5 text-gold-dark" aria-hidden />
                                    <h2 className="text-lg font-bold text-dark">التحقق من استبدال مكافأة</h2>
                                </div>
                                <form onSubmit={handleVerifyRedemption} className="space-y-3">
                                    <Input
                                        id="worker-verify-qr"
                                        placeholder="أدخل بيانات رمز الاستبدال (QR)"
                                        value={verifyQr}
                                        onChange={(e) => setVerifyQr(e.target.value)}
                                        className="rounded-xl"
                                    />
                                    {verifyFeedback.text && (
                                        <p
                                            className={`text-xs ${
                                                verifyFeedback.type === 'error'
                                                    ? 'text-danger'
                                                    : 'text-success'
                                            }`}
                                            role={verifyFeedback.type === 'error' ? 'alert' : 'status'}
                                        >
                                            {verifyFeedback.text}
                                        </p>
                                    )}
                                    <div className="flex gap-2">
                                        <Button
                                            type="button"
                                            variant="outline"
                                            className="icon-row shrink-0"
                                            onClick={() => setScannerMode('verify')}
                                            disabled={verifyRedemption.isPending}
                                        >
                                            <Camera className="size-4" aria-hidden />
                                            مسح
                                        </Button>
                                        <Button
                                            type="submit"
                                            variant="outline"
                                            className="flex-1"
                                            loading={verifyRedemption.isPending}
                                            disabled={verifyRedemption.isPending}
                                        >
                                            تحقق من الاستبدال
                                        </Button>
                                    </div>
                                </form>
                            </Card>
                        </div>

                        <QrScannerModal
                            open={Boolean(scannerMode)}
                            onClose={() => setScannerMode('')}
                            onScan={(qr) => {
                                if (scannerMode === 'report') setReportQr(qr)
                                else if (scannerMode === 'verify') setVerifyQr(qr)
                            }}
                            title={
                                scannerMode === 'report'
                                    ? 'مسح رمز QR للوقود'
                                    : 'مسح رمز استبدال المكافأة'
                            }
                        />
                    </>
                )}
            </Container>
        </>
    )
}
