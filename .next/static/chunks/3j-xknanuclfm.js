;(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  'object' == typeof document ? document.currentScript : void 0,
  88143,
  (e, t, r) => {
    'use strict'
    function n ({
      widthInt: e,
      heightInt: t,
      blurWidth: r,
      blurHeight: o,
      blurDataURL: a,
      objectFit: i
    }) {
      let l = r ? 40 * r : e,
        s = o ? 40 * o : t,
        u = l && s ? `viewBox='0 0 ${l} ${s}'` : ''
      return `%3Csvg xmlns='http://www.w3.org/2000/svg' ${u}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${
        u
          ? 'none'
          : 'contain' === i
          ? 'xMidYMid'
          : 'cover' === i
          ? 'xMidYMid slice'
          : 'none'
      }' style='filter: url(%23b);' href='${a}'/%3E%3C/svg%3E`
    }
    Object.defineProperty(r, '__esModule', { value: !0 }),
      Object.defineProperty(r, 'getImageBlurSvg', {
        enumerable: !0,
        get: function () {
          return n
        }
      })
  },
  87690,
  (e, t, r) => {
    'use strict'
    Object.defineProperty(r, '__esModule', { value: !0 })
    var n = {
      VALID_LOADERS: function () {
        return a
      },
      imageConfigDefault: function () {
        return i
      }
    }
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] })
    let a = ['default', 'imgix', 'cloudinary', 'akamai', 'custom'],
      i = {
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
  8927,
  (e, t, r) => {
    'use strict'
    Object.defineProperty(r, '__esModule', { value: !0 }),
      Object.defineProperty(r, 'getImgProps', {
        enumerable: !0,
        get: function () {
          return u
        }
      }),
      e.r(33525)
    let n = e.r(43369),
      o = e.r(88143),
      a = e.r(87690),
      i = ['-moz-initial', 'fill', 'none', 'scale-down', void 0]
    function l (e) {
      return void 0 !== e.default
    }
    function s (e) {
      return void 0 === e
        ? e
        : 'number' == typeof e
        ? Number.isFinite(e)
          ? e
          : NaN
        : 'string' == typeof e && /^[0-9]+$/.test(e)
        ? parseInt(e, 10)
        : NaN
    }
    function u (
      {
        src: e,
        sizes: t,
        unoptimized: r = !1,
        priority: c = !1,
        preload: d = !1,
        loading: f,
        className: p,
        quality: m,
        width: h,
        height: g,
        fill: b = !1,
        style: y,
        overrideSrc: _,
        onLoad: v,
        onLoadingComplete: j,
        placeholder: P = 'empty',
        blurDataURL: w,
        fetchPriority: S,
        decoding: x = 'async',
        layout: O,
        objectFit: C,
        objectPosition: E,
        lazyBoundary: R,
        lazyRoot: N,
        ...M
      },
      T
    ) {
      var I
      let $,
        L,
        k,
        { imgConf: z, showAltText: D, blurComplete: A, defaultLoader: U } = T,
        B = z || a.imageConfigDefault
      if ('allSizes' in B) $ = B
      else {
        let e = [...B.deviceSizes, ...B.imageSizes].sort((e, t) => e - t),
          t = B.deviceSizes.sort((e, t) => e - t),
          r = B.qualities?.sort((e, t) => e - t)
        $ = { ...B, allSizes: e, deviceSizes: t, qualities: r }
      }
      if (void 0 === U)
        throw Object.defineProperty(
          Error(
            'images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config'
          ),
          '__NEXT_ERROR_CODE',
          { value: 'E163', enumerable: !1, configurable: !0 }
        )
      let F = M.loader || U
      delete M.loader, delete M.srcSet
      let q = '__next_img_default' in F
      if (q) {
        if ('custom' === $.loader)
          throw Object.defineProperty(
            Error(`Image with src "${e}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`),
            '__NEXT_ERROR_CODE',
            { value: 'E252', enumerable: !1, configurable: !0 }
          )
      } else {
        let e = F
        F = t => {
          let { config: r, ...n } = t
          return e(n)
        }
      }
      if (O) {
        'fill' === O && (b = !0)
        let e = {
          intrinsic: { maxWidth: '100%', height: 'auto' },
          responsive: { width: '100%', height: 'auto' }
        }[O]
        e && (y = { ...y, ...e })
        let r = { responsive: '100vw', fill: '100vw' }[O]
        r && !t && (t = r)
      }
      let J = '',
        W = s(h),
        G = s(g)
      if ((I = e) && 'object' == typeof I && (l(I) || void 0 !== I.src)) {
        let t = l(e) ? e.default : e
        if (!t.src)
          throw Object.defineProperty(
            Error(
              `An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(
                t
              )}`
            ),
            '__NEXT_ERROR_CODE',
            { value: 'E460', enumerable: !1, configurable: !0 }
          )
        if (!t.height || !t.width)
          throw Object.defineProperty(
            Error(
              `An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(
                t
              )}`
            ),
            '__NEXT_ERROR_CODE',
            { value: 'E48', enumerable: !1, configurable: !0 }
          )
        if (
          ((L = t.blurWidth),
          (k = t.blurHeight),
          (w = w || t.blurDataURL),
          (J = t.src),
          !b)
        )
          if (W || G) {
            if (W && !G) {
              let e = W / t.width
              G = Math.round(t.height * e)
            } else if (!W && G) {
              let e = G / t.height
              W = Math.round(t.width * e)
            }
          } else (W = t.width), (G = t.height)
      }
      let K = !c && !d && ('lazy' === f || void 0 === f)
      ;(!(e = 'string' == typeof e ? e : J) ||
        e.startsWith('data:') ||
        e.startsWith('blob:')) &&
        ((r = !0), (K = !1)),
        $.unoptimized && (r = !0),
        q &&
          !$.dangerouslyAllowSVG &&
          e.split('?', 1)[0].endsWith('.svg') &&
          (r = !0)
      let X = s(m),
        V = Object.assign(
          b
            ? {
                position: 'absolute',
                height: '100%',
                width: '100%',
                left: 0,
                top: 0,
                right: 0,
                bottom: 0,
                objectFit: C,
                objectPosition: E
              }
            : {},
          D ? {} : { color: 'transparent' },
          y
        ),
        H =
          A || 'empty' === P
            ? null
            : 'blur' === P
            ? `url("data:image/svg+xml;charset=utf-8,${(0, o.getImageBlurSvg)({
                widthInt: W,
                heightInt: G,
                blurWidth: L,
                blurHeight: k,
                blurDataURL: w || '',
                objectFit: V.objectFit
              })}")`
            : `url("${P}")`,
        Q = i.includes(V.objectFit)
          ? 'fill' === V.objectFit
            ? '100% 100%'
            : 'cover'
          : V.objectFit,
        Y = H
          ? {
              backgroundSize: Q,
              backgroundPosition: V.objectPosition || '50% 50%',
              backgroundRepeat: 'no-repeat',
              backgroundImage: H
            }
          : {},
        Z = (function ({
          config: e,
          src: t,
          unoptimized: r,
          width: o,
          quality: a,
          sizes: i,
          loader: l
        }) {
          if (r) {
            if (t.startsWith('/') && !t.startsWith('//')) {
              let e = (0, n.getDeploymentId)()
              if (e) {
                let r = t.indexOf('?')
                if (-1 !== r) {
                  let n = new URLSearchParams(t.slice(r + 1))
                  n.get('dpl') ||
                    (n.append('dpl', e),
                    (t = t.slice(0, r) + '?' + n.toString()))
                } else t += `?dpl=${e}`
              }
            }
            return { src: t, srcSet: void 0, sizes: void 0 }
          }
          let { widths: s, kind: u } = (function (
              { deviceSizes: e, allSizes: t },
              r,
              n
            ) {
              if (n) {
                let r = /(^|\s)(1?\d?\d)vw/g,
                  o = []
                for (let e; (e = r.exec(n)); ) o.push(parseInt(e[2]))
                if (o.length) {
                  let r = 0.01 * Math.min(...o)
                  return { widths: t.filter(t => t >= e[0] * r), kind: 'w' }
                }
                return { widths: t, kind: 'w' }
              }
              return 'number' != typeof r
                ? { widths: e, kind: 'w' }
                : {
                    widths: [
                      ...new Set(
                        [r, 2 * r].map(
                          e => t.find(t => t >= e) || t[t.length - 1]
                        )
                      )
                    ],
                    kind: 'x'
                  }
            })(e, o, i),
            c = s.length - 1
          return {
            sizes: i || 'w' !== u ? i : '100vw',
            srcSet: s
              .map(
                (r, n) =>
                  `${l({ config: e, src: t, quality: a, width: r })} ${
                    'w' === u ? r : n + 1
                  }${u}`
              )
              .join(', '),
            src: l({ config: e, src: t, quality: a, width: s[c] })
          }
        })({
          config: $,
          src: e,
          unoptimized: r,
          width: W,
          quality: X,
          sizes: t,
          loader: F
        }),
        ee = K ? 'lazy' : f
      return {
        props: {
          ...M,
          loading: ee,
          fetchPriority: S,
          width: W,
          height: G,
          decoding: x,
          className: p,
          style: { ...V, ...Y },
          sizes: Z.sizes,
          srcSet: Z.srcSet,
          src: _ || Z.src
        },
        meta: { unoptimized: r, preload: d || c, placeholder: P, fill: b }
      }
    }
  },
  98879,
  (e, t, r) => {
    'use strict'
    Object.defineProperty(r, '__esModule', { value: !0 }),
      Object.defineProperty(r, 'default', {
        enumerable: !0,
        get: function () {
          return l
        }
      })
    let n = e.r(71645),
      o = 'u' < typeof window,
      a = o ? () => {} : n.useLayoutEffect,
      i = o ? () => {} : n.useEffect
    function l (e) {
      let { headManager: t, reduceComponentsToState: r } = e
      function l () {
        if (t && t.mountedInstances) {
          let e = n.Children.toArray(
            Array.from(t.mountedInstances).filter(Boolean)
          )
          t.updateHead(r(e))
        }
      }
      return (
        o && (t?.mountedInstances?.add(e.children), l()),
        a(
          () => (
            t?.mountedInstances?.add(e.children),
            () => {
              t?.mountedInstances?.delete(e.children)
            }
          )
        ),
        a(
          () => (
            t && (t._pendingUpdate = l),
            () => {
              t && (t._pendingUpdate = l)
            }
          )
        ),
        i(
          () => (
            t &&
              t._pendingUpdate &&
              (t._pendingUpdate(), (t._pendingUpdate = null)),
            () => {
              t &&
                t._pendingUpdate &&
                (t._pendingUpdate(), (t._pendingUpdate = null))
            }
          )
        ),
        null
      )
    }
  },
  25633,
  (e, t, r) => {
    'use strict'
    Object.defineProperty(r, '__esModule', { value: !0 })
    var n = {
      default: function () {
        return h
      },
      defaultHead: function () {
        return d
      }
    }
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] })
    let a = e.r(55682),
      i = e.r(90809),
      l = e.r(43476),
      s = i._(e.r(71645)),
      u = a._(e.r(98879)),
      c = e.r(42732)
    function d () {
      return [
        (0, l.jsx)('meta', { charSet: 'utf-8' }, 'charset'),
        (0, l.jsx)(
          'meta',
          { name: 'viewport', content: 'width=device-width' },
          'viewport'
        )
      ]
    }
    function f (e, t) {
      return 'string' == typeof t || 'number' == typeof t
        ? e
        : t.type === s.default.Fragment
        ? e.concat(
            s.default.Children.toArray(t.props.children).reduce(
              (e, t) =>
                'string' == typeof t || 'number' == typeof t ? e : e.concat(t),
              []
            )
          )
        : e.concat(t)
    }
    e.r(33525)
    let p = ['name', 'httpEquiv', 'charSet', 'itemProp']
    function m (e) {
      let t, r, n, o
      return e
        .reduce(f, [])
        .reverse()
        .concat(d().reverse())
        .filter(
          ((t = new Set()),
          (r = new Set()),
          (n = new Set()),
          (o = {}),
          e => {
            let a = !0,
              i = !1
            if (e.key && 'number' != typeof e.key && e.key.indexOf('$') > 0) {
              i = !0
              let r = e.key.slice(e.key.indexOf('$') + 1)
              t.has(r) ? (a = !1) : t.add(r)
            }
            switch (e.type) {
              case 'title':
              case 'base':
                r.has(e.type) ? (a = !1) : r.add(e.type)
                break
              case 'meta':
                for (let t = 0, r = p.length; t < r; t++) {
                  let r = p[t]
                  if (e.props.hasOwnProperty(r))
                    if ('charSet' === r) n.has(r) ? (a = !1) : n.add(r)
                    else {
                      let t = e.props[r],
                        n = o[r] || new Set()
                      ;('name' !== r || !i) && n.has(t)
                        ? (a = !1)
                        : (n.add(t), (o[r] = n))
                    }
                }
            }
            return a
          })
        )
        .reverse()
        .map((e, t) => {
          let r = e.key || t
          return s.default.cloneElement(e, { key: r })
        })
    }
    let h = function ({ children: e }) {
      let t = (0, s.useContext)(c.HeadManagerContext)
      return (0, l.jsx)(u.default, {
        reduceComponentsToState: m,
        headManager: t,
        children: e
      })
    }
    ;('function' == typeof r.default ||
      ('object' == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, '__esModule', { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default))
  },
  18556,
  (e, t, r) => {
    'use strict'
    Object.defineProperty(r, '__esModule', { value: !0 }),
      Object.defineProperty(r, 'ImageConfigContext', {
        enumerable: !0,
        get: function () {
          return a
        }
      })
    let n = e.r(55682)._(e.r(71645)),
      o = e.r(87690),
      a = n.default.createContext(o.imageConfigDefault)
  },
  65856,
  (e, t, r) => {
    'use strict'
    Object.defineProperty(r, '__esModule', { value: !0 }),
      Object.defineProperty(r, 'RouterContext', {
        enumerable: !0,
        get: function () {
          return n
        }
      })
    let n = e.r(55682)._(e.r(71645)).default.createContext(null)
  },
  70965,
  (e, t, r) => {
    'use strict'
    function n (e, t) {
      let r = e || 75
      return t?.qualities?.length
        ? t.qualities.reduce(
            (e, t) => (Math.abs(t - r) < Math.abs(e - r) ? t : e),
            t.qualities[0]
          )
        : r
    }
    Object.defineProperty(r, '__esModule', { value: !0 }),
      Object.defineProperty(r, 'findClosestQuality', {
        enumerable: !0,
        get: function () {
          return n
        }
      })
  },
  1948,
  (e, t, r) => {
    'use strict'
    Object.defineProperty(r, '__esModule', { value: !0 }),
      Object.defineProperty(r, 'default', {
        enumerable: !0,
        get: function () {
          return i
        }
      })
    let n = e.r(70965),
      o = e.r(43369)
    function a ({ config: e, src: t, width: r, quality: i }) {
      let l = (0, o.getDeploymentId)()
      if (t.startsWith('/') && !t.startsWith('//')) {
        let e = t.indexOf('?')
        if (-1 !== e) {
          let r = new URLSearchParams(t.slice(e + 1)),
            n = r.get('dpl')
          if (n) {
            ;(l = n), r.delete('dpl')
            let o = r.toString()
            t = t.slice(0, e) + (o ? '?' + o : '')
          }
        }
      }
      if (
        t.startsWith('/') &&
        t.includes('?') &&
        e.localPatterns?.length === 1 &&
        '**' === e.localPatterns[0].pathname &&
        '' === e.localPatterns[0].search
      )
        throw Object.defineProperty(
          Error(`Image with src "${t}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`),
          '__NEXT_ERROR_CODE',
          { value: 'E871', enumerable: !1, configurable: !0 }
        )
      let s = (0, n.findClosestQuality)(i, e)
      return `${e.path}?url=${encodeURIComponent(t)}&w=${r}&q=${s}${
        t.startsWith('/') && l ? `&dpl=${l}` : ''
      }`
    }
    a.__next_img_default = !0
    let i = a
  },
  18581,
  (e, t, r) => {
    'use strict'
    Object.defineProperty(r, '__esModule', { value: !0 }),
      Object.defineProperty(r, 'useMergedRef', {
        enumerable: !0,
        get: function () {
          return o
        }
      })
    let n = e.r(71645)
    function o (e, t) {
      let r = (0, n.useRef)(null),
        o = (0, n.useRef)(null)
      return (0, n.useCallback)(
        n => {
          if (null === n) {
            let e = r.current
            e && ((r.current = null), e())
            let t = o.current
            t && ((o.current = null), t())
          } else e && (r.current = a(e, n)), t && (o.current = a(t, n))
        },
        [e, t]
      )
    }
    function a (e, t) {
      if ('function' != typeof e)
        return (
          (e.current = t),
          () => {
            e.current = null
          }
        )
      {
        let r = e(t)
        return 'function' == typeof r ? r : () => e(null)
      }
    }
    ;('function' == typeof r.default ||
      ('object' == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, '__esModule', { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default))
  },
  5500,
  (e, t, r) => {
    'use strict'
    Object.defineProperty(r, '__esModule', { value: !0 }),
      Object.defineProperty(r, 'Image', {
        enumerable: !0,
        get: function () {
          return v
        }
      })
    let n = e.r(55682),
      o = e.r(90809),
      a = e.r(43476),
      i = o._(e.r(71645)),
      l = n._(e.r(74080)),
      s = n._(e.r(25633)),
      u = e.r(8927),
      c = e.r(87690),
      d = e.r(18556)
    e.r(33525)
    let f = e.r(65856),
      p = n._(e.r(1948)),
      m = e.r(18581),
      h = {
        deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
        imageSizes: [32, 48, 64, 96, 128, 256, 384],
        qualities: [75],
        path: '/_next/image',
        loader: 'default',
        dangerouslyAllowSVG: !1,
        unoptimized: !1
      }
    function g (e, t, r, n, o, a, i) {
      let l = e?.src
      e &&
        e['data-loaded-src'] !== l &&
        ((e['data-loaded-src'] = l),
        ('decode' in e ? e.decode() : Promise.resolve())
          .catch(() => {})
          .then(() => {
            if (e.parentElement && e.isConnected) {
              if (('empty' !== t && o(!0), r?.current)) {
                let t = new Event('load')
                Object.defineProperty(t, 'target', { writable: !1, value: e })
                let n = !1,
                  o = !1
                r.current({
                  ...t,
                  nativeEvent: t,
                  currentTarget: e,
                  target: e,
                  isDefaultPrevented: () => n,
                  isPropagationStopped: () => o,
                  persist: () => {},
                  preventDefault: () => {
                    ;(n = !0), t.preventDefault()
                  },
                  stopPropagation: () => {
                    ;(o = !0), t.stopPropagation()
                  }
                })
              }
              n?.current && n.current(e)
            }
          }))
    }
    function b (e) {
      return i.use ? { fetchPriority: e } : { fetchpriority: e }
    }
    'u' < typeof window && (globalThis.__NEXT_IMAGE_IMPORTED = !0)
    let y = (0, i.forwardRef)(
      (
        {
          src: e,
          srcSet: t,
          sizes: r,
          height: n,
          width: o,
          decoding: l,
          className: s,
          style: u,
          fetchPriority: c,
          placeholder: d,
          loading: f,
          unoptimized: p,
          fill: h,
          onLoadRef: y,
          onLoadingCompleteRef: _,
          setBlurComplete: v,
          setShowAltText: j,
          sizesInput: P,
          onLoad: w,
          onError: S,
          ...x
        },
        O
      ) => {
        let C = (0, i.useCallback)(
            e => {
              e && (S && (e.src = e.src), e.complete && g(e, d, y, _, v, p, P))
            },
            [e, d, y, _, v, S, p, P]
          ),
          E = (0, m.useMergedRef)(O, C)
        return (0, a.jsx)('img', {
          ...x,
          ...b(c),
          loading: f,
          width: o,
          height: n,
          decoding: l,
          'data-nimg': h ? 'fill' : '1',
          className: s,
          style: u,
          sizes: r,
          srcSet: t,
          src: e,
          ref: E,
          onLoad: e => {
            g(e.currentTarget, d, y, _, v, p, P)
          },
          onError: e => {
            j(!0), 'empty' !== d && v(!0), S && S(e)
          }
        })
      }
    )
    function _ ({ isAppRouter: e, imgAttributes: t }) {
      let r = {
        as: 'image',
        imageSrcSet: t.srcSet,
        imageSizes: t.sizes,
        crossOrigin: t.crossOrigin,
        referrerPolicy: t.referrerPolicy,
        ...b(t.fetchPriority)
      }
      return e && l.default.preload
        ? (l.default.preload(t.src, r), null)
        : (0, a.jsx)(s.default, {
            children: (0, a.jsx)(
              'link',
              { rel: 'preload', href: t.srcSet ? void 0 : t.src, ...r },
              '__nimg-' + t.src + t.srcSet + t.sizes
            )
          })
    }
    let v = (0, i.forwardRef)((e, t) => {
      let r = (0, i.useContext)(f.RouterContext),
        n = (0, i.useContext)(d.ImageConfigContext),
        o = (0, i.useMemo)(() => {
          let e = h || n || c.imageConfigDefault,
            t = [...e.deviceSizes, ...e.imageSizes].sort((e, t) => e - t),
            r = e.deviceSizes.sort((e, t) => e - t),
            o = e.qualities?.sort((e, t) => e - t)
          return {
            ...e,
            allSizes: t,
            deviceSizes: r,
            qualities: o,
            localPatterns:
              'u' < typeof window ? n?.localPatterns : e.localPatterns
          }
        }, [n]),
        { onLoad: l, onLoadingComplete: s } = e,
        m = (0, i.useRef)(l)
      ;(0, i.useEffect)(() => {
        m.current = l
      }, [l])
      let g = (0, i.useRef)(s)
      ;(0, i.useEffect)(() => {
        g.current = s
      }, [s])
      let [b, v] = (0, i.useState)(!1),
        [j, P] = (0, i.useState)(!1),
        { props: w, meta: S } = (0, u.getImgProps)(e, {
          defaultLoader: p.default,
          imgConf: o,
          blurComplete: b,
          showAltText: j
        })
      return (0, a.jsxs)(a.Fragment, {
        children: [
          (0, a.jsx)(y, {
            ...w,
            unoptimized: S.unoptimized,
            placeholder: S.placeholder,
            fill: S.fill,
            onLoadRef: m,
            onLoadingCompleteRef: g,
            setBlurComplete: v,
            setShowAltText: P,
            sizesInput: e.sizes,
            ref: t
          }),
          S.preload
            ? (0, a.jsx)(_, { isAppRouter: !r, imgAttributes: w })
            : null
        ]
      })
    })
    ;('function' == typeof r.default ||
      ('object' == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, '__esModule', { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default))
  },
  94909,
  (e, t, r) => {
    'use strict'
    Object.defineProperty(r, '__esModule', { value: !0 })
    var n = {
      default: function () {
        return c
      },
      getImageProps: function () {
        return u
      }
    }
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] })
    let a = e.r(55682),
      i = e.r(8927),
      l = e.r(5500),
      s = a._(e.r(1948))
    function u (e) {
      let { props: t } = (0, i.getImgProps)(e, {
        defaultLoader: s.default,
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
      for (let [e, r] of Object.entries(t)) void 0 === r && delete t[e]
      return { props: t }
    }
    let c = l.Image
  },
  57688,
  (e, t, r) => {
    t.exports = e.r(94909)
  },
  95057,
  (e, t, r) => {
    'use strict'
    Object.defineProperty(r, '__esModule', { value: !0 })
    var n = {
      formatUrl: function () {
        return l
      },
      formatWithValidation: function () {
        return u
      },
      urlObjectKeys: function () {
        return s
      }
    }
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] })
    let a = e.r(90809)._(e.r(98183)),
      i = /https?|ftp|gopher|file/
    function l (e) {
      let { auth: t, hostname: r } = e,
        n = e.protocol || '',
        o = e.pathname || '',
        l = e.hash || '',
        s = e.query || '',
        u = !1
      ;(t = t ? encodeURIComponent(t).replace(/%3A/i, ':') + '@' : ''),
        e.host
          ? (u = t + e.host)
          : r &&
            ((u = t + (~r.indexOf(':') ? `[${r}]` : r)),
            e.port && (u += ':' + e.port)),
        s && 'object' == typeof s && (s = String(a.urlQueryToSearchParams(s)))
      let c = e.search || (s && `?${s}`) || ''
      return (
        n && !n.endsWith(':') && (n += ':'),
        e.slashes || ((!n || i.test(n)) && !1 !== u)
          ? ((u = '//' + (u || '')), o && '/' !== o[0] && (o = '/' + o))
          : u || (u = ''),
        l && '#' !== l[0] && (l = '#' + l),
        c && '?' !== c[0] && (c = '?' + c),
        (o = o.replace(/[?#]/g, encodeURIComponent)),
        (c = c.replace('#', '%23')),
        `${n}${u}${o}${c}${l}`
      )
    }
    let s = [
      'auth',
      'hash',
      'host',
      'hostname',
      'href',
      'path',
      'pathname',
      'port',
      'protocol',
      'query',
      'search',
      'slashes'
    ]
    function u (e) {
      return l(e)
    }
  },
  73668,
  (e, t, r) => {
    'use strict'
    Object.defineProperty(r, '__esModule', { value: !0 }),
      Object.defineProperty(r, 'isLocalURL', {
        enumerable: !0,
        get: function () {
          return a
        }
      })
    let n = e.r(18967),
      o = e.r(52817)
    function a (e) {
      if (!(0, n.isAbsoluteUrl)(e)) return !0
      try {
        let t = (0, n.getLocationOrigin)(),
          r = new URL(e, t)
        return r.origin === t && (0, o.hasBasePath)(r.pathname)
      } catch (e) {
        return !1
      }
    }
  },
  84508,
  (e, t, r) => {
    'use strict'
    Object.defineProperty(r, '__esModule', { value: !0 }),
      Object.defineProperty(r, 'errorOnce', {
        enumerable: !0,
        get: function () {
          return n
        }
      })
    let n = e => {}
  },
  22016,
  (e, t, r) => {
    'use strict'
    Object.defineProperty(r, '__esModule', { value: !0 })
    var n = {
      default: function () {
        return b
      },
      useLinkStatus: function () {
        return _
      }
    }
    for (var o in n) Object.defineProperty(r, o, { enumerable: !0, get: n[o] })
    let a = e.r(90809),
      i = e.r(43476),
      l = a._(e.r(71645)),
      s = e.r(95057),
      u = e.r(8372),
      c = e.r(18581),
      d = e.r(18967),
      f = e.r(5550)
    e.r(33525)
    let p = e.r(88540),
      m = e.r(91949),
      h = e.r(73668),
      g = e.r(9396)
    function b (t) {
      var r, n
      let o,
        a,
        b,
        [_, v] = (0, l.useOptimistic)(m.IDLE_LINK_STATUS),
        j = (0, l.useRef)(null),
        {
          href: P,
          as: w,
          children: S,
          prefetch: x = null,
          passHref: O,
          replace: C,
          shallow: E,
          scroll: R,
          onClick: N,
          onMouseEnter: M,
          onTouchStart: T,
          legacyBehavior: I = !1,
          onNavigate: $,
          transitionTypes: L,
          ref: k,
          unstable_dynamicOnHover: z,
          ...D
        } = t
      ;(o = S),
        I &&
          ('string' == typeof o || 'number' == typeof o) &&
          (o = (0, i.jsx)('a', { children: o }))
      let A = l.default.useContext(u.AppRouterContext),
        U = !1 !== x,
        B =
          !1 !== x
            ? null === (n = x) || 'auto' === n
              ? g.FetchStrategy.PPR
              : g.FetchStrategy.Full
            : g.FetchStrategy.PPR,
        F = 'string' == typeof (r = w || P) ? r : (0, s.formatUrl)(r)
      if (I) {
        if (o?.$$typeof === Symbol.for('react.lazy'))
          throw Object.defineProperty(
            Error(
              "`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag."
            ),
            '__NEXT_ERROR_CODE',
            { value: 'E863', enumerable: !1, configurable: !0 }
          )
        a = l.default.Children.only(o)
      }
      let q = I ? a && 'object' == typeof a && a.ref : k,
        J = l.default.useCallback(
          e => (
            null !== A &&
              (j.current = (0, m.mountLinkInstance)(e, F, A, B, U, v)),
            () => {
              j.current &&
                ((0, m.unmountLinkForCurrentNavigation)(j.current),
                (j.current = null)),
                (0, m.unmountPrefetchableInstance)(e)
            }
          ),
          [U, F, A, B, v]
        ),
        W = {
          ref: (0, c.useMergedRef)(J, q),
          onClick (t) {
            I || 'function' != typeof N || N(t),
              I &&
                a.props &&
                'function' == typeof a.props.onClick &&
                a.props.onClick(t),
              !A ||
                t.defaultPrevented ||
                (function (t, r, n, o, a, i, s) {
                  if ('u' > typeof window) {
                    let u,
                      { nodeName: c } = t.currentTarget
                    if (
                      ('A' === c.toUpperCase() &&
                        (((u = t.currentTarget.getAttribute('target')) &&
                          '_self' !== u) ||
                          t.metaKey ||
                          t.ctrlKey ||
                          t.shiftKey ||
                          t.altKey ||
                          (t.nativeEvent && 2 === t.nativeEvent.which))) ||
                      t.currentTarget.hasAttribute('download')
                    )
                      return
                    if (!(0, h.isLocalURL)(r)) {
                      o && (t.preventDefault(), location.replace(r))
                      return
                    }
                    if ((t.preventDefault(), i)) {
                      let e = !1
                      if (
                        (i({
                          preventDefault: () => {
                            e = !0
                          }
                        }),
                        e)
                      )
                        return
                    }
                    let { dispatchNavigateAction: d } = e.r(99781)
                    l.default.startTransition(() => {
                      d(
                        r,
                        o ? 'replace' : 'push',
                        !1 === a
                          ? p.ScrollBehavior.NoScroll
                          : p.ScrollBehavior.Default,
                        n.current,
                        s
                      )
                    })
                  }
                })(t, F, j, C, R, $, L)
          },
          onMouseEnter (e) {
            I || 'function' != typeof M || M(e),
              I &&
                a.props &&
                'function' == typeof a.props.onMouseEnter &&
                a.props.onMouseEnter(e),
              A && U && (0, m.onNavigationIntent)(e.currentTarget, !0 === z)
          },
          onTouchStart: function (e) {
            I || 'function' != typeof T || T(e),
              I &&
                a.props &&
                'function' == typeof a.props.onTouchStart &&
                a.props.onTouchStart(e),
              A && U && (0, m.onNavigationIntent)(e.currentTarget, !0 === z)
          }
        }
      return (
        (0, d.isAbsoluteUrl)(F)
          ? (W.href = F)
          : (I && !O && ('a' !== a.type || 'href' in a.props)) ||
            (W.href = (0, f.addBasePath)(F)),
        (b = I
          ? l.default.cloneElement(a, W)
          : (0, i.jsx)('a', { ...D, ...W, children: o })),
        (0, i.jsx)(y.Provider, { value: _, children: b })
      )
    }
    e.r(84508)
    let y = (0, l.createContext)(m.IDLE_LINK_STATUS),
      _ = () => (0, l.useContext)(y)
    ;('function' == typeof r.default ||
      ('object' == typeof r.default && null !== r.default)) &&
      void 0 === r.default.__esModule &&
      (Object.defineProperty(r.default, '__esModule', { value: !0 }),
      Object.assign(r.default, r),
      (t.exports = r.default))
  },
  37837,
  e => {
    e.v({
      active: 'Navbar-module-scss-module__N8yoJa__active',
      burger: 'Navbar-module-scss-module__N8yoJa__burger',
      cta: 'Navbar-module-scss-module__N8yoJa__cta',
      inner: 'Navbar-module-scss-module__N8yoJa__inner',
      logo: 'Navbar-module-scss-module__N8yoJa__logo',
      logoText: 'Navbar-module-scss-module__N8yoJa__logoText',
      nav: 'Navbar-module-scss-module__N8yoJa__nav',
      navLink: 'Navbar-module-scss-module__N8yoJa__navLink',
      navbar: 'Navbar-module-scss-module__N8yoJa__navbar',
      open: 'Navbar-module-scss-module__N8yoJa__open',
      scrolled: 'Navbar-module-scss-module__N8yoJa__scrolled'
    })
  },
  55745,
  e => {
    'use strict'
    var t = e.i(43476),
      r = e.i(71645),
      n = e.i(57688),
      o = e.i(22016),
      a = e.i(37837)
    let i = [
      { label: 'About', href: '#about' },
      { label: 'Vision', href: '#vision' },
      { label: 'Services', href: '#services' },
      { label: 'Market', href: '#market' },
      { label: 'Contact', href: '#contact' }
    ]
    e.s([
      'default',
      0,
      function () {
        let [e, l] = (0, r.useState)(!1),
          [s, u] = (0, r.useState)(!1)
        return (
          (0, r.useEffect)(() => {
            let e = () => l(window.scrollY > 60)
            return (
              window.addEventListener('scroll', e, { passive: !0 }),
              () => window.removeEventListener('scroll', e)
            )
          }, []),
          (0, t.jsx)('header', {
            className: `${a.default.navbar} ${e ? a.default.scrolled : ''}`,
            children: (0, t.jsxs)('div', {
              className: a.default.inner,
              children: [
                (0, t.jsxs)(o.default, {
                  href: '/',
                  className: a.default.logo,
                  children: [
                    (0, t.jsx)(n.default, {
                      src: '/images/logo.jpeg',
                      alt: 'CEPSL Logo',
                      width: 52,
                      height: 52
                    }),
                    (0, t.jsxs)('span', {
                      className: a.default.logoText,
                      children: [
                        (0, t.jsx)('strong', { children: 'CEPSL' }),
                        (0, t.jsx)('small', {
                          children: 'Cutting-Edge Presentation & Solutions'
                        })
                      ]
                    })
                  ]
                }),
                (0, t.jsxs)('nav', {
                  className: `${a.default.nav} ${s ? a.default.open : ''}`,
                  children: [
                    i.map(e =>
                      (0, t.jsx)(
                        'a',
                        {
                          href: e.href,
                          className: a.default.navLink,
                          onClick: () => u(!1),
                          children: e.label
                        },
                        e.href
                      )
                    ),
                    (0, t.jsx)('a', {
                      href: '#contact',
                      className: a.default.cta,
                      onClick: () => u(!1),
                      children: 'Get in Touch'
                    })
                  ]
                }),
                (0, t.jsxs)('button', {
                  className: `${a.default.burger} ${s ? a.default.active : ''}`,
                  onClick: () => u(!s),
                  'aria-label': 'Toggle menu',
                  children: [
                    (0, t.jsx)('span', {}),
                    (0, t.jsx)('span', {}),
                    (0, t.jsx)('span', {})
                  ]
                })
              ]
            })
          })
        )
      }
    ])
  }
])
