import { BiCommentDetail } from 'react-icons/bi'
import { Attributes } from 'src/lib/analytics'
import { format } from 'timeago.js'
import { CardLink } from '../CardLink'
import { ClickableItem } from '../ClickableItem'
import { CardItemWithActions, CardItemWithActionsProps } from './CardItemWithActions'

const MAX_TAGS = 3
const compactNumber = new Intl.NumberFormat('en', { notation: 'compact' })

type DenseDetail = {
  label: React.ReactNode
  icon?: React.ReactNode
  title?: string
}

type DenseItemProps = Pick<
  CardItemWithActionsProps,
  'item' | 'source' | 'sourceType' | 'showBookmarkAction' | 'customActions' | 'containerClassName'
> & {
  description?: string
  points?: { icon: React.ReactNode; value?: number; label: string; color?: string }
  comments?: { count?: number; url?: string }
  /** Source-specific facts, shown between the counters and the age. */
  details?: DenseDetail[]
  publishedAt?: number | Date
  tags?: string[]
  language?: string
}

const Stat = ({
  icon,
  title,
  color,
  children,
}: Omit<DenseDetail, 'label'> & {
  color?: string
  children: React.ReactNode
}) => (
  <span className="inline-flex shrink-0 items-center gap-1" title={title} style={{ color }}>
    {icon}
    {children}
  </span>
)

/**
 * Row used by every source in the dense listing mode: title, one line of description when the
 * source has one, then the statistics in a fixed order. Zero counters are left out.
 */
export const DenseItem = ({
  item,
  source,
  description,
  points,
  comments,
  details = [],
  publishedAt,
  tags,
  language,
  containerClassName = '',
  ...actionsProps
}: DenseItemProps) => {
  const visibleTags = (tags || []).filter((tag) => tag && tag !== 'global').slice(0, MAX_TAGS)
  const analyticsAttributes = {
    [Attributes.TRIGERED_FROM]: 'card',
    [Attributes.TITLE]: item.title,
    [Attributes.LINK]: item.url,
    [Attributes.SOURCE]: source,
    ...(points && { [Attributes.POINTS]: points.value }),
    ...(language && { [Attributes.LANGUAGE]: language }),
  }
  const commentsStat = comments?.count ? (
    <Stat icon={<BiCommentDetail />} title={`${comments.count} comments`}>
      {compactNumber.format(comments.count)}
    </Stat>
  ) : null

  return (
    <CardItemWithActions
      {...actionsProps}
      item={item}
      source={source}
      hasMetadata={false}
      containerClassName={`px-3 py-1.5 ${containerClassName}`}
      cardItem={
        <>
          <CardLink link={item.url} analyticsAttributes={analyticsAttributes}>
            <span className="line-clamp-2 text-sm leading-5 break-words" title={item.title}>
              {item.title}
            </span>
          </CardLink>
          {description?.trim() && (
            <p className="m-0 truncate p-0 text-xs text-text-secondary" title={description}>
              {description}
            </p>
          )}
          <div className="flex items-center gap-3 overflow-hidden text-xs whitespace-nowrap text-text-secondary">
            {points?.value ? (
              <Stat
                icon={points.icon}
                color={points.color}
                title={`${points.value.toLocaleString('en')} ${points.label}`}
              >
                {compactNumber.format(points.value)}
              </Stat>
            ) : null}
            {commentsStat && comments?.url ? (
              <ClickableItem
                link={comments.url}
                className="shrink-0 text-inherit no-underline hover:text-text-primary"
                analyticsAttributes={{
                  ...analyticsAttributes,
                  [Attributes.TITLE]: `${item.title} comments`,
                  [Attributes.LINK]: comments.url,
                }}
              >
                {commentsStat}
              </ClickableItem>
            ) : (
              commentsStat
            )}
            {details.map((detail, index) => (
              <Stat key={index} icon={detail.icon} title={detail.title}>
                {detail.label}
              </Stat>
            ))}
            {publishedAt ? (
              <Stat title={new Date(publishedAt).toUTCString()}>
                {format(new Date(publishedAt))}
              </Stat>
            ) : null}
            {visibleTags.length > 0 && (
              <span className="min-w-0 truncate opacity-70">{visibleTags.join(' · ')}</span>
            )}
          </div>
        </>
      }
    />
  )
}
