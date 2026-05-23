import Vue from 'vue'
import Router from 'vue-router'

Vue.use(Router)

export default new Router({
  routes: [
    {
      path: '/',
      component: resolve => require(['../pages/Login.vue'],resolve)
    },
    {
      path: '/Home',
      component: resolve => require(['../components/Home.vue'],resolve),
      children: [
        {
          path: '/Info',
          component: resolve => require(['../pages/InfoPage.vue'],resolve)
        },
        {
          path: '/Consumer',
          component: resolve => require(['../pages/ConsumerPage.vue'],resolve)
        },
        {
          path: '/Singer',
          component: resolve => require(['../pages/SingerPage.vue'],resolve)
        },
        {
          path: '/SongList',
          component: resolve => require(['../pages/SongListPage.vue'],resolve)
        },
        {
          path: '/RankList',
          component: resolve => require(['../pages/RankListPage.vue'],resolve)
        },
        {
          path: '/Song',
          component: resolve => require(['../pages/SongPage.vue'],resolve)
        },
        {
          path: '/ListSong',
          component: resolve => require(['../pages/ListSongPage.vue'],resolve)
        },
        {
          path: '/Comment',
          component: resolve => require(['../pages/CommentPage.vue'],resolve)
        },
        {
          path: '/Album',
          component: resolve => require(['../pages/AlbumPage.vue'],resolve)
        },
        {
          path: '/Slide',
          component: resolve => require(['../pages/SlidePage.vue'],resolve)
        },
        {
          path: '/Type',
          component: resolve => require(['../pages/TypePage.vue'],resolve)
        },
        {
          path: '/Style',
          component: resolve => require(['../pages/StylePage.vue'],resolve)
        },
        {
          path: '/Comments',
          component: resolve => require(['../pages/CommentPage.vue'],resolve)
        },
      ]
    },
  ]
})
