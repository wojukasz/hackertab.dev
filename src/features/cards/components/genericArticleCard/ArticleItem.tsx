import { MdAccessTime } from 'react-icons/md'
import {
  CardItemWithActions,
  DenseItem,
  CardLink,
  CardMetaContainer,
  CardMetaItem,
  PostMetadata,
  ColoredLanguagesBadge,
} from 'src/components/Elements'
import { Attributes } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { Article, BaseItemPropsType } from 'src/types'
import { format } from 'timeago.js'

const ArticleItem = (props: BaseItemPropsType<Article>) => {
  const { item, selectedTag, analyticsTag } = props
  const { listingMode } = useUserPreferences()

  if (listingMode === 'dense') {
    return (
      <DenseItem
        item={item}
        source={analyticsTag}
        publishedAt={item.published_at}
        tags={item.tags}
        language={selectedTag?.value}
      />
    )
  }

  return (
    <CardItemWithActions
      source={analyticsTag}
      item={item}
      hasMetadata={listingMode === 'normal'}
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
            }}
          >
            <div>{item.title}</div>
          </CardLink>
          {listingMode === 'normal' && (
            <>
              <PostMetadata as="p" layout="block">
                <CardMetaItem icon={<MdAccessTime />}>
                  {format(new Date(item.published_at))}
                </CardMetaItem>
              </PostMetadata>
              {item.tags?.length > 0 && (
                <CardMetaContainer className="post-tags">
                  <ColoredLanguagesBadge languages={item.tags} />
                </CardMetaContainer>
              )}
            </>
          )}
        </>
      }
    />
  )
}

export default ArticleItem
