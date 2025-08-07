export const hashRE = /#.*$/
export const extRE = /\.(md|md|html)$/
export const endingSlashRE = /\/$/
export const outboundRE = /^(https?:|mailto:|tel:)/

export function normalize (path,store={}) {
  if(typeof path === 'object' && path?.[store?.state?.lg||'en']) {
    path = path[store?.state?.lg||'en']
  };
  return decodeURI(path)
    .replace(hashRE, '')
    .replace(extRE, '')
}

export function getHash (path,store={}) {
  if(typeof path === 'object' && path?.[store?.state?.lg||'en']) {
    path = path[store?.state?.lg||'en']
  };
  const match = path.match(hashRE)
  if (match) {
    return match[0]
  }
}

export function isExternal (path,store={}) {
  if(typeof path === 'object' && path?.[store?.state?.lg||'en']) {
    path = path[store?.state?.lg||'en']
  };
  return outboundRE.test(path)
}

export function isMailto (path,store={}) {
  if(typeof path === 'object' && path?.[store?.state?.lg||'en']) {
    path = path[store?.state?.lg||'en']
  };
  return /^mailto:/.test(path)
}

export function isTel (path,store={}) {
  if(typeof path === 'object' && path?.[store?.state?.lg||'en']) {
    path = path[store?.state?.lg||'en']
  };
  return /^tel:/.test(path)
}

export function ensureExt(path,store={}) {
  if(!path){return null}
  if(typeof path === 'object' && path?.[store?.state?.lg||'en']) {
    path = path[store?.state?.lg||'en']
  };
  if (isExternal(path,store)) {
    return path
  }
  const hashMatch = path.match(hashRE)
  const hash = hashMatch ? hashMatch[0] : ''
  const normalized = normalize(path,store)

  if (endingSlashRE.test(normalized)) {
    return path
  }
  return normalized + '.html' + hash
}

export function isActive (route, path,store={}) {
  const routeHash = route.hash
  const linkHash = getHash(path,store)
  if (linkHash && routeHash !== linkHash) {
    return false
  }
  const routePath = normalize(route.path)
  const pagePath = normalize(path,store)
  return routePath === pagePath
}

export function resolvePage (pages, rawPath, base,store) {
  if (base) {
    rawPath = resolvePath(rawPath, base, false)
  }
  const path = normalize(rawPath,store)
  for (let i = 0; i < pages.length; i++) {
    if (normalize(pages[i].regularPath) === path) {
      return Object.assign({}, pages[i], {
        type: 'page',
        path: ensureExt(pages[i].path,store)
      })
    }
  }
  console.error(`[vuepress] No matching page found for sidebar item "${rawPath}"`)
  return {}
}

