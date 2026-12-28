import { ArrowSquareOutIcon, MapPinIcon } from '@phosphor-icons/react'
import { type FC, memo, type ReactNode } from 'react'
import { useTranslations } from 'use-intl'
import { formatLocation } from '../../lib/location'
import { cn } from '../../lib/utils'
import type { Location } from '../../types/resume'
import { Markdown } from './Markdown'
import { TagList } from './TagList'

interface SectionCardProps {
	title?: string
	/**
	 * The title-row context, composed by the treatment — e.g. an AtLink
	 * ("at Acme") for an organization. One URL gets one link channel per
	 * entry: the subtitle or the action row, never both.
	 */
	subtitle?: ReactNode
	/** The 2.x schema allows a string or a location object */
	location?: string | Location
	/** Quiet context beside the location (e.g. an education `studyType`) */
	context?: string
	tags?: string[]
	highlights?: string[]
	summary?: string
	actionUrl?: string
	actionLabelKey?: string
	/** Screen-only garnish rendered beside the title (e.g. growth pill) */
	addonAfterTitle?: ReactNode
	className?: string
}

/**
 * A main-column entry: title + linked context, metadata row, then
 * narrative and highlights. Deliberately panel-less — the typographic
 * roles carry the structure (see `pro`'s rule: a treatment changes only
 * when the meaning changes).
 */
export const SectionCard: FC<SectionCardProps> = memo(
	({
		title,
		subtitle,
		location,
		context,
		tags,
		highlights,
		summary,
		actionUrl,
		actionLabelKey,
		addonAfterTitle,
		className,
	}) => {
		const t = useTranslations()

		// A 2.x location object renders as a compact line, like a string —
		// the theme-wide rule in `lib/location`, shared with the masthead.
		const locationText = formatLocation(location)

		return (
			<article className={cn(className)}>
				<div className='flex flex-col gap-1 print:gap-0.5'>
					{(title || subtitle) && (
						<div className='flex items-start justify-between gap-3 print:break-after-avoid'>
							<h3 className='quill-entry-title min-w-0 flex-1'>
								{title}
								{subtitle && (
									// The leading space is the title-row gap: subtitles
									// are either an AtLink or a bare role, neither padded.
									<span className='font-normal text-ink-3'>{' '}{subtitle}</span>
								)}
							</h3>
							{addonAfterTitle && (
								<div className='shrink-0 print:hidden'>{addonAfterTitle}</div>
							)}
						</div>
					)}

					{(locationText || context) && (
						<div className='quill-context flex items-center gap-1.5'>
							{locationText && (
								<>
									<MapPinIcon
										className='h-3.5 w-3.5 shrink-0 text-ink-4'
										aria-hidden='true'
									/>
									{locationText}
								</>
							)}
							{locationText && context && <span aria-hidden='true'>•</span>}
							{context}
						</div>
					)}

					{tags && tags.length > 0 && (
						<TagList className='mt-1.5 print:mt-1'>{tags}</TagList>
					)}

					{summary && (
						<div className='quill-body mt-2 print:mt-1.5'>
							<Markdown content={summary} metrics />
						</div>
					)}

					{highlights && highlights.length > 0 && (
						<ul className='mt-2 space-y-1.5 pl-4 print:mt-1.5 print:space-y-1 print:pl-3'>
							{highlights.map((highlight, i) => (
								<li
									key={i}
									className='quill-body list-disc marker:text-accent/70 print:break-inside-avoid'
								>
									<Markdown content={highlight} metrics />
								</li>
							))}
						</ul>
					)}

					{actionUrl && actionLabelKey && (
						<a
							href={actionUrl}
							target='_blank'
							rel='noopener noreferrer'
							className='mt-2 inline-flex items-center gap-1 text-[0.85rem] no-underline print:hidden'
						>
							{t(actionLabelKey)}
							<ArrowSquareOutIcon className='h-3 w-3' aria-hidden='true' />
						</a>
					)}
				</div>
			</article>
		)
	},
)
