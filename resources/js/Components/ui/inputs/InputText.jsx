import { forwardRef } from 'react';
import { fieldClasses } from '@/Components/ui/inputs/fieldStyles';

/**
 * Plain text-like input (text/password/url/tel/date/...). This is the
 * base every other typed input (InputEmail, InputNumber, ...) is built
 * from. Controlled or uncontrolled — just forwards to a native <input>.
 */
const InputText = forwardRef(function InputText({ type = 'text', error = false, isFocused = false, className = '', ...rest }, ref) {
    return <input ref={ref} type={type} autoFocus={isFocused} className={fieldClasses({ error, className })} {...rest} />;
});

export default InputText;
