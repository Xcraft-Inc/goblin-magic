import React from 'react';
import Widget from 'goblin-laboratory/widgets/widget';
import * as styles from './styles.js';

const IS_DEV = process.env.NODE_ENV === 'development';

/******************************************************************************/
export default class MagicBackground extends Widget {
  constructor() {
    super(...arguments);
    this.styles = styles;
    this.bannerRef = React.createRef();
  }

  componentDidMount() {
    if (process.env.NODE_ENV === 'development') {
      window.addEventListener('mousemove', this.handleMouseMove);
    }
  }

  componentWillUnmount() {
    window.removeEventListener('mousemove', this.handleMouseMove);
  }

  handleMouseMove = (e) => {
    const banner = this.bannerRef.current;
    if (!banner) {
      return;
    }
    const FADE_START = 60; // distance en px sous laquelle l'opacité est minimale
    const FADE_END = 120; // distance en px au-dessus de laquelle l'opacité est pleine
    const MIN_OPACITY = 0.2;

    const rect = banner.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dist = Math.hypot(e.clientX - cx, e.clientY - cy);
    const t = Math.max(
      0,
      Math.min(1, (dist - FADE_START) / (FADE_END - FADE_START))
    );
    banner.style.opacity = MIN_OPACITY + (1 - MIN_OPACITY) * t;
  };

  render() {
    return (
      <div className={this.styles.classNames.main}>
        {IS_DEV ? (
          <div
            ref={this.bannerRef}
            className={this.styles.classNames.devBanner}
          >
            DEVELOPMENT
          </div>
        ) : null}
        {this.props.children}
      </div>
    );
  }
}
