import {
  CardItemWithActions,
  DenseItem,
  CardLink,
  CardMetaContainer,
  CardMetaItem,
  ColoredLanguagesBadge,
  PostMetadata,
} from 'src/components/Elements'

import { VscRepoForked, VscStarFull } from 'react-icons/vsc'
import { dateRanges } from 'src/config'
import { Attributes } from 'src/lib/analytics'
import { useUserPreferences } from 'src/stores/preferences'
import { BaseItemPropsType, Repository } from 'src/types'

function numberWithCommas(x: number | string) {
  return x.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

const RepoItem = ({
  item,
  selectedTag,
  dateRange = '',
  analyticsTag,
}: BaseItemPropsType<Repository>) => {
  const { listingMode } = useUserPreferences()
  const rangeLabel = dateRange
    ? dateRanges.find((d) => d.value === dateRange)?.label.toLowerCase()
    : 'today'

  if (listingMode === 'dense') {
    return (
      <DenseItem
        item={{ title: `${item.owner}/${item.name}`, url: item.url, id: item.id.toString() }}
        source={analyticsTag}
        description={item.description}
        points={{ icon: <VscStarFull />, value: item.stars_count, label: 'stars' }}
        details={[
          ...(item.stars_in_range
            ? [{ label: `+${numberWithCommas(item.stars_in_range)} ${rangeLabel}` }]
            : []),
          ...(item.forks_count
            ? [
                {
                  icon: <VscRepoForked />,
                  label: numberWithCommas(item.forks_count),
                  title: `${numberWithCommas(item.forks_count)} forks`,
                },
              ]
            : []),
        ]}
        tags={[item.technology]}
        language={selectedTag?.value}
      />
    )
  }

  return (
    <CardItemWithActions
      source={analyticsTag}
      hasMetadata={listingMode === 'normal'}
      item={{
        title: `${item.owner}/${item.name}`,
        url: item.url,
        id: item.id.toString(),
      }}
      cardItem={
        <>
          <CardLink
            className="items-center text-[#0366d6]"
            link={item.url}
            analyticsAttributes={{
              [Attributes.POINTS]: item.stars_count,
              [Attributes.TRIGERED_FROM]: 'card',
              [Attributes.TITLE]: item.name,
              [Attributes.LINK]: item.url,
              [Attributes.SOURCE]: analyticsTag,
              [Attributes.LANGUAGE]: selectedTag?.value,
            }}>
            <img
              src={`https://github.com/${item.owner}.png?size=64`}
              className="mr-1.5 inline-block size-4 rounded align-middle"
            />
            {item.owner}/{item.name}
          </CardLink>
          <CardMetaContainer as="p" layout="block" className="my-2">
            {item.description}
          </CardMetaContainer>
          {listingMode === 'normal' && (
            <>
              <PostMetadata>
                {numberWithCommas(item.stars_count) && (
                  <CardMetaItem noWrap icon={<VscStarFull />}>
                    {numberWithCommas(item.stars_count)} stars
                  </CardMetaItem>
                )}
                {item.stars_in_range !== undefined && (
                  <CardMetaItem noWrap icon={<VscStarFull />}>
                    {numberWithCommas(item.stars_in_range || 0)} stars {rangeLabel}
                  </CardMetaItem>
                )}
                {item.forks_count !== undefined && (
                  <CardMetaItem noWrap icon={<VscRepoForked />}>
                    {numberWithCommas(item.forks_count)} forks
                  </CardMetaItem>
                )}
              </PostMetadata>
              {item.technology && (
                <CardMetaContainer className="post-tags">
                  <ColoredLanguagesBadge languages={[item.technology]} />
                </CardMetaContainer>
              )}
            </>
          )}
        </>
      }
    />
  )
}

export default RepoItem
