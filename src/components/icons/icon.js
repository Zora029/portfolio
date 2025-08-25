import React from 'react';
import PropTypes from 'prop-types';
import {
  IconAppStore,
  IconBookmark,
  IconCodepen,
  IconExternal,
  IconFolder,
  IconFork,
  IconGitHub,
  IconInstagram,
  IconLinkedin,
  IconLoader,
  IconLogo,
  IconPlayStore,
  IconStar,
  IconTwitter,
} from '@components/icons';

const Icon = ({ name, className }) => {
  switch (name) {
    case 'AppStore':
      return <IconAppStore className={className} />;
    case 'Bookmark':
      return <IconBookmark className={className} />;
    case 'Codepen':
      return <IconCodepen className={className} />;
    case 'External':
      return <IconExternal className={className} />;
    case 'Folder':
      return <IconFolder className={className} />;
    case 'Fork':
      return <IconFork className={className} />;
    case 'GitHub':
      return <IconGitHub className={className} />;
    case 'Instagram':
      return <IconInstagram className={className} />;
    case 'Linkedin':
      return <IconLinkedin className={className} />;
    case 'Loader':
      return <IconLoader className={className} />;
    case 'Logo':
      return <IconLogo className={className} />;
    case 'PlayStore':
      return <IconPlayStore className={className} />;
    case 'Star':
      return <IconStar className={className} />;
    case 'Twitter':
      return <IconTwitter className={className} />;
    default:
      return <IconExternal className={className} />;
  }
};

Icon.propTypes = {
  name: PropTypes.string.isRequired,
  className: PropTypes.string
};

export default Icon;
