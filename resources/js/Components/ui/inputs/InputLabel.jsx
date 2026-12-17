import Text from '@/Components/ui/text/Text';

/**
 * Label for a form field. Accepts either `value` (Breeze-style API) or
 * `children`.
 */
export default function InputLabel({ value, className = '', children, ...rest }) {
    return (
        <Text as="label" size="sm" weight="semibold" color="ink" className={className} {...rest}>
            {value ? value : children}
        </Text>
    );
}
