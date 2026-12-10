import React from 'react';
import Content from '@theme-original/BlogSidebar/Content';
import {withWhatsNewIcon} from '@site/src/components/whatsnew/icons';

// "All releases" list: each What's new entry shows its icon before the title.
export default function ContentWrapper({items, ...props}) {
  const withIcons = items.map((item) => ({
    ...item,
    title: withWhatsNewIcon(item.permalink, item.title, '1.1em'),
  }));
  return <Content items={withIcons} {...props} />;
}
