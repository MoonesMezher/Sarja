/** Arabic messages for known API error codes. */
const ARABIC_BY_CODE = {
    OFFICE_NOT_FOUND: 'لم يتم العثور على مكتب المسؤول المرتبط بالحساب',
    LISTING_NOT_FOUND: 'المنشور غير موجود',
    USER_NOT_FOUND: 'المستخدم غير موجود',
    USER_ALREADY_EXISTS: 'البريد الإلكتروني أو رقم الهاتف مستخدم مسبقاً',
    INVALID_CREDENTIALS: 'رقم الهاتف أو كلمة المرور غير صحيحة',
    INVALID_PASSWORD: 'كلمة المرور الحالية غير صحيحة',
    INVALID_IMAGE_UPLOAD: 'تعذر رفع الصور. تحقق من الملفات وحاول مجدداً',
    IMAGE_NOT_FOUND: 'الصورة غير موجودة',
    UNAUTHORIZED: 'يجب تسجيل الدخول للمتابعة',
    FORBIDDEN: 'ليس لديك صلاحية لتنفيذ هذا الإجراء',
    VALIDATION_ERROR: 'البيانات المدخلة غير صحيحة',
    CONFLICT: 'تعارض في البيانات',
    NETWORK_ERROR: 'تعذر الاتصال بالخادم. تحقق من الإنترنت وحاول مجدداً.',
    INTERNAL_ERROR: 'حدث خطأ في الخادم. حاول لاحقاً',
    UNKNOWN_ERROR: 'حدث خطأ غير متوقع',
}

/**
 * Prefer Arabic copy for known codes; otherwise surface safe API message.
 * Never expose stacks, tokens, or passwords.
 * @param {unknown} error
 */
export const getApiErrorMessage = (error) => {
    if (!error) return 'حدث خطأ غير متوقع'

    const code = typeof error === 'object' && error && 'code' in error ? error.code : null
    if (code && ARABIC_BY_CODE[code]) return ARABIC_BY_CODE[code]

    const statusCode =
        typeof error === 'object' && error && 'statusCode' in error ? error.statusCode : null

    if (statusCode === 401) return ARABIC_BY_CODE.UNAUTHORIZED
    if (statusCode === 403) return ARABIC_BY_CODE.FORBIDDEN
    if (statusCode === 404) return 'المورد المطلوب غير موجود'
    if (statusCode === 409) return ARABIC_BY_CODE.USER_ALREADY_EXISTS
    if (statusCode === 429) return 'تم تجاوز الحد المسموح من المحاولات. حاول لاحقاً.'
    if (statusCode >= 500) return ARABIC_BY_CODE.INTERNAL_ERROR

    if (typeof error === 'object' && error && 'message' in error && error.message) {
        const msg = String(error.message)
        // Block accidental sensitive leakage
        if (/bearer|jwt|password|authorization|stack/i.test(msg)) {
            return 'حدث خطأ غير متوقع'
        }
        return msg
    }
    if (typeof error === 'string') return error
    return 'حدث خطأ غير متوقع'
}
