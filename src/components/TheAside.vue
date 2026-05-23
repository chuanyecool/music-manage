<template>
  <div class="sidebar">
    <el-menu class="sidebar-el-menu" :default-active="onRoutes" :collapse="collapse" text-color="#f9db04"
      active-text-color="#76e4ff" router @open="handleOpen" @close="handleClose">
      <template v-for="item in items">
        <template>
          <el-menu-item :index="item.index" :key="item.index">
            <i :class="item.icon"></i>
            {{ item.title }}
          </el-menu-item>
        </template>
      </template>
      <el-submenu index="tag">
        <template slot="title">
          <i class="el-icon-collection-tag"></i>
          标签管理
        </template>
        <el-menu-item index="Style">
          <i class="el-icon-s-flag"></i>风格标签</el-menu-item>
        <el-menu-item index="Type">
          <i class="el-icon-umbrella"></i>类型标签</el-menu-item>
      </el-submenu>

    </el-menu>
  </div>
</template>

<script>
import bus from "../assets/js/bus"
export default {
  data() {
    return {
      collapse: false,
      items: [
        {
          icon: 'el-icon-s-home',
          index: 'Info',
          title: '系统首页'
        },
        {
          icon: 'el-icon-s-custom',
          index: 'Consumer',
          title: '用户管理'
        },
        {
          icon: 'el-icon-mic',
          index: 'Singer',
          title: '歌手管理'
        },
        {
          icon: 'el-icon-s-promotion',
          index: 'SongList',
          title: '歌单管理'
        },
        {
          icon: 'el-icon-s-data',
          index: 'RankList',
          title: '排行榜管理'
        },
        {
          icon: 'el-icon-files',
          index: 'Album',
          title: '专辑管理'
        },
        {
          icon: 'el-icon-picture',
          index: 'Slide',
          title: '轮播图管理'
        },
        {
          icon: 'el-icon-picture',
          index: 'Comments',
          title: '评论管理'
        }

      ]
    }
  },
  computed: {
    onRoutes() {
      return this.$route.path.replace('/', '');
    }
  },
  created() {
    //通过Bus进行组件间的通信，来折叠侧边栏
    bus.$on('collapse', msg => {
      this.collapse = msg
    })
  },
  methods: {
    handleOpen(key, keyPath) {
      console.log(key, keyPath);
    },
    handleClose(key, keyPath) {
      console.log(key, keyPath);
    }
  }
}
</script>

<style lang="scss" scoped>
.sidebar {
  display: block;
  position: absolute;
  left: 0;
  top: 70px;
  bottom: 0;
  overflow-y: scroll;
  box-shadow: 10px 10px 15px #909090;
}

.sidebar::-webkit-scrollbar {
  width: 0;
}

.sidebar-el-menu:not(.el-menu--collapse) {
  width: 150px;
  background: linear-gradient(to bottom, #397bce, #b3776f);
}

.sidebar>ul {
  width: 48px;
  height: 100%;
}
</style>
