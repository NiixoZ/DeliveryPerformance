import { Dialog, DialogPanel, Transition, TransitionChild } from '@headlessui/react';

const MAX_WIDTH = {
    sm: 'sm:max-w-sm',
    md: 'sm:max-w-md',
    lg: 'sm:max-w-lg',
    xl: 'sm:max-w-xl',
    '2xl': 'sm:max-w-2xl',
};

/**
 * Base modal (focus trap + ESC + scroll lock via headlessui, Solaris
 * styling on top). 'show'/'onClose'/'closeable'/'maxWidth'/'children' —
 * a drop-in replacement for the old Breeze Modal.
 */
export default function Modal({ children, show = false, maxWidth = '2xl', closeable = true, onClose = () => {} }) {
    const close = () => {
        if (closeable) onClose();
    };

    return (
        <Transition show={show} leave="duration-200">
            <Dialog as="div" className="fixed inset-0 z-[100] flex transform items-center overflow-y-auto px-4 py-6 sm:px-0" onClose={close}>
                <TransitionChild
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-[rgba(20,12,6,.55)] backdrop-blur-sm" />
                </TransitionChild>

                <TransitionChild
                    enter="ease-out duration-300"
                    enterFrom="opacity-0 translate-y-3 sm:scale-95"
                    enterTo="opacity-100 translate-y-0 sm:scale-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100 translate-y-0 sm:scale-100"
                    leaveTo="opacity-0 translate-y-3 sm:scale-95"
                >
                    <DialogPanel
                        className={`relative mb-6 w-full transform overflow-hidden rounded-[16px] border border-line bg-card shadow-warm transition-all sm:mx-auto ${MAX_WIDTH[maxWidth] ?? MAX_WIDTH['2xl']}`}
                    >
                        {children}
                    </DialogPanel>
                </TransitionChild>
            </Dialog>
        </Transition>
    );
}
