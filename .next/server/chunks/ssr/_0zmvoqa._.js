module.exports = [
  97252,
  a => {
    'use strict'
    a.s(['default', () => b])
    let b = (0, a.i(11857).registerClientReference)(
      function () {
        throw Error(
          "Attempted to call the default export of [project]/src/components/Navbar/Navbar.tsx <module evaluation> from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
        )
      },
      '[project]/src/components/Navbar/Navbar.tsx <module evaluation>',
      'default'
    )
  },
  39187,
  a => {
    'use strict'
    a.s(['default', () => b])
    let b = (0, a.i(11857).registerClientReference)(
      function () {
        throw Error(
          "Attempted to call the default export of [project]/src/components/Navbar/Navbar.tsx from the server, but it's on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component."
        )
      },
      '[project]/src/components/Navbar/Navbar.tsx',
      'default'
    )
  },
  30962,
  a => {
    'use strict'
    a.i(97252)
    var b = a.i(39187)
    a.n(b)
  },
  16426,
  (a, b, c) => {
    'use strict'
    Object.defineProperty(c, '__esModule', { value: !0 }),
      Object.defineProperty(c, 'warnOnce', {
        enumerable: !0,
        get: function () {
          return d
        }
      })
    let d = a => {}
  },
  29945,
  (a, b, c) => {
    'use strict'
    let d
    Object.defineProperty(c, '__esModule', { value: !0 })
    var e = {
      getAssetToken: function () {
        return i
      },
      getAssetTokenQuery: function () {
        return j
      },
      getDeploymentId: function () {
        return g
      },
      getDeploymentIdQuery: function () {
        return h
      }
    }
    for (var f in e) Object.defineProperty(c, f, { enumerable: !0, get: e[f] })
    function g () {
      return d
    }
    function h (a = !1) {
      return d ? `${a ? '&' : '?'}dpl=${d}` : ''
    }
    function i () {
      return !1
    }
    function j (a = !1) {
      return ''
    }
    d = void 0
  },
  1359,
  (a, b, c) => {
    'use strict'
    function d ({
      widthInt: a,
      heightInt: b,
      blurWidth: c,
      blurHeight: e,
      blurDataURL: f,
      objectFit: g
    }) {
      let h = c ? 40 * c : a,
        i = e ? 40 * e : b,
        j = h && i ? `viewBox='0 0 ${h} ${i}'` : ''
      return `%3Csvg xmlns='http://www.w3.org/2000/svg' ${j}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${
        j
          ? 'none'
          : 'contain' === g
          ? 'xMidYMid'
          : 'cover' === g
          ? 'xMidYMid slice'
          : 'none'
      }' style='filter: url(%23b);' href='${f}'/%3E%3C/svg%3E`
    }
    Object.defineProperty(c, '__esModule', { value: !0 }),
      Object.defineProperty(c, 'getImageBlurSvg', {
        enumerable: !0,
        get: function () {
          return d
        }
      })
  },
  53549,
  (a, b, c) => {
    'use strict'
    Object.defineProperty(c, '__esModule', { value: !0 })
    var d = {
      VALID_LOADERS: function () {
        return f
      },
      imageConfigDefault: function () {
        return g
      }
    }
    for (var e in d) Object.defineProperty(c, e, { enumerable: !0, get: d[e] })
    let f = ['default', 'imgix', 'cloudinary', 'akamai', 'custom'],
      g = {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [32, 48, 64, 96, 128, 256, 384],
        path: '/_next/image',
        loader: 'default',
        loaderFile: '',
        domains: [],
        disableStaticImages: !1,
        minimumCacheTTL: 14400,
        formats: ['image/webp'],
        maximumDiskCacheSize: void 0,
        maximumRedirects: 3,
        maximumResponseBody: 5e7,
        dangerouslyAllowLocalIP: !1,
        dangerouslyAllowSVG: !1,
        contentSecurityPolicy: "script-src 'none'; frame-src 'none'; sandbox;",
        contentDispositionType: 'attachment',
        localPatterns: void 0,
        remotePatterns: [],
        qualities: [75],
        unoptimized: !1,
        customCacheHandler: !1
      }
  },
  87713,
  (a, b, c) => {
    'use strict'
    Object.defineProperty(c, '__esModule', { value: !0 }),
      Object.defineProperty(c, 'getImgProps', {
        enumerable: !0,
        get: function () {
          return j
        }
      }),
      a.r(16426)
    let d = a.r(29945),
      e = a.r(1359),
      f = a.r(53549),
      g = ['-moz-initial', 'fill', 'none', 'scale-down', void 0]
    function h (a) {
      return void 0 !== a.default
    }
    function i (a) {
      return void 0 === a
        ? a
        : 'number' == typeof a
        ? Number.isFinite(a)
          ? a
          : NaN
        : 'string' == typeof a && /^[0-9]+$/.test(a)
        ? parseInt(a, 10)
        : NaN
    }
    function j (
      {
        src: a,
        sizes: b,
        unoptimized: c = !1,
        priority: k = !1,
        preload: l = !1,
        loading: m,
        className: n,
        quality: o,
        width: p,
        height: q,
        fill: r = !1,
        style: s,
        overrideSrc: t,
        onLoad: u,
        onLoadingComplete: v,
        placeholder: w = 'empty',
        blurDataURL: x,
        fetchPriority: y,
        decoding: z = 'async',
        layout: A,
        objectFit: B,
        objectPosition: C,
        lazyBoundary: D,
        lazyRoot: E,
        ...F
      },
      G
    ) {
      var H
      let I,
        J,
        K,
        { imgConf: L, showAltText: M, blurComplete: N, defaultLoader: O } = G,
        P = L || f.imageConfigDefault
      if ('allSizes' in P) I = P
      else {
        let a = [...P.deviceSizes, ...P.imageSizes].sort((a, b) => a - b),
          b = P.deviceSizes.sort((a, b) => a - b),
          c = P.qualities?.sort((a, b) => a - b)
        I = { ...P, allSizes: a, deviceSizes: b, qualities: c }
      }
      if (void 0 === O)
        throw Object.defineProperty(
          Error(
            'images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config'
          ),
          '__NEXT_ERROR_CODE',
          { value: 'E163', enumerable: !1, configurable: !0 }
        )
      let Q = F.loader || O
      delete F.loader, delete F.srcSet
      let R = '__next_img_default' in Q
      if (R) {
        if ('custom' === I.loader)
          throw Object.defineProperty(
            Error(`Image with src "${a}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`),
            '__NEXT_ERROR_CODE',
            { value: 'E252', enumerable: !1, configurable: !0 }
          )
      } else {
        let a = Q
        Q = b => {
          let { config: c, ...d } = b
          return a(d)
        }
      }
      if (A) {
        'fill' === A && (r = !0)
        let a = {
          intrinsic: { maxWidth: '100%', height: 'auto' },
          responsive: { width: '100%', height: 'auto' }
        }[A]
        a && (s = { ...s, ...a })
        let c = { responsive: '100vw', fill: '100vw' }[A]
        c && !b && (b = c)
      }
      let S = '',
        T = i(p),
        U = i(q)
      if ((H = a) && 'object' == typeof H && (h(H) || void 0 !== H.src)) {
        let b = h(a) ? a.default : a
        if (!b.src)
          throw Object.defineProperty(
            Error(
              `An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(
                b
              )}`
            ),
            '__NEXT_ERROR_CODE',
            { value: 'E460', enumerable: !1, configurable: !0 }
          )
        if (!b.height || !b.width)
          throw Object.defineProperty(
            Error(
              `An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(
                b
              )}`
            ),
            '__NEXT_ERROR_CODE',
            { value: 'E48', enumerable: !1, configurable: !0 }
          )
        if (
          ((J = b.blurWidth),
          (K = b.blurHeight),
          (x = x || b.blurDataURL),
          (S = b.src),
          !r)
        )
          if (T || U) {
            if (T && !U) {
              let a = T / b.width
              U = Math.round(b.height * a)
            } else if (!T && U) {
              let a = U / b.height
              T = Math.round(b.width * a)
            }
          } else (T = b.width), (U = b.height)
      }
      let V = !k && !l && ('lazy' === m || void 0 === m)
      ;(!(a = 'string' == typeof a ? a : S) ||
        a.startsWith('data:') ||
        a.startsWith('blob:')) &&
        ((c = !0), (V = !1)),
        I.unoptimized && (c = !0),
        R &&
          !I.dangerouslyAllowSVG &&
          a.split('?', 1)[0].endsWith('.svg') &&
          (c = !0)
      let W = i(o),
        X = Object.assign(
          r
            ? {
                position: 'absolute',
                height: '100%',
                width: '100%',
                left: 0,
                top: 0,
                right: 0,
                bottom: 0,
                objectFit: B,
                objectPosition: C
              }
            : {},
          M ? {} : { color: 'transparent' },
          s
        ),
        Y =
          N || 'empty' === w
            ? null
            : 'blur' === w
            ? `url("data:image/svg+xml;charset=utf-8,${(0, e.getImageBlurSvg)({
                widthInt: T,
                heightInt: U,
                blurWidth: J,
                blurHeight: K,
                blurDataURL: x || '',
                objectFit: X.objectFit
              })}")`
            : `url("${w}")`,
        Z = g.includes(X.objectFit)
          ? 'fill' === X.objectFit
            ? '100% 100%'
            : 'cover'
          : X.objectFit,
        $ = Y
          ? {
              backgroundSize: Z,
              backgroundPosition: X.objectPosition || '50% 50%',
              backgroundRepeat: 'no-repeat',
              backgroundImage: Y
            }
          : {},
        _ = (function ({
          config: a,
          src: b,
          unoptimized: c,
          width: e,
          quality: f,
          sizes: g,
          loader: h
        }) {
          if (c) {
            if (b.startsWith('/') && !b.startsWith('//')) {
              let a = (0, d.getDeploymentId)()
              if (a) {
                let c = b.indexOf('?')
                if (-1 !== c) {
                  let d = new URLSearchParams(b.slice(c + 1))
                  d.get('dpl') ||
                    (d.append('dpl', a),
                    (b = b.slice(0, c) + '?' + d.toString()))
                } else b += `?dpl=${a}`
              }
            }
            return { src: b, srcSet: void 0, sizes: void 0 }
          }
          let { widths: i, kind: j } = (function (
              { deviceSizes: a, allSizes: b },
              c,
              d
            ) {
              if (d) {
                let c = /(^|\s)(1?\d?\d)vw/g,
                  e = []
                for (let a; (a = c.exec(d)); ) e.push(parseInt(a[2]))
                if (e.length) {
                  let c = 0.01 * Math.min(...e)
                  return { widths: b.filter(b => b >= a[0] * c), kind: 'w' }
                }
                return { widths: b, kind: 'w' }
              }
              return 'number' != typeof c
                ? { widths: a, kind: 'w' }
                : {
                    widths: [
                      ...new Set(
                        [c, 2 * c].map(
                          a => b.find(b => b >= a) || b[b.length - 1]
                        )
                      )
                    ],
                    kind: 'x'
                  }
            })(a, e, g),
            k = i.length - 1
          return {
            sizes: g || 'w' !== j ? g : '100vw',
            srcSet: i
              .map(
                (c, d) =>
                  `${h({ config: a, src: b, quality: f, width: c })} ${
                    'w' === j ? c : d + 1
                  }${j}`
              )
              .join(', '),
            src: h({ config: a, src: b, quality: f, width: i[k] })
          }
        })({
          config: I,
          src: a,
          unoptimized: c,
          width: T,
          quality: W,
          sizes: b,
          loader: Q
        }),
        aa = V ? 'lazy' : m
      return {
        props: {
          ...F,
          loading: aa,
          fetchPriority: y,
          width: T,
          height: U,
          decoding: z,
          className: n,
          style: { ...X, ...$ },
          sizes: _.sizes,
          srcSet: _.srcSet,
          src: t || _.src
        },
        meta: { unoptimized: c, preload: l || k, placeholder: w, fill: r }
      }
    }
  },
  42377,
  (a, b, c) => {
    let { createClientModuleProxy: d } = a.r(11857)
    a.n(
      d(
        '[project]/node_modules/next/dist/client/image-component.js <module evaluation>'
      )
    )
  },
  43489,
  (a, b, c) => {
    let { createClientModuleProxy: d } = a.r(11857)
    a.n(d('[project]/node_modules/next/dist/client/image-component.js'))
  },
  18409,
  a => {
    'use strict'
    a.i(42377)
    var b = a.i(43489)
    a.n(b)
  },
  53200,
  (a, b, c) => {
    'use strict'
    function d (a, b) {
      let c = a || 75
      return b?.qualities?.length
        ? b.qualities.reduce(
            (a, b) => (Math.abs(b - c) < Math.abs(a - c) ? b : a),
            b.qualities[0]
          )
        : c
    }
    Object.defineProperty(c, '__esModule', { value: !0 }),
      Object.defineProperty(c, 'findClosestQuality', {
        enumerable: !0,
        get: function () {
          return d
        }
      })
  },
  37763,
  (a, b, c) => {
    'use strict'
    Object.defineProperty(c, '__esModule', { value: !0 }),
      Object.defineProperty(c, 'default', {
        enumerable: !0,
        get: function () {
          return g
        }
      })
    let d = a.r(53200),
      e = a.r(29945)
    function f ({ config: a, src: b, width: c, quality: g }) {
      let h = (0, e.getDeploymentId)()
      if (b.startsWith('/') && !b.startsWith('//')) {
        let a = b.indexOf('?')
        if (-1 !== a) {
          let c = new URLSearchParams(b.slice(a + 1)),
            d = c.get('dpl')
          if (d) {
            ;(h = d), c.delete('dpl')
            let e = c.toString()
            b = b.slice(0, a) + (e ? '?' + e : '')
          }
        }
      }
      if (
        b.startsWith('/') &&
        b.includes('?') &&
        a.localPatterns?.length === 1 &&
        '**' === a.localPatterns[0].pathname &&
        '' === a.localPatterns[0].search
      )
        throw Object.defineProperty(
          Error(`Image with src "${b}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`),
          '__NEXT_ERROR_CODE',
          { value: 'E871', enumerable: !1, configurable: !0 }
        )
      let i = (0, d.findClosestQuality)(g, a)
      return `${a.path}?url=${encodeURIComponent(b)}&w=${c}&q=${i}${
        b.startsWith('/') && h ? `&dpl=${h}` : ''
      }`
    }
    f.__next_img_default = !0
    let g = f
  },
  50858,
  (a, b, c) => {
    'use strict'
    Object.defineProperty(c, '__esModule', { value: !0 })
    var d = {
      default: function () {
        return k
      },
      getImageProps: function () {
        return j
      }
    }
    for (var e in d) Object.defineProperty(c, e, { enumerable: !0, get: d[e] })
    let f = a.r(71029),
      g = a.r(87713),
      h = a.r(18409),
      i = f._(a.r(37763))
    function j (a) {
      let { props: b } = (0, g.getImgProps)(a, {
        defaultLoader: i.default,
        imgConf: {
          deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
          imageSizes: [32, 48, 64, 96, 128, 256, 384],
          qualities: [75],
          path: '/_next/image',
          loader: 'default',
          dangerouslyAllowSVG: !1,
          unoptimized: !1
        }
      })
      for (let [a, c] of Object.entries(b)) void 0 === c && delete b[a]
      return { props: b }
    }
    let k = h.Image
  },
  3236,
  (a, b, c) => {
    b.exports = a.r(50858)
  },
  64240,
  (a, b, c) => {
    'use strict'
    function d (a) {
      if ('function' != typeof WeakMap) return null
      var b = new WeakMap(),
        c = new WeakMap()
      return (d = function (a) {
        return a ? c : b
      })(a)
    }
    c._ = function (a, b) {
      if (!b && a && a.__esModule) return a
      if (null === a || ('object' != typeof a && 'function' != typeof a))
        return { default: a }
      var c = d(b)
      if (c && c.has(a)) return c.get(a)
      var e = { __proto__: null },
        f = Object.defineProperty && Object.getOwnPropertyDescriptor
      for (var g in a)
        if ('default' !== g && Object.prototype.hasOwnProperty.call(a, g)) {
          var h = f ? Object.getOwnPropertyDescriptor(a, g) : null
          h && (h.get || h.set) ? Object.defineProperty(e, g, h) : (e[g] = a[g])
        }
      return (e.default = a), c && c.set(a, e), e
    }
  },
  790,
  (a, b, c) => {
    let { createClientModuleProxy: d } = a.r(11857)
    a.n(
      d(
        '[project]/node_modules/next/dist/client/app-dir/link.js <module evaluation>'
      )
    )
  },
  84707,
  (a, b, c) => {
    let { createClientModuleProxy: d } = a.r(11857)
    a.n(d('[project]/node_modules/next/dist/client/app-dir/link.js'))
  },
  97647,
  a => {
    'use strict'
    a.i(790)
    var b = a.i(84707)
    a.n(b)
  },
  95936,
  (a, b, c) => {
    'use strict'
    Object.defineProperty(c, '__esModule', { value: !0 })
    var d = {
      default: function () {
        return i
      },
      useLinkStatus: function () {
        return h.useLinkStatus
      }
    }
    for (var e in d) Object.defineProperty(c, e, { enumerable: !0, get: d[e] })
    let f = a.r(64240),
      g = a.r(7997),
      h = f._(a.r(97647))
    function i (a) {
      let b = a.legacyBehavior,
        c =
          'string' == typeof a.children ||
          'number' == typeof a.children ||
          'string' == typeof a.children?.type,
        d = a.children?.type?.$$typeof === Symbol.for('react.client.reference')
      return (
        !b ||
          c ||
          d ||
          (a.children?.type?.$$typeof === Symbol.for('react.lazy')
            ? console.error(
                "Using a Lazy Component as a direct child of `<Link legacyBehavior>` from a Server Component is not supported. If you need legacyBehavior, wrap your Lazy Component in a Client Component that renders the Link's `<a>` tag."
              )
            : console.error(
                "Using a Server Component as a direct child of `<Link legacyBehavior>` is not supported. If you need legacyBehavior, wrap your Server Component in a Client Component that renders the Link's `<a>` tag."
              )),
        (0, g.jsx)(h.default, { ...a })
      )
    }
    ;('function' == typeof c.default ||
      ('object' == typeof c.default && null !== c.default)) &&
      void 0 === c.default.__esModule &&
      (Object.defineProperty(c.default, '__esModule', { value: !0 }),
      Object.assign(c.default, c),
      (b.exports = c.default))
  },
  37250,
  a => {
    a.v({
      bottom: 'Footer-module-scss-module__wcgw9G__bottom',
      brand: 'Footer-module-scss-module__wcgw9G__brand',
      contact: 'Footer-module-scss-module__wcgw9G__contact',
      contactItem: 'Footer-module-scss-module__wcgw9G__contactItem',
      container: 'Footer-module-scss-module__wcgw9G__container',
      footer: 'Footer-module-scss-module__wcgw9G__footer',
      links: 'Footer-module-scss-module__wcgw9G__links',
      logo: 'Footer-module-scss-module__wcgw9G__logo',
      top: 'Footer-module-scss-module__wcgw9G__top',
      website: 'Footer-module-scss-module__wcgw9G__website'
    })
  },
  50475,
  a => {
    'use strict'
    var b = a.i(7997),
      c = a.i(3236),
      d = a.i(95936),
      e = a.i(37250)
    let f = [
        {
          label: 'Operational Efficiency',
          href: '/services/operational-efficiency'
        },
        {
          label: 'Hospitality Development',
          href: '/services/hospitality-development'
        },
        {
          label: 'Set Up & Management',
          href: '/services/setup-equipping-management'
        },
        {
          label: 'Funding & Advisory',
          href: '/services/corporate-funding-advisory'
        },
        {
          label: 'Design & Technical',
          href: '/services/design-technical-support'
        },
        { label: 'Hospitality 360°', href: '/services/hospitality-360' }
      ],
      g = [
        { label: 'About Us', href: '#about' },
        { label: 'Vision & Mission', href: '#vision' },
        { label: 'Core Values', href: '#' },
        { label: 'Market Opportunity', href: '#market' },
        { label: 'Contact', href: '#contact' }
      ]
    a.s([
      'default',
      0,
      function () {
        return (0, b.jsxs)('footer', {
          className: e.default.footer,
          children: [
            (0, b.jsx)('div', {
              className: e.default.top,
              children: (0, b.jsxs)('div', {
                className: e.default.container,
                children: [
                  (0, b.jsxs)('div', {
                    className: e.default.brand,
                    children: [
                      (0, b.jsxs)('div', {
                        className: e.default.logo,
                        children: [
                          (0, b.jsx)(c.default, {
                            src: '/images/logo.jpeg',
                            alt: 'CEPSL Logo',
                            width: 60,
                            height: 60
                          }),
                          (0, b.jsxs)('div', {
                            children: [
                              (0, b.jsx)('strong', { children: 'CEPSL' }),
                              (0, b.jsxs)('small', {
                                children: [
                                  'Cutting-Edge Presentation',
                                  (0, b.jsx)('br', {}),
                                  '& Solutions Ltd'
                                ]
                              })
                            ]
                          })
                        ]
                      }),
                      (0, b.jsx)('p', {
                        children:
                          'A strategic catalyst for hospitality growth and excellence across Nigeria and West Africa. Transforming dormant assets into high-performance landmarks.'
                      }),
                      (0, b.jsxs)('address', {
                        children: [
                          '5 Adamu Fika Street, Life-Camp',
                          (0, b.jsx)('br', {}),
                          'Abuja, Nigeria',
                          (0, b.jsx)('br', {}),
                          (0, b.jsx)('a', {
                            href: 'mailto:info@cuttingedgeltd.com',
                            children: 'info@cuttingedgeltd.com'
                          })
                        ]
                      })
                    ]
                  }),
                  (0, b.jsxs)('div', {
                    className: e.default.links,
                    children: [
                      (0, b.jsx)('h4', { children: 'Our Services' }),
                      (0, b.jsx)('ul', {
                        children: f.map(a =>
                          (0, b.jsx)(
                            'li',
                            {
                              children: (0, b.jsx)(d.default, {
                                href: a.href,
                                children: a.label
                              })
                            },
                            a.href
                          )
                        )
                      })
                    ]
                  }),
                  (0, b.jsxs)('div', {
                    className: e.default.links,
                    children: [
                      (0, b.jsx)('h4', { children: 'Company' }),
                      (0, b.jsx)('ul', {
                        children: g.map(a =>
                          (0, b.jsx)(
                            'li',
                            {
                              children: (0, b.jsx)('a', {
                                href: a.href,
                                children: a.label
                              })
                            },
                            a.label
                          )
                        )
                      })
                    ]
                  }),
                  (0, b.jsxs)('div', {
                    className: e.default.contact,
                    children: [
                      (0, b.jsx)('h4', { children: 'Get In Touch' }),
                      (0, b.jsxs)('div', {
                        className: e.default.contactItem,
                        children: [
                          (0, b.jsx)('strong', { children: 'Paul Umoh' }),
                          (0, b.jsx)('a', {
                            href: 'tel:+2348033075414',
                            children: '+234 803 307 5414'
                          })
                        ]
                      }),
                      (0, b.jsxs)('div', {
                        className: e.default.contactItem,
                        children: [
                          (0, b.jsx)('strong', {
                            children: 'Rudi Janse Van Rensburg'
                          }),
                          (0, b.jsx)('a', {
                            href: 'tel:+2349062230075',
                            children: '+234 906 223 0075'
                          })
                        ]
                      }),
                      (0, b.jsx)('a', {
                        href: 'https://www.cuttingedgeltd.com',
                        target: '_blank',
                        rel: 'noopener noreferrer',
                        className: e.default.website,
                        children: 'www.cuttingedgeltd.com'
                      })
                    ]
                  })
                ]
              })
            }),
            (0, b.jsx)('div', {
              className: e.default.bottom,
              children: (0, b.jsxs)('div', {
                className: e.default.container,
                children: [
                  (0, b.jsxs)('p', {
                    children: [
                      '© ',
                      new Date().getFullYear(),
                      ' Cutting-Edge Presentation and Solutions Ltd (CEPSL). RC: 8358277. All rights reserved.'
                    ]
                  }),
                  (0, b.jsx)('p', {
                    children: "Nigeria's Strategic Hospitality Growth Catalyst"
                  })
                ]
              })
            })
          ]
        })
      }
    ])
  }
]

//# sourceMappingURL=_0zmvoqa._.js.map