function resolvePath(relative, base, append) {

  // console.log(11111, relative, base, append, store)
  // if (typeof relative == 'object') {
  //   alert('ssssssssssssss')
  //     relative = relative[store?.state?.lg || 'ar']
  //     // return relative
  //   }
  
  const firstChar = relative?.charAt(0)
  if (firstChar === '/') {
    return relative
  }

  if (firstChar === '?' || firstChar === '#') {
    return base + relative
  }

  const stack = base.split('/')

  // remove trailing segment if:
  // - not appending
  // - appending to trailing slash (last segment is empty)
  if (!append || !stack[stack.length - 1]) {
    stack.pop()
  }

  // resolve relative path
  const segments = relative.replace(/^\//, '').split('/')
  for (let i = 0; i < segments.length; i++) {
    const segment = segments[i]
    if (segment === '..') {
      stack.pop()
    } else if (segment !== '.') {
      stack.push(segment)
    }
  }

  // ensure leading slash
  if (stack[0] !== '') {
    stack.unshift('')
  }

  return stack.join('/')
}

/**
 * @param { Page } page
 * @param { string } regularPath
 * @param { SiteData } site
 * @param { string } localePath
 * @returns { SidebarGroup }
 */
export function resolveSidebarItems (page, regularPath, site, localePath,store={}) {
  
  // console.log('resolveSidebarItems',page, regularPath, site, localePath,store   )
  const { pages, themeConfig } = site

  const localeConfig = localePath && themeConfig.locales
    ? themeConfig.locales[localePath] || themeConfig
    : themeConfig

  const sidebarConfig = localeConfig.sidebar || themeConfig.sidebar

  const { base, config } = resolveMatchingConfig(regularPath, sidebarConfig)
  return config
    ? config.map(item => resolveItem(item, pages, base,store))
    : []
}

export function groupHeaders (headers) {
  // group h3s under h2
  headers = headers.map(h => Object.assign({}, h))
  let lastH2
  headers.forEach(h => {
    if (h.level === 2) {
      lastH2 = h
    } else if (lastH2) {
      (lastH2.children || (lastH2.children = [])).push(h)
    }
  })
  return headers.filter(h => h.level === 2)
}

export function resolveNavLinkItem(linkItem, store) {
  if(typeof linkItem === 'object' && linkItem?.[store?.state?.lg||'en']) {

    linkItem = linkItem[store?.state?.lg||'en']
    
  }
  return Object.assign(linkItem, {
    type: linkItem.items && linkItem.items.length ? 'links' : 'link'
  })
}

export function resolveMenuLinkItem(linkItem, store) {
  if(typeof linkItem === 'object' && linkItem?.[store?.state?.lg||'en']) {

    linkItem = linkItem[store?.state?.lg||'en']
    
  }
  return Object.assign(linkItem, {
    type: linkItem.items && linkItem.items.length ? 'links' : 'link'
  })
}

/**
 * @param { Route } route
 * @param { Array<string|string[]> | Array<SidebarGroup> | [link: string]: SidebarConfig } config
 * @returns { base: string, config: SidebarConfig }
 */
export function resolveMatchingConfig (regularPath, config) {
  if (Array.isArray(config)) {
    return {
      base: '/',
      config: config
    }
  }
  for (const base in config) {
    if (ensureEndingSlash(regularPath).indexOf(encodeURI(base)) === 0) {
      return {
        base,
        config: config[base]
      }
    }
  }
  return {}
}

export function formatDate (time, fmt = 'yyyy-MM-dd hh:mm:ss') {
  time = time.replace(/-/g, '/')
  const date = new Date(time)
  if (/(y+)/.test(fmt)) {
    fmt = fmt.replace(RegExp.$1, date.getFullYear() + '').substr(4 - RegExp.$1.length)
  }

  const o = {
    'M+': date.getMonth() + 1,
    'd+': date.getDate(),
    'h+': date.getHours(),
    'm+': date.getMinutes(),
    's+': date.getSeconds()
  }

  for (const key in o) {
    if (RegExp(`(${key})`).test(fmt)) {
      const str = o[key] + ''
      fmt = fmt.replace(RegExp.$1, str.length === 2 ? str : '0' + str)
    }
  }
  return fmt
}

// 获取时间的数字类型
export function getTimeNum (date) {
  const dateNum = !date ? 0 : new Date(date).getTime()
  return dateNum
}

// 比对时间
export function compareDate (a, b) {
  const aDateNum = getTimeNum(a.frontmatter.date)
  const bDateNum = getTimeNum(b.frontmatter.date)
  if (aDateNum === 0 || bDateNum === 0) return 0
  return bDateNum - aDateNum
}

// 向 head 中添加 style
export function addLinkToHead (href) {
  const iconLink = document.createElement('link')
  iconLink.rel = 'stylesheet'
  iconLink.href = href

  document.head.append(iconLink)
}

// 向 head 中添加 script
export function addScriptToHead (href) {
  const iconLink = document.createElement('script')
  iconLink.src = href

  document.head.append(iconLink)
}

function ensureEndingSlash (path) {
  return /(\.html|\/)$/.test(path)
    ? path
    : path + '/'
}

function resolveItem (item, pages, base ,store={}, groupDepth=1) {
  if (!store?.state) {
    store.state = {}
  }
  if (!store?.state?.currentItem) {
    store.state.currentItem = {}
}
  store.state.currentItem.item = item
  store.state.currentItem.lg = store?.state?.lg
  store.state.currentItem.path
  store.state.currentItem.base = base
  store.state.currentItem.groupDepth = groupDepth

  if(typeof item?.path === 'object' && item?.path?.[store?.state?.lg||'en']) {
    
    store.state.currentItem.path0 = item?.path
    store.state.currentItem.title0 = item.title

    return resolveItem({
      ...item,
      path: item.path[store?.state?.lg||'en']
    }, pages, base, 
    store,
    groupDepth, 
  )  
  }
  if (item === null || item === undefined) {
    return {}
  }

  if (typeof item === 'string') {
    return resolvePage(pages, item, base,store)
  } else if (Array.isArray(item)) {
    return Object.assign(resolvePage(pages, item[0], base,store), {
      title: item[1]
    })
  }
  else {
    if (groupDepth > 3) {
      console.error(
        '[vuepress] detected a too deep nested sidebar group.'
      )
    }
    const children = item.children || []
    if (children.length === 0 && item.path) {
      return Object.assign(resolvePage(pages, item.path, base,store), {
        title: item.title
      })
    }
    return {
      type: 'group',
      path: item.path,
      title: item.title,
      sidebarDepth: item.sidebarDepth,
      children: children.map(child => resolveItem(child, pages, base,store, groupDepth + 1)),
      collapsable: item.collapsable !== false
    }
  }
}
