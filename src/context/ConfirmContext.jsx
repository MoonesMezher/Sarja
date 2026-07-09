import { createContext, useCallback, useContext, useMemo, useRef, useState } from 'react'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'

/** @typedef {Omit<import('react').ComponentProps<typeof ConfirmDialog>, 'open' | 'onClose' | 'onConfirm'>} ConfirmOptions */

/** @type {import('react').Context<{ confirm: (options?: ConfirmOptions) => Promise<boolean> } | null>} */
const ConfirmContext = createContext(null)

export const ConfirmProvider = ({ children }) => {
    const [state, setState] = useState({ open: false, options: {} })
    const resolveRef = useRef(null)

    const confirm = useCallback(
        /** @param {ConfirmOptions} options */
        (options = {}) =>
            new Promise((resolve) => {
                resolveRef.current = resolve
                setState({ open: true, options })
            }),
        [],
    )

    const handleClose = useCallback(() => {
        setState((current) => ({ ...current, open: false }))
        resolveRef.current?.(false)
        resolveRef.current = null
    }, [])

    const handleConfirm = useCallback(() => {
        setState((current) => ({ ...current, open: false }))
        resolveRef.current?.(true)
        resolveRef.current = null
    }, [])

    const value = useMemo(() => ({ confirm }), [confirm])

    return (
        <ConfirmContext.Provider value={value}>
            {children}
            <ConfirmDialog
                open={state.open}
                onClose={handleClose}
                onConfirm={handleConfirm}
                {...state.options}
            />
        </ConfirmContext.Provider>
    )
}

export const useConfirm = () => {
    const context = useContext(ConfirmContext)
    if (!context) {
        throw new Error('useConfirm must be used within ConfirmProvider')
    }
    return context.confirm
}
