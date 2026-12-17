import { HiSparkles } from 'react-icons/hi2';
import cn from '@/Components/ui/utils/cn';

/** Infinite scrolling accent banner, e.g. a strip of skill names or announcements. */
export default function Marquee({ items = [], className }) {
    const doubled = [...items, ...items];

    return (
        <div className={cn('overflow-hidden rounded-[16px] bg-ink py-4', className)}>
            <div className="flex w-max gap-10 animate-so-marquee">
                {doubled.map((item, i) => (
                    <span key={i} className="inline-flex items-center gap-2 font-display font-extrabold text-lg text-bg whitespace-nowrap">
                        {item} <HiSparkles className="text-accent" />
                    </span>
                ))}
            </div>
        </div>
    );
}
