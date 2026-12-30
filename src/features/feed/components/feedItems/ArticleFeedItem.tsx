import { MdAccessTime } from 'react-icons/md'
import { CardItemWithActions, DenseItem, PostMetadata, CardMetaItem } from 'src/components/Elements'
import { useUserPreferences } from 'src/stores/preferences'
import { ArticleFeedItemData, BaseItemPropsType } from 'src/types'
import { format } from 'timeago.js'
import { FeedItemHeader } from '../FeedItemHeader'
import { FeedItemSource } from '../FeedItemSource'

export const ArticleFeedItem = (props: BaseItemPropsType<ArticleFeedItemData>) => {
  const { item, analyticsTag, className } = props
  const { listingMode } = useUserPreferences()

  if (listingMode === 'dense') {
    return (
      <div className={className}>
        <DenseItem
          item={item}
          source={analyticsTag}
          containerClassName="flex-1"
          details={[{ label: <FeedItemSource source={item.source} /> }]}
          publishedAt={item.date}
          tags={item.tags}
        />
      </div>
    )
  }

  return (
    <div className={className}>
      <CardItemWithActions
        source={analyticsTag}
        item={item}
        containerClassName="flex-1 p-2"
        cardItem={
          <>
            <FeedItemHeader {...item} />
            {listingMode === 'compact' && (
              <PostMetadata>
                <CardMetaItem noWrap className="inline-flex items-center gap-1">
                  <FeedItemSource source={item.source} />
                </CardMetaItem>
              </PostMetadata>
            )}
            {listingMode === 'normal' && (
              <PostMetadata>
                <CardMetaItem noWrap className="inline-flex items-center gap-1">
                  <FeedItemSource source={item.source} />
                </CardMetaItem>
                <CardMetaItem noWrap title={new Date(item.date).toUTCString()} icon={<MdAccessTime />}>
                  {format(new Date(item.date))}
                </CardMetaItem>
              </PostMetadata>
            )}
          </>
        }
      />
    </div>
  )
}
