/* eslint-disable no-proto */
import postMixin from './mixins/posts'
import localMixin from './mixins/locales'
// import currentRouteMixin from './mixins/currentRouteMixin'
import { interceptRouterError, fixRouterError404 } from './helpers/other'

export default ({
  Vue,
  siteData,
  isServer,
  router
}) => {
  Vue.mixin(postMixin)
  Vue.mixin(localMixin)
  // Vue.mixin(currentRouteMixin);
  // if (!isServer) {
  //   addScriptToHead('//kit.fontawesome.com/51b01de608.js')
  //   registerCodeThemeCss(siteData.themeConfig.codeTheme)
  // }

  interceptRouterError(router)
  fixRouterError404(router)
}
