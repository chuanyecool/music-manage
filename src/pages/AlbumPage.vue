<template>
  <div class="table">
    <div class="container">
      <div class="handle-box">
        在当前页搜索：
        <el-input v-model="select_word" size="mini" placeholder="筛选关键字" class="handle-input"></el-input>
        <br>
        <br>
        搜&nbsp;&nbsp;索&nbsp;&nbsp;全&nbsp;&nbsp;部&nbsp;：
        <el-input v-model="albumName" size="mini" placeholder="请输入专辑名" class="handle-input"></el-input>
        <el-button type="primary" circle icon="el-icon-search" @click="getData"></el-button>
        <el-button type="primary" size="small" icon="el-icon-delete" round @click="delBatch">&nbsp;批量删除</el-button>
        <el-button type="primary" size="small" icon="el-icon-circle-plus" round @click="centerDialogVisible = true">&nbsp;添加专辑</el-button>
      </div>
    </div>
    <el-table size="mini" ref="multipleTable" border style="width:100%" height="680px"
              :data="tableData" highlight-current-row
              :default-sort = "{prop: 'albumTime', order: 'descending'}"
              @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="40"></el-table-column>
      <el-table-column label="专辑封面" width="110" align="center">
        <template slot-scope="scope">
          <div class="songList-img">
            <img :src="getUrl(scope.row.albumImg)" style="width:100%"/>
          </div>
          <el-upload :action="uploadUrl(scope.row.albumId)" :before-upload="beforeAvatarUpload"
                     :on-success="handleAvatarSuccess">
            <el-button size="mini">更新图片</el-button>
          </el-upload>
        </template>
      </el-table-column>
      <el-table-column prop="albumName" sortable label="专辑名" width="150" align="center">
        <template slot-scope="scope">
          <el-tag type="success" disable-transitions>{{scope.row.albumName}}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="albumSinger" sortable label="歌手" width="100" align="center"></el-table-column>
      <el-table-column label="简介" align="center">
        <template slot-scope="scope">
          <p style="height:100px;overflow-y:scroll">{{scope.row.albumDetails}}</p>
        </template>
      </el-table-column>
      <el-table-column prop="albumTime" sortable label="发行时间" width="100" align="center"></el-table-column>
      <el-table-column prop="updateTime" sortable label="更新记录" width="100" align="center"></el-table-column>
      <el-table-column label="操作" width="200" align="center">
        <template slot-scope="scope">
          <el-button type="primary" size="mini" icon="el-icon-edit"  @click="handleEdit(scope.row)">编辑</el-button>
          <el-button size="mini" type="danger"  icon="el-icon-delete"  @click="handleDelete(scope.row.albumId)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <div class="pagination" style="text-align: right">
      <el-pagination
        v-show="total > 0"
        background
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
        :page.sync="pageNum"
        :page-sizes="[2, 10, 20, 50]"
        :limit.sync="pageSize"
        layout="total, sizes, prev, pager, next, jumper"
        :total=this.total>

      </el-pagination>
    </div>

    <el-dialog title="添加专辑" :visible.sync="centerDialogVisible" width="500px" center>
      <el-form :model="registerForm" ref="registerForm" label-width="80px" :rules="rules">
        <el-form-item prop="albumName" label="专辑名：" size="small">
          <el-input v-model="registerForm.albumName" placeholder="请输入专辑名"></el-input>
        </el-form-item>
        <el-form-item prop="albumSinger" label="歌手：" size="small">
          <el-select  v-model="registerForm.albumSinger" clearable placeholder="请选择歌手" filterable>
            <el-option v-for="(item,index) in allSingerTable"
                       :key="item.singerId"
                       :label="item.singerName"
                       :value="item.singerId">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item prop="introduction" label="简介：" size="small">
          <el-input v-model="registerForm.introduction" placeholder="请输入简介" type="textarea"></el-input>
        </el-form-item>
        <el-form-item prop="albumTime" sortable label="发行时间" size="small">
          <el-date-picker
            v-model="registerForm.albumTime"
            type="date"
            placeholder="选择日期"
            format="yyyy 年 MM 月 dd 日"
            value-format="yyyy-MM-dd">
          </el-date-picker>
        </el-form-item>
        <el-form-item label="封面:">
          <div class="image" ><img :src="getUrl(albumImg)"></div>
          <el-upload class="upload-demo" :action="action" :on-success="uploadSuccess">
            <el-button type="success" icon="el-icon-upload" round size="small">上传封面</el-button>
          </el-upload>
        </el-form-item>
      </el-form>
      <span slot="footer">
                <el-button type="warning" icon="el-icon-error" round size="small" @click="centerDialogVisible = false">取消</el-button>
                <el-button type="primary" icon="el-icon-success" round size="small" @click="addAlbum">确定</el-button>
            </span>
    </el-dialog>

    <el-dialog title="修改专辑" :visible.sync="editVisible" width="500px" center>
      <el-form :model="form" ref="form" label-width="80px" :rules="rules">
        <el-form-item prop="albumName" label="专辑名：" size="small">
          <el-input v-model="form.albumName" placeholder="请输入专辑名"></el-input>
        </el-form-item>
        <el-form-item prop="albumSinger" label="歌手：" size="small">
          <!-- <el-input v-model="registerForm.style" placeholder="风格"></el-input> -->
          <el-select  v-model="form.albumSinger" clearable placeholder="请选择歌手" filterable>
            <el-option v-for="item in allSingerTable"
                       :key="item.singerId"
                       :label="item.singerName"
                       :value="item.singerId">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item prop="introduction" label="简介：" size="small">
          <el-input v-model="form.introduction" placeholder="简介" type="textarea"></el-input>
        </el-form-item>
        <el-form-item prop="albumTime" sortable label="发行时间" size="small">
          <el-date-picker
            v-model="form.albumTime"
            type="date"
            placeholder="选择日期"
            format="yyyy 年 MM 月 dd 日"
            value-format="yyyy-MM-dd">
          </el-date-picker>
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
  import {getAllAlbumPage, setAlbum, updateAlbum, delAlbum, allSinger} from '../api/index';
  import { mixin } from '../mixins/index';
  import URL_CONFIG from "../api"; //引入常量
  export default {
    mixins: [mixin],
    data(){
      return{
        centerDialogVisible: false, //添加弹窗是否显示
        editVisible: false,         //编辑弹窗是否显示
        delVisible: false,          //删除弹窗是否显示
        action: URL_CONFIG.UrlConfig.upload,
        registerForm:{      //添加框
          albumName: '',
          albumSinger:'',
          introduction: '',
          albumTime: '',
        },
        form:{      //编辑框
          id: '',
          albumName: '',
          albumSinger:'',
          introduction: '',
          albumTime: '',
        },
        tableData: [],
        tempData: [],
        allSingerTable:[],
        select_word: '',
        albumImg:'', // 专辑图片
        pageSize: 10,    //分页每页大小
        pageNum: 1,  //当前页
        total: 0, //查询总数
        idx: -1,          //当前选择项
        multipleSelection: [],   //哪些项已经打勾
        album: {},     //专辑对象
        albumName: '',   //专辑名称
        rules: {
          albumName: [
            {required: true,message: '请输入专辑名',trigger: 'blur'}
          ],
          albumSinger: [
            {required: true,message: '请选择歌手',trigger: 'blur'}
          ],
          introduction: [
            {required: true,message: '请输入简介',trigger: 'blur'}
          ],
          albumTime: [
            {required: true,message: '请输入发行时间',trigger: 'blur'},
          ],
        }
      }
    },
    computed:{
      //计算当前搜索结果表里的数据
      data(){
        return this.tableData.slice((this.pageNum - 1) * this.pageSize,this.pageNum * this.pageSize)
      }
    },
    watch:{
      //搜索框里面的内容发生变化的时候，搜索结果table列表的内容跟着它的内容发生变化
      select_word: function(){
        if(this.select_word == ''){
          this.tableData = this.tempData;
        }else{
          this.tableData = [];
          for(let item of this.tempData){
            if(item.albumName.includes(this.select_word)){
              this.tableData.push(item);
            }
          }
        }
      }
    },
    created(){
      this.getData();
      this.getAllSinger();
      this.albumImg = this.$route.query.albumImg;
    },
    methods:{
      //获取当前页
      handleCurrentChange(val){
        this.pageNum = val;
        this.getData();
      },
      //获取当前页显示条数
      handleSizeChange(val){
        this.pageSize = val;
        this.getData();
      },
      //查询所有专辑
      getData(){
        this.tempData = [];
        this.tableData = [];
        var params = {pageSize:this.pageSize, pageNum:this.pageNum, name:this.albumName}
        getAllAlbumPage(params).then(res => {
          this.tempData = res.data.records;
          this.tableData = res.data.records;
          this.total = res.data.total
        })
      },
      //查询所有歌手
      getAllSinger() {
        this.allSingerTable = [];
        allSinger().then(res => {
          for(let i in res.data){
            this.allSingerTable.push(res.data[i]);
          }
        })
      },
      //添加歌单
      addAlbum(){
        this.album.albumName = this.registerForm.albumName;
        this.album.albumSinger = this.registerForm.albumSinger;
        this.album.albumDetails = this.registerForm.introduction;
        this.album.albumTime = this.registerForm.albumTime;
        this.album.albumImg = this.albumImg;
        var album1 = this.album
        setAlbum(album1)
          .then(res => {
            if(res.code != undefined && res.code == 1){
              this.getData();
              this.registerForm = {};
              this.notify(res.message,"success");
            }else{
              this.notify(res.message,"error");
            }
          })
          .catch(err => {
            console.log(err);
          });
        this.centerDialogVisible = false;
      },
      //弹出编辑页面
      handleEdit(row){
        this.editVisible = true;
        this.form = {
          id: row.albumId,
          albumName: row.albumImg,
          albumSinger:row.albumSinger,
          introduction: row.albumDetails,
          albumTime:row.albumTime,
        }
      },
      //保存编辑页面修改的数据
      editSave(){
        this.album.albumId = this.form.id;
        this.album.albumName = this.form.albumName;
        this.album.albumSinger = this.form.albumSinger;
        this.album.albumDetails = this.form.introduction;
        this.album.albumTime = this.form.albumImg;
        const album1 = this.album;
        updateAlbum(album1)
          .then(res => {
            if(res.code != undefined && res.code == 1){
              this.getData();
              this.notify(res.message,"success");
            }else{
              this.notify(res.message,"error");
            }
          })
          .catch(err => {
            console.log(err);
          });
        this.editVisible = false;
      },
      //更新图片
      uploadUrl(id){
        return `${this.$store.state.HOST}/album/updateAlbumPic?id=${id}`
      },
      uploadSuccess(res, file) {
        this.albumImg = res.data;
      },
      //批量删除已经选择的项
      delBatch(){
        for(let item of this.multipleSelection){
          this.handleDelete(item.albumId);
          this.deleteRow();
        }
        this.multipleSelection = [];
      },
      //删除一个歌单
      deleteRow(){
        delAlbum(this.idx)
          .then(res => {
            if(res.code != undefined && res.code == 1){
              this.getData();
              this.notify(res.message,"success");
            }else{
              this.notify(res.message,"error");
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
  .handle-box{
    margin-bottom: 20px;
  }
  .songList-img{
    width: 100%;
    height: 80px;
    border-radius: 5px;
    margin-bottom: 5px;
    overflow: hidden;
  }
  .image{
    border-radius: 5px;
    margin-bottom: 5px;

    img {
      width: 100px;
      height: 100px;
    }
  }
  .handle-input{
    width: 300px;
    display: inline-block;
  }
  .pagination{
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
