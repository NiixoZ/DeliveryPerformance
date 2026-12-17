import { forwardRef } from 'react';
import { HiEnvelope } from 'react-icons/hi2';
import IconField from '@/Components/ui/inputs/IconField';

/** Email input with a leading mail icon inside the bordered group. */
const InputEmail = forwardRef(function InputEmail({ error = false, className, ...rest }, ref) {
    return <IconField icon={<HiEnvelope />} error={error} className={className} inputProps={{ type: 'email', ref, ...rest }} />;
});

export default InputEmail;
