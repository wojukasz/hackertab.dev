import { MdAccessTime } from 'react-icons/md'
import { CardItemWithActions, DenseItem, CardLink, PostMetadata, CardMetaItem } from 'src/components/Elements'
import { Attributes } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { Article, BaseItemPropsType } from 'src/types'
import { format } from 'timeago.js'

const ArticleItem = (props: BaseItemPropsType<Article>) => {
  const { item, selectedTag, analyticsTag } = props
  const { listingMode } = useUserPreferences()
  if (!item) {
    return null
  }
  if (listingMode === 'dense') {
    return (
      <DenseItem
        item={item}
        source={analyticsTag}
        sourceType="rss"
        publishedAt={item.published_at}
        language={selectedTag?.value}
      />
    )
  }

  return (
    <CardItemWithActions
      source={analyticsTag}
      sourceType="rss"
      item={item}
      cardItem={
        <>
          <CardLink
            link={item.url}
            analyticsAttributes={{
              [Attributes.TRIGERED_FROM]: 'card',
              [Attributes.TITLE]: item.title,
              [Attributes.LINK]: item.url,
              [Attributes.SOURCE]: analyticsTag,
              [Attributes.LANGUAGE]: selectedTag?.value,
            }}>
            <div>{item.title}</div>
          </CardLink>
          <>
            <PostMetadata as="p" layout="block">
              <CardMetaItem icon={<MdAccessTime />}>{format(new Date(item.published_at))}</CardMetaItem>
            </PostMetadata>
            {/* <p className="mt-2 m-0 flex flex-row flex-wrap items-center">
              <ColoredLanguagesBadge languages={item.tags.slice(0, 4)} />
            </p> */}
          </>
        </>
      }
    />
  )
}

export default ArticleItem
