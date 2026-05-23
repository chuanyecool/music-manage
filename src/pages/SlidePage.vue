<template>
  <div class="table">
    <div class="container">
      <div class="handle-box">
        在当前页搜索：
        <el-input v-model="select_word" size="mini" placeholder="筛选关键字" class="handle-input"></el-input>
        <br>
        <br>
        搜&nbsp;&nbsp;索&nbsp;&nbsp;全&nbsp;&nbsp;部&nbsp;：
        <el-input v-model="slideName" size="mini" placeholder="请输入轮播图名" class="handle-input"></el-input>
        <el-button type="primary" circle icon="el-icon-search" @click="getData"></el-button>
        <el-button type="primary" size="small" icon="el-icon-delete" round @click="delBatch">&nbsp;批量删除</el-button>
        <el-button type="primary" size="small" icon="el-icon-circle-plus" round
          @click="centerDialogVisible = true">&nbsp;添加轮播图</el-button>
      </div>
    </div>
    <el-table size="mini" ref="multipleTable" border style="width:100%" height="680px" :data="tableData"
      highlight-current-row :default-sort="{ prop: 'createTime', order: 'descending' }"
      @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="40"></el-table-column>
      <el-table-column label="轮播图片" align="center">
        <template slot-scope="scope">
          <div class="songList-img">
            <img :src="getUrl(scope.row.slideImg)" style="width:100%" />
          </div>
          <el-upload :action="uploadUrl(scope.row.slideId)" :before-upload="beforeAvatarUpload"
            :on-success="handleAvatarSuccess">
            <el-button size="mini">更新图片</el-button>
          </el-upload>
        </template>
      </el-table-column>
      <el-table-column prop="slideName" sortable label="轮播图名" width="200" align="center">
        <template slot-scope="scope">
          <el-tag type="success" disable-transitions>{{ scope.row.slideName }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="slideAlbumId" sortable label="所属专辑" width="150" align="center"></el-table-column>
      <el-table-column prop="slideValid" width="150" label="是否启用" align="center">
        <template slot-scope="scope">
          <el-switch v-model="scope.row.slideValid" :active-value="1" :inactive-value="0" active-color="#1BB3A8"
            inactive-color="#B9B9B9" @change="changeSwitch(scope.row)" />
        </template>
      </el-table-column>
      <el-table-column prop="createTime" sortable label="创建记录" width="150" align="center"></el-table-column>
      <el-table-column prop="updateTime" sortable label="更新记录" width="150" align="center"></el-table-column>
      <el-table-column label="操作" width="200" align="center">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" icon="el-icon-edit" @click="handleEdit(scope.row)">编辑</el-button>
          <el-button size="mini" type="danger" icon="el-icon-delete"
            @click="handleDelete(scope.row.slideId)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <div class="pagination" style="text-align: right">
      <el-pagination v-show="total > 0" background @size-change="handleSizeChange" @current-change="handleCurrentChange"
        :page.sync="pageNum" :page-sizes="[2, 10, 20, 50]" :limit.sync="pageSize"
        layout="total, sizes, prev, pager, next, jumper" :total=this.total>

      </el-pagination>
    </div>

    <el-dialog title="添加轮播图" :visible.sync="centerDialogVisible" width="500px" center>
      <el-form :model="registerForm" ref="registerForm" label-width="100px" :rules="rules">
        <el-form-item prop="slideName" label="轮播图名：" size="small">
          <el-input v-model="registerForm.slideName" placeholder="请输入轮播图名"></el-input>
        </el-form-item>
        <el-form-item prop="slideAlbumId" label="所属专辑：" size="small">
          <!-- <el-input v-model="registerForm.style" placeholder="风格"></el-input> -->
          <el-select v-model="registerForm.slideAlbumId" clearable placeholder="请选择专辑" filterable>
            <el-option v-for="item in AlbumsTable" :key="item.albumId" :label="item.albumName" :value="item.albumId">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item prop="slideValid" label="是否启用：" size="small">
          <el-switch v-model="registerForm.slideValid" :active-value="1" :inactive-value="0" active-color="#1BB3A8"
            inactive-color="#B9B9B9" />
        </el-form-item>
        <el-form-item label="轮播图:">
          <div class="image"><img :src="getUrl(slideImg)"></div>
          <el-upload class="upload-demo" :action="action" :on-success="uploadSuccess">
            <el-button type="success" icon="el-icon-upload" round size="small">上传封面</el-button>
          </el-upload>
        </el-form-item>
      </el-form>
      <span slot="footer">
        <el-button type="warning" icon="el-icon-error" round size="small"
          @click="centerDialogVisible = false">取消</el-button>
        <el-button type="primary" icon="el-icon-success" round size="small" @click="addSlide">确定</el-button>
      </span>
    </el-dialog>

    <el-dialog title="修改轮播图" :visible.sync="editVisible" width="500px" center>
      <el-form :model="form" ref="form" label-width="100px" :rules="rules">
        <el-form-item prop="slideName" label="轮播图名：" size="small">
          <el-input v-model="form.slideName" placeholder="请输入轮播图名"></el-input>
        </el-form-item>
        <el-form-item prop="slideAlbumId" label="所属专辑：" size="small">
          <!-- <el-input v-model="registerForm.style" placeholder="风格"></el-input> -->
          <el-select v-model="form.slideAlbumId" clearable placeholder="请选择专辑" filterable>
            <el-option v-for="item in AlbumsTable" :key="item.albumId" :label="item.albumName" :value="item.albumId">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item prop="slideValid" label="是否启用：" size="small">
          <el-switch v-model="form.slideValid" :active-value="1" :inactive-value="0" active-color="#1BB3A8"
            inactive-color="#B9B9B9" />
        </el-form-item>
      </el-form>
      <span slot="footer">
        <el-button type="warning" icon="el-icon-error" round size="small" @click="editVisible = false">取消</el-button>
        <el-button type="primary" icon="el-icon-success" round size="small" @click="editSave">确定</el-button>
      </span>
    </el-dialog>
    <el-dialog title="删除歌单" :visible.sync="delVisible" width="300px" center>
      <div align="center">删除不可恢复，是否确定删除？</div>
      <span slot="footer">
        <el-button type="warning" icon="el-icon-error" round size="small" @click="delVisible = false">取消</el-button>
        <el-button type="primary" icon="el-icon-success" round size="small" @click="deleteRow">确定</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
import { getAllSlidePage, setSlide, updateSlide, delSlide, getAllAlbum } from '../api/index';
import { mixin } from '../mixins/index';
import URL_CONFIG from "../api"; //引入常量
export default {
  mixins: [mixin],
  data() {
    return {
      centerDialogVisible: false, //添加弹窗是否显示
      editVisible: false,         //编辑弹窗是否显示
      delVisible: false,          //删除弹窗是否显示
      action: URL_CONFIG.UrlConfig.upload,
      registerForm: {      //添加框
        slideName: '',
        slideAlbumId: '',
        slideValid: '',
      },
      form: {      //编辑框
        id: '',
        slideName: '',
        slideAlbumId: '',
        slideValid: '',
      },
      tableData: [],
      tempData: [],
      AlbumsTable: [],
      select_word: '',
      slideImg: '', // 专辑图片
      pageSize: 10,    //分页每页大小
      pageNum: 1,  //当前页
      total: 0, //查询总数
      idx: -1,          //当前选择项
      multipleSelection: [],   //哪些项已经打勾
      slide: {},     //专辑对象
      slideName: '',   //专辑名称
      rules: {
        slideName: [
          { required: true, message: '请输入轮播名', trigger: 'blur' }
        ],
        slideAlbumId: [
          { required: true, message: '请选择专辑', trigger: 'blur' }
        ],
        slideValid: [
          { required: true, message: '是否启用', trigger: 'blur' }
        ],
      }
    }
  },
  computed: {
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
          if (item.slideName.includes(this.select_word)) {
            this.tableData.push(item);
          }
        }
      }
    }
  },
  created() {
    this.getData();
    this.getAllAlbum();
    this.slideImg = this.$route.query.slideImg;
  },
  methods: {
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
    //siwtch开关状态改变
    changeSwitch(row) {
      // console.log(row)
      // console.log(row.isShow)
      this.slide.slideId = row.slideId;
      this.slide.slideValid = row.slideValid
      const slide1 = this.slide;
      updateSlide(slide1).then(res => {
        this.getData();
        // console.log(res)
        if (row.slideValid == 1) {
          this.$message({
            message: '启用成功！',
            type: 'success'
          });
        } else {
          this.$message.error('已禁用！');
        }
      }).catch(err => {
        this.$message.error('启用失败！');
      })
    },
    //查询所有轮播图
    getData() {
      this.tempData = [];
      this.tableData = [];
      var params = { pageSize: this.pageSize, pageNum: this.pageNum, name: this.slideName }
      getAllSlidePage(params).then(res => {
        this.tempData = res.data.records;
        this.tableData = res.data.records;
        this.total = res.data.total
      })
    },
    //查询所有专辑
    getAllAlbum() {
      this.AlbumsTable = [];
      getAllAlbum().then(res => {
        if (res.code != undefined && res.code == 1) {
          // this.AlbumsTable = res.data
          for (let i in res.data) {
            this.AlbumsTable.push(res.data[i]);
          }
        }
      })
    },
    //添加轮播图
    addSlide() {
      this.slide.slideName = this.registerForm.slideName;
      this.slide.slideAlbumId = this.registerForm.slideAlbumId;
      this.slide.slideValid = this.registerForm.slideValid;
      this.slide.slideImg = this.slideImg;
      const slide1 = this.slide;
      setSlide(slide1)
        .then(res => {
          if (res.code != undefined && res.code == 1) {
            this.getData();
            this.registerForm = {};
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
        id: row.slideId,
        slideName: row.slideName,
        slideAlbumId: row.slideAlbumId,
        slideValid: row.slideValid,
      }
    },
    //保存编辑页面修改的数据
    editSave() {
      this.slide.slideId = this.form.id;
      this.slide.slideName = this.form.slideName;
      this.slide.slideAlbumId = this.form.slideAlbumId;
      this.slide.slideValid = this.form.slideValid;
      const slide1 = this.slide;
      updateSlide(slide1)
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
      return `${this.$store.state.HOST}/slide/updateSlidePic?id=${id}`
    },
    uploadSuccess(res, file) {
      this.slideImg = res.data;
    },
    //批量删除已经选择的项
    delBatch() {
      for (let item of this.multipleSelection) {
        this.handleDelete(item.slideId);
        this.deleteRow();
      }
      this.multipleSelection = [];
    },
    //删除一个轮播图
    deleteRow() {
      delSlide(this.idx)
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
  }
}
</script>

<style lang="scss" scoped>
.handle-box {
  margin-bottom: 20px;
}

.songList-img {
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
