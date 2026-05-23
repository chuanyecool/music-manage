<template>
  <div class="table">
    <div class="container">
      <div class="handle-box">
        <div class="crumbs">
          <i class="el-icon-tickets" style="font-size: 18px; padding-top: 8px">{{ this.singerName }}-音乐列表</i>
        </div>
        在当前页搜索：
        <el-input v-model="select_word" size="mini" placeholder="请输入歌曲名" class="handle-input"></el-input>
        <br>
        <br>
        搜&nbsp;&nbsp;索&nbsp;&nbsp;全&nbsp;&nbsp;部&nbsp;：
        <el-input v-model="songName" size="mini" placeholder="请输入歌曲名" class="handle-input"></el-input>
        <el-button type="primary" circle icon="el-icon-search" @click="getData"></el-button>
        <el-button type="primary" size="small" icon="el-icon-delete" round @click="delBatch">批量删除</el-button>
        <el-button type="primary" size="small" icon="el-icon-circle-plus" round
          @click="centerDialogVisible = true">添加歌曲</el-button>
      </div>
    </div>
    <el-table size="mini" ref="multipleTable" border style="width:100%" height="680px" :data="tableData"
      @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="40"></el-table-column>
      <el-table-column label="歌曲图片" width="110" align="center">
        <template slot-scope="scope">
          <div class="song-img">
            <!-- <img :src="getUrl(scope.row.pic)" style="width:100%" /> -->
            <img :src="scope.row.pic" style="width:100%" />
          </div>
          <div class="play" @click="setSongUrl(scope.row.songFilePath, scope.row.songName)">
            <div v-if="toggle == scope.row.songName">
              <svg class="icon">
                <use xlink:href="#icon-zanting"></use>
              </svg>
            </div>
            <div v-if="toggle != scope.row.songName">
              <svg class="icon">
                <use xlink:href="#icon-bofanganniu"></use>
              </svg>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="songName" label="歌名" sortable width="120" align="center"></el-table-column>

      <el-table-column label="歌词" sortable align="center">
        <template slot-scope="scope">
          <ul style="height:100px;overflow-y:scroll;">
            <li v-for="(item, index) in parseLyric(scope.row.songLyc)" :key="index">
              {{ item }}
            </li>
          </ul>
        </template>
      </el-table-column>
      <el-table-column prop="style" label="风格" sortable width="100" align="center"></el-table-column>
      <el-table-column prop="createTime" label="创建记录" sortable width="100" align="center"></el-table-column>
      <el-table-column prop="updateTime" label="更新记录" sortable width="100" align="center"></el-table-column>
      <el-table-column label="内容更新" align="center" width="120">
        <template slot-scope="scope">
          <el-upload :action="uploadUrl(scope.row.songId)" :before-upload="beforeAvatarUpload"
            :on-success="handleAvatarSuccess">
            <el-button type="primary" size="mini" icon="el-icon-picture" round>更新图片</el-button>
          </el-upload>
          <br />
          <el-upload :action="uploadSongUrl(scope.row.songId)" :before-upload="beforeSongUpload"
            :on-success="handleSongSuccess">
            <el-button type="primary" size="mini" icon="el-icon-headset" round>更新歌曲</el-button>
          </el-upload>
        </template>
      </el-table-column>

      <el-table-column label="操作" width="200" align="center">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" icon="el-icon-edit" round @click="handleEdit(scope.row)">编辑</el-button>
          <el-button size="mini" type="danger" icon="el-icon-delete" round
            @click="handleDelete(scope.row.songId)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <div class="pagination">
      <el-pagination v-show="total > 0" background @size-change="handleSizeChange" @current-change="handleCurrentChange"
        :page.sync="pageNum" :page-sizes="[1, 10, 20, 50]" :limit.sync="pageSize"
        layout="total, sizes, prev, pager, next, jumper" :total=this.total>

      </el-pagination>
    </div>

    <el-dialog title="添加歌曲" :visible.sync="centerDialogVisible" width="500px" center>
      <el-form :model="registerForm" ref="registerForm" label-width="80px" :rules="rules">
        <el-form-item prop="name" label="歌名:" size="small">
          <el-input v-model="registerForm.name" placeholder="请输入歌名"></el-input>
        </el-form-item>
        <!--                <div>
                    <label>歌名</label>
                    <el-input v-model="registerForm.name" type="text" name="name"></el-input>
                </div>-->
        <el-form-item prop="album" size="small" label="专辑:">
          <el-select v-model="registerForm.album" clearable placeholder="请选择所属专辑" :filterable="true">
            <el-option v-for="(item, index) in AlbumsTable" :key="index" :label="item.albumName" :value="item.albumId">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item prop="lyric" label="歌词:" size="small">
          <el-input v-model="registerForm.lyric" type="textarea" placeholder="请输入歌词"></el-input>
        </el-form-item>
        <el-form-item prop="style" label="风格" size="mini">
          <el-select v-model="songStyle" multiple :multiple-limit=3 :filterable="true" :reserve-keyword="true"
            placeholder="请选择至多3项">
            <el-option v-for="item in allStyleTable" :key="item.styleId" :label="item.styleName"
              :value="item.styleName">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="歌曲:">
          <div><audio :src="getUrl(musicFile)" preload controls></audio></div>
          <!--                <audio ref="audio" controls>
                                  <source :src="getUrl(musicFile)" type="audio/mpeg" >
                                </audio> 这种HTML写法在Vue中没用，要将地址写进audio标签内，而不是source标签-->
          <el-upload class="upload-demo" :action="action1" :on-success="uploadSuccess1">
            <el-button type="success" icon="el-icon-upload" round size="small">上传歌曲</el-button>
          </el-upload>
        </el-form-item>

        <el-form-item prop="photo" size="small" label="封面:">
          <el-select v-model="registerForm.photo" clearable placeholder="请选择所属专辑" :filterable="true">
            <el-option v-for="(item, index) in AlbumsTable" :key="index" :label="item.albumImg" :value="item.albumImg">
            </el-option>
          </el-select>
          <div class="image"><img :src="getUrl(registerForm.photo)"></div>
        </el-form-item>
        <!--              <el-form-item  label="封面:">
                <div class="image" ><img :src="getUrl(form.songImg)"></div>
                <el-upload class="upload-demo" :action="action" :on-success="uploadSuccess">
                  <el-button type="success" icon="el-icon-upload" round size="small">上传图片</el-button>
                </el-upload>
              </el-form-item>-->
      </el-form>
      <span slot="footer">
        <el-button type="warning" icon="el-icon-error" round size="small"
          @click="centerDialogVisible = false">取消</el-button>
        <el-button type="primary" icon="el-icon-success" round size="small" @click="addSong">确定</el-button>
      </span>
    </el-dialog>
    <el-dialog title="修改歌曲" :visible.sync="editVisible" width="500px" center>
      <el-form :model="form" ref="form" label-width="80px" :rules="rules">
        <el-form-item prop="name" label="歌名" size="mini">
          <el-input v-model="form.name" placeholder="歌名"></el-input>
        </el-form-item>
        <el-form-item prop="album" size="small" label="专辑:">
          <el-select v-model="form.album" clearable placeholder="请选择所属专辑" :filterable="true">
            <el-option v-for="(item, index) in AlbumsTable" :key="index" :label="item.albumName" :value="item.albumId">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item prop="lyric" label="歌词" size="mini">
          <el-input v-model="form.lyric" placeholder="歌词" type="textarea"></el-input>
        </el-form-item>
        <el-form-item prop="style" label="风格" size="mini">
          <el-select v-model="form.style" multiple :multiple-limit=3 filterable :reserve-keyword="true"
            placeholder="请选择至多3项">
            <el-option v-for="item in allStyleTable" :key="item.styleId" :label="item.styleName"
              :value="item.styleName">
            </el-option>
          </el-select>
        </el-form-item>
      </el-form>
      <span slot="footer">
        <el-button type="warning" icon="el-icon-error" round size="small" @click="editVisible = false">取消</el-button>
        <el-button type="primary" icon="el-icon-success" round size="small" @click="editSave">确定</el-button>
      </span>
    </el-dialog>

    <el-dialog title="删除歌曲" :visible.sync="delVisible" width="300px" center>
      <div align="center">删除不可恢复，是否确定删除？</div>
      <span slot="footer">
        <el-button type="warning" icon="el-icon-error" round size="small" @click="delVisible = false">取消</el-button>
        <el-button type="primary" icon="el-icon-success" round size="small" @click="deleteRow">确定</el-button>
      </span>
    </el-dialog>

    <!-- 切换页面歌曲暂停弹框 -->
    <el-dialog title="暂停歌曲？" :visible.sync="pauseVisible" width="300px" center>
      <div align="center">是否暂停当前播放歌曲？</div>
      <span slot="footer">
        <el-button size="mini" @click="pauseVisible = false" type="danger">继续播放</el-button>
        <el-button size="mini" @click="deleteRow" type="danger">停止播放</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { mixin } from '../mixins/index';
