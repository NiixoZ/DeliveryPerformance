import { forwardRef } from 'react';
import InputText from '@/Components/ui/inputs/InputText';
import cn from '@/Components/ui/utils/cn';

/** Numeric input, rendered in the mono family like the Solaris "années d'xp" field. */
const InputNumber = forwardRef(function InputNumber({ className, ...rest }, ref) {
    return <InputText ref={ref} type="number" className={cn('font-mono', className)} {...rest} />;
});

export default InputNumber;
