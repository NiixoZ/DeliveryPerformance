import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2';
import useControllableState from '@/Components/ui/utils/useControllableState';
import cn from '@/Components/ui/utils/cn';

/**
 * Full-width single-slide carousel with prev/next arrows and dots.
 * `slides`: [{ tag, title, desc, bg, fg }] — `bg`/`fg` are CSS color values.
 */
export default function Carousel({ slides = [], value, defaultValue = 0, onChange, className }) {
    const [index, setIndex] = useControllableState({ value, defaultValue, onChange });
    const prev = () => setIndex((index - 1 + slides.length) % slides.length);
    const next = () => setIndex((index + 1) % slides.length);

    return (
        <div className={cn('bg-card border border-line rounded-[24px] p-[18px]', className)}>
            <div className="relative overflow-hidden rounded-[18px]">
                <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${index * 100}%)` }}>
                    {slides.map((slide) => (
                        <div
                            key={slide.title}
                            className="flex-none w-full min-h-[230px] px-10 py-9 flex flex-col justify-center relative overflow-hidden"
                            style={{ background: slide.bg, color: slide.fg }}
                        >
                            <span className="font-mono text-[11px] tracking-widest uppercase opacity-80 mb-3">{slide.tag}</span>
                            <div className="font-display font-bold text-[28px] leading-tight tracking-tight max-w-[70%]">{slide.title}</div>
                            {slide.desc && <p className="mt-3 text-sm leading-relaxed opacity-90 max-w-[60%]">{slide.desc}</p>}
                        </div>
                    ))}
                </div>
                <button
                    type="button"
                    onClick={prev}
                    data-cursor
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-[42px] h-[42px] rounded-full bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] backdrop-blur-sm border border-line text-ink flex items-center justify-center transition-colors duration-200 hover:bg-accent hover:text-accent-ink hover:border-accent"
                >
                    <HiChevronLeft />
                </button>
                <button
                    type="button"
                    onClick={next}
                    data-cursor
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-[42px] h-[42px] rounded-full bg-[color-mix(in_srgb,var(--bg)_85%,transparent)] backdrop-blur-sm border border-line text-ink flex items-center justify-center transition-colors duration-200 hover:bg-accent hover:text-accent-ink hover:border-accent"
                >
                    <HiChevronRight />
                </button>
            </div>
            <div className="flex items-center justify-center gap-2.5 pt-4 pb-1.5">
                {slides.map((slide, i) => (
                    <span
                        key={slide.title}
                        onClick={() => setIndex(i)}
                        data-cursor
                        className={cn('h-2 rounded-full cursor-pointer transition-all duration-300', i === index ? 'w-[26px] bg-accent' : 'w-2 bg-line')}
                    />
                ))}
            </div>
        </div>
    );
}
