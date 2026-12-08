'use client';

import React from 'react';

/**
 * AnimatedCounter:
 * Renders the target stat directly (no 0+ initial state) so SSR HTML and
 * search crawlers always see the real numbers.
 */
export default function AnimatedCounter({
  target,
  prefix = '',
  suffix = '+',
  staticText = null, // for non-numeric like '24×7'
  className = '',
  style = {}
}) {
  if (staticText) {
    return (
      <span className={className} style={style}>
        {prefix}{staticText}
      </span>
    );
  }

  return (
    <span className={className} style={style}>
      {prefix}
      {Number(target || 0).toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}