import { mapGetters } from 'vuex';
import '@/assets/js/iconfont.js';
import { songOfSingerId, updateSong, delSong, addSong, setSinger, allType, allStyle, AlbumBySinger } from '../api/index';
import SongAudio from "../components/SongAudio";
import URL_CONFIG from "../api";

export default {
  components: { SongAudio },
  mixins: [mixin],
  data() {
    return {
      singerId: '',               //歌手id
      singerName: '',             //歌手名
      centerDialogVisible: false, //添加弹窗是否显示
      editVisible: false,         //编辑弹窗是否显示
      delVisible: false,          //删除弹窗是否显示
      pauseVisible: false,          //切换页面弹窗是否显示
      // action: URL_CONFIG.UrlConfig.upload, //上传图片
      action1: URL_CONFIG.UrlConfig.uploadMusic, //上传歌曲
      registerForm: {      //添加框
        name: '',
        // singerName: '',
        album: '',
        lyric: '',
        // style: '',
        photo: ''
      },
      songStyle: ['流行', '华语'],
      // checkedStyles: ['流行', '华语'], //默认歌单风格
      form: {      //编辑框
        id: '',
        name: '',
        album: '',
        lyric: '',
        style: ''
      },
      songName: '', //搜索全部输入框歌手姓名
      // songImg:'', // 歌曲图片
      musicFile: '', // 歌曲地址
      defaultLyc: '[00:00:00]暂无歌词',
      tableData: [], //表格数据
      tempData: [], //临时数据，用于当前页的模糊查询
      allStyleTable: [], //所有风格
      AlbumsTable: [],   //所有专辑
      select_word: '', //当前页模糊查询中的值
      pageSize: 10,    //分页每页大小
      pageNum: 1, //当前页
      total: 0, //查询总数
      idx: -1,  //当前选择项
      multipleSelection: [],   //哪些项已经打勾
      toggle: false,           //播放器的图标状态
      song: {}, //歌曲对象
      rules: {
        name: [
          { required: true, message: '请输入歌曲名', trigger: 'blur' }
        ],
        album: [
          { required: true, message: '请选择专辑', trigger: 'blur' }
        ],
        lyric: [
          { required: true, message: '请输入歌词', trigger: 'blur' }
        ],
        style: [
          { required: true, message: '请选择风格', trigger: 'blur' },
        ],
        photo: [
          { required: true, message: '请选择封面', trigger: 'blur' },
        ],
      }
      /*            styles: [{
                      value: '华语',
                      label: '华语'
                  }, {
                      value: '粤语',
                      label: '粤语'
                  }, {
                      value: '欧美',
                      label: '欧美'
                  }, {
                      value: '日韩',
                      label: '日韩'
                  }, {
                      value: '摇滚',
                      label: '摇滚'
                  }, {
                      value: '民谣',
                      label: '民谣'
                  }, {
                      value: '流行',
                      label: '流行'
                  }, {
                      value: '选项8',
                      label: '其他'
                  }] //所有歌曲风格*/
    }
  },
  computed: {
    ...mapGetters([
      'isPlay'
    ]),
    //计算当前搜索结果表里的数据
    data() {
      return this.tableData.slice((this.pageNum - 1) * this.pageSize, this.pageNum * this.pageSize)
    }
  },
  watch: {
    //搜索框里面的内容发生变化的时候，搜索结果table列表的内容跟着它的内容发生变化
    select_word: function () {
      if (this.select_word == '') {
        this.tableData = this.tempData;
      } else {
        this.tableData = [];
        for (let item of this.tempData) {
          if (item.name.includes(this.select_word)) {
            this.tableData.push(item);
          }
        }
      }
    }
  },
  created() {
    this.singerId = this.$route.query.id;
    this.singerName = this.$route.query.name;
    this.getData();
    this.getAllStyle();
    // this.songImg = this.$route.query.pic;
    this.musicFile = this.$route.query.songFilePath;
    this.getAlbumBySinger(this.singerId);
  },
  destroyed() {
    this.pauseVisible = true;
    this.$store.commit('setIsPlay', false);
  },
  methods: {
    handleCheckedCitiesChange(value) {
      this.form.style = value
    },
    //获取当前页
    handleCurrentChange(val) {
      this.pageNum = val;
      this.getData();
    },
    //获取当前页显示条数
    handleSizeChange(val) {
      this.pageSize = val;
      this.getData();
    },
    //查询某位歌手的所有歌曲
    getData() {
      this.tempData = [];
      this.tableData = [];
      var params = { pageSize: this.pageSize, pageNum: this.pageNum, songName: this.songName, singerId: this.singerId }
      // var params = {pageSize:this.pageSize, pageNum:this.pageNum, songName:this.songName, singerId:this.singerId}
      songOfSingerId(params).then(res => {
        this.tempData = res.data.records;
        this.tableData = res.data.records;
        this.total = res.data.total
      })
    },
    //查询所有类型
    getAllStyle() {
      this.allStyleTable = [];
      allStyle().then(res => {
        if (res.code != undefined && res.code == 1) {
          for (let i in res.data) {
            this.allStyleTable.push(res.data[i]);
          }
        }
      })
    },

    //查询歌手专辑
    getAlbumBySinger(singerId) {
      this.AlbumsTable = [];
      // var params = {albumSinger:this.singerId}
      AlbumBySinger(singerId).then(res => {
        if (res.code != undefined && res.code == 1) {
          // this.AlbumsTable = res.data
          for (let i in res.data) {
            this.AlbumsTable.push(res.data[i]);
          }
        }
      })
    },
    //添加歌曲
    /*        addSong(){
                let _this = this;
                var form = new FormData(document.getElementById('tf'));
                form.set('style', _this.songStyle.toString())
                form.append('singerId',this.singerId);
                form.set('name', form.get('name'));
                form.set('album', form.get('album'));
                form.set('photo', form.get('photo'));
                if(!form.get('lyric')){
                    form.set('lyric','[00:00:00]暂无歌词');
                }
                var req = new XMLHttpRequest();
                req.onreadystatechange = function(){
                    //req.readyState == 4 获取到返回的完整数据
                    //req.status == 200 和后台正常交互完成
                    if(req.readyState == 4 && req.status == 200){
                        let res = JSON.parse(req.response);
                        if(res.code == 1){
                            _this.getData();
                            _this.registerForm = {};
                            _this.notify(res.message,'success');
                        }else{
                             _this.notify(res.message,'error');
                        }
                    }
                }
                req.open('post',`${_this.$store.state.HOST}/song/add`,false);
                req.send(form);
                _this.centerDialogVisible = false;
            },*/
    addSong() {
      this.song.songName = this.registerForm.name;
      this.song.songAlbum = this.registerForm.album;
      this.song.songSinger = this.singerId;
      this.song.style = this.songStyle.toString();
      this.song.songFilePath = this.musicFile;
      this.song.pic = this.registerForm.photo
      if (this.registerForm.lyric == '') {
        this.song.songLyc = this.defaultLyc
      } else {
        this.song.songLyc = this.registerForm.lyric
      }
      var song1 = this.song
      addSong(song1)
        .then(res => {
          if (res.code != undefined && res.code == 1) {
            this.getData();
            this.registerForm = {}
            this.notify(res.message, "success");
          } else {
            this.notify(res.message, "error");
          }
        })
        .catch(err => {
          console.log(err);
        });
      this.centerDialogVisible = false;
    },

    //弹出编辑页面
    handleEdit(row) {
      this.editVisible = true;
      this.form = {
        id: row.songId,
        name: row.songName,
        album: row.songAlbum,
        lyric: row.songLyc,
        style: (row.style || '流行').split(','),
      }
    },
    //保存编辑页面修改的数据
    editSave() {
      this.song.songId = this.form.id
      this.song.songName = this.form.name;
      this.song.songAlbum = this.form.album;
      this.song.songLyc = this.form.lyric;
      this.song.style = this.form.style.toString();
      var song1 = this.song

      updateSong(song1)
        .then(res => {
          if (res.code != undefined && res.code == 1) {
            this.getData();
            this.notify(res.message, "success");
          } else {
            this.notify(res.message, "error");
          }
        })
        .catch(err => {
          console.log(err);
        });
      this.editVisible = false;
    },
    //更新图片
    uploadUrl(id) {
      return `${this.$store.state.HOST}/song/updateSongPic?id=${id}`
    },
    /*      uploadSuccess(res, file) {
            this.songImg = res.data;
          },*/
    uploadSuccess1(res, file) {
      console.log(res);
      this.musicFile = res.data;
    },
    //批量删除已经选择的项
    delBatch() {
      for (let item of this.multipleSelection) {
        this.handleDelete(item.songId);
        this.deleteRow();
      }
      this.multipleSelection = [];
    },
    //删除一名歌手
    deleteRow() {
      delSong(this.idx)
        .then(res => {
          if (res.code != undefined && res.code == 1) {
            this.getData();
            this.notify(res.message, "success");
          } else {
            this.notify(res.message, "error");
          }
        })
        .catch(err => {
          console.log(err);
        });
      this.delVisible = false;
    },
    //解析歌词
    parseLyric(text) {
      if (text != undefined && text != null && text != '') {
        let lines = text.split("\n");
        let pattern = /\[\d{2}:\d{2}.(\d{3}|\d{2})\]/g;
        let result = [];
        for (let item of lines) {
          let value = item.replace(pattern, '');
          result.push(value);
        }
        return result;
      }
    },
    //上传歌曲之前的校验
    beforeSongUpload(file) {
      var testMsg = file.name.substring(file.name.lastIndexOf('.') + 1);
      if (testMsg != 'mp3') {
        this.$message({
          message: '文件格式错误',
          type: 'error'
        });
        return false;
      }
      return true;
    },
    //上传歌曲成功之后要做的工作
    handleSongSuccess(res) {
      let _this = this;
      if (res.code == 1) {
        _this.getData();
        _this.$notify({
          title: res.message,
          type: 'success'
        });
      } else {
        _this.$notify({
          title: res.message,
          type: 'error'
        });
      }
    },
    //更新歌曲url
    uploadSongUrl(id) {
      return `${this.$store.state.HOST}/song/updateSong?id=${id}`
    },
    //切换播放歌曲
    setSongUrl(url, name) {
      if (this.toggle == name) {
        this.toggle = false;
        this.$store.commit('setIsPlay', false);
      } else {
        this.toggle = name;
        /*             this.$store.commit('setUrl',url)//url为绝对路径时使用*/
        this.$store.commit('setUrl', url);//url为相对路径时使用
        this.$store.commit('setIsPlay', true);
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.handle-box {
  margin-bottom: 20px;
}

.song-img {
  width: 100%;
  height: 80px;
  border-radius: 5px;
  margin-bottom: 5px;
  overflow: hidden;

}

.image {
  border-radius: 5px;
  margin-bottom: 5px;

  img {
    width: 100px;
    height: 100px;
  }
}

.handle-input {
  width: 300px;
  display: inline-block;
}

.pagination {
  display: flex;
  justify-content: center;
}

.play {
  position: absolute;
  z-index: 100;
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  top: 18px;
  left: 15px;
}

.icon {
  width: 2em;
  height: 2em;
  color: white;
  fill: currentColor;
  overflow: hidden;
}

/* 更改elememt-ui地固定样式 */
/*按钮的背景颜色样式*/
.el-button--primary {
  background-color: rgb(27, 179, 168) !important;
}

/*鼠标经过*/
.el-button--primary:hover {
  background-color: rgb(179, 144, 133) !important;
}

/*鼠标按下*/
.el-button--primary:focus {
  background-color: rgb(27, 179, 168) !important;
}
</style>
