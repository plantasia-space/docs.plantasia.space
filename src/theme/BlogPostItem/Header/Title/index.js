import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import {withWhatsNewIcon} from '@site/src/components/whatsnew/icons';
import styles from './styles.module.css';

// Post title; What's new entries get their icon in front of it.
export default function BlogPostItemHeaderTitle({className}) {
  const {metadata, isBlogPostPage} = useBlogPost();
  const {permalink, title} = metadata;
  const TitleHeading = isBlogPostPage ? 'h1' : 'h2';
  const content = withWhatsNewIcon(permalink, title, '0.8em');
  return (
    <TitleHeading className={clsx(styles.title, className)}>
      {isBlogPostPage ? content : <Link to={permalink}>{content}</Link>}
    </TitleHeading>
  );
}
