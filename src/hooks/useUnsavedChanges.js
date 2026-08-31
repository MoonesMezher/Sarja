import { useEffect } from 'react'
import { useBlocker } from 'react-router-dom'
import { CONFIRM_MESSAGES } from '@/constants/confirmMessages'
import { useConfirm } from '@/context/ConfirmContext'

/**
 * Confirm before leaving when the form is dirty.
 * @param {boolean} isDirty
 */
export const useUnsavedChanges = (isDirty) => {
    const confirm = useConfirm()
    const blocker = useBlocker(isDirty)

    useEffect(() => {
        if (blocker.state !== 'blocked') return
        let cancelled = false
        ;(async () => {
            const ok = await confirm(CONFIRM_MESSAGES.unsavedChanges)
            if (cancelled) return
            if (ok) blocker.proceed()
            else blocker.reset()
        })()
        return () => {
            cancelled = true
        }
    }, [blocker, confirm])

    useEffect(() => {
        if (!isDirty) return
        const onBeforeUnload = (e) => {
            e.preventDefault()
            e.returnValue = ''
        }
        window.addEventListener('beforeunload', onBeforeUnload)
        return () => window.removeEventListener('beforeunload', onBeforeUnload)
    }, [isDirty])
}
