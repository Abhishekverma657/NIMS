'use client';

import React from 'react';
import NextLink from 'next/link';
import {
  usePathname,
  useRouter,
  useParams as useNextParams,
  useSearchParams as useNextSearchParams,
} from 'next/navigation';

export function Link({ to, href, ...props }) {
  return <NextLink href={href ?? to ?? '/'} {...props} />;
}

export function useLocation() {
  const pathname = usePathname() || '/';
  const [hash, setHash] = React.useState('');

  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      setHash(window.location.hash || '');
    }
  }, [pathname]);

  return {
    pathname,
    hash,
    search: typeof window !== 'undefined' ? window.location.search : '',
  };
}

export function useNavigate() {
  const router = useRouter();
  return React.useCallback(
    (to, options) => {
      if (typeof to === 'number') {
        if (to === -1) router.back();
        else router.forward();
        return;
      }
      if (options?.replace) {
        router.replace(to);
      } else {
        router.push(to);
      }
    },
    [router]
  );
}

export function useParams() {
  return useNextParams();
}

export function useSearchParams() {
  const searchParams = useNextSearchParams();
  const router = useRouter();
  const pathname = usePathname() || '/';

  const setSearchParams = React.useCallback(
    (nextInit) => {
      const params =
        nextInit instanceof URLSearchParams
          ? nextInit
          : new URLSearchParams(nextInit);
      const qs = params.toString();
      router.replace(qs ? `${pathname}?${qs}` : pathname);
    },
    [pathname, router]
  );

  return [searchParams, setSearchParams];
}
