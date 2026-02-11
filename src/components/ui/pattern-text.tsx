import React from 'react';
import { cn } from '@/lib/utils';

export function PatternText({ 	text = 'Text', 	className, 	...props }: Omit<React.ComponentProps<'p'>, 'children'> & { text: string }) {
	return (
		<p
			data-shadow={text}
			className={cn(
				'relative inline-block font-bold',
                'font-headline tracking-tighter',
				'[text-shadow:0.02em_0.02em_0_hsl(var(--background))]',
				'after:absolute after:top-0.5 after:left-0.5 after:-z-[1] after:content-[attr(data-shadow)]',
				'after:bg-repeat after:bg-clip-text after:text-transparent after:text-shadow-none',
                'after:[background-size:0.05em_0.05em]',
				'after:[background-image:linear-gradient(45deg,transparent_45%,currentColor_45%,currentColor_55%,transparent_0)]',
				'after:animate-shadanim',
				className,
			)}
			{...props}
		>
			{text}
		</p>
	);
}
