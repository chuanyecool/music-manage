<template>
    <div class="table">
        <div class="container">
            <div class="handle-box">
                在当前页搜索：
                <el-input v-model="select_word" size="mini" placeholder="请输入歌手名" class="handle-input"></el-input>

                <br>
                搜&nbsp;&nbsp;索&nbsp;&nbsp;全&nbsp;&nbsp;部&nbsp;：
                <el-input v-model="name" size="mini" placeholder="请输入歌手名" class="handle-input"></el-input>
                <el-button type="primary" circle icon="el-icon-search" @click="getData"></el-button>
                <el-button type="primary" size="small" icon="el-icon-delete" round @click="delBatch">&nbsp;批量删除</el-button>
                <el-button type="primary" size="small" icon="el-icon-circle-plus" round @click="centerDialogVisible = true">&nbsp;添加歌手</el-button>
            </div>
        </div>
<!--      :header-cell-style="headerCellStyle"-->
        <el-table  size="mini" ref="multipleTable" border style="width:100%" height="680px" :data="this.tableData" @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="40"></el-table-column>
            <el-table-column label="歌手图片" width="110" align="center">
                <template slot-scope="scope">
                    <div class="singer-img">
<!--                      <img :src="scope.row.singerPhoto" style="width:100%"/>-->
                        <img :src="getUrl(scope.row.singerPhoto)" style="width:100%"/>
                    </div>
                    <el-upload :action="uploadUrl(scope.row.singerId)" :before-upload="beforeAvatarUpload"
                        :on-success="handleAvatarSuccess">
<!--                  <el-upload :action="scope.row.singerId" :before-upload="beforeAvatarUpload"
                             :on-success="handleAvatarSuccess">-->
                        <el-button size="mini">更改图片</el-button>
                    </el-upload>
                </template>
            </el-table-column>
            <el-table-column prop="singerName" label="歌手" sortable width="120" align="center">
            </el-table-column>
            <el-table-column  label="性别" width="80" sortable align="center" >
                <template slot-scope="scope">
                    {{changeSex(scope.row.sex)}}
                </template>
            </el-table-column>
<!--            <el-table-column label="生日" width="120" align="center">
                <template slot-scope="scope">
                    {{attachBirth(scope.row.birth)}}
                </template>
            </el-table-column>-->
            <el-table-column prop="location" label="地区" sortable width="100" align="center"></el-table-column>
            <el-table-column prop="singerDetails" label="简介" sortable align="center"></el-table-column>
            <el-table-column prop="singerType" label="类型" sortable width="90" align="center"></el-table-column>
            <el-table-column label="歌曲管理" width="120"  align="center" prop="singerDetails">
                <template slot-scope="scope">
                    <el-button type="primary" size="mini" icon="el-icon-headset"  @click="songEdit(scope.row.singerId,scope.row.singerName)">歌曲管理</el-button>
                </template>
            </el-table-column>
            <el-table-column  icon="el-icon-edit" label="操作" width="190" align="center">
                <template slot-scope="scope">
                    <el-button type="primary" size="mini" icon="el-icon-edit" @click="handleEdit(scope.row)">编辑</el-button>
                    <el-button size="mini" icon="el-icon-delete" type="danger" @click="handleDelete(scope.row.singerId)">删除</el-button>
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

        <el-dialog title="添加歌手" :visible.sync="centerDialogVisible" width="500px" center>
            <el-form :model="registerForm" ref="registerForm" label-width="80px" :rules="rules">
                <el-form-item prop="name" label="歌手名:" size="small">
                    <el-input v-model="registerForm.name" placeholder="歌手名"></el-input>
                </el-form-item>
                <el-form-item label="性别:" size="small">
                    <el-radio-group v-model="registerForm.sex">
                        <el-radio :label="0">女</el-radio>
                        <el-radio :label="1">男</el-radio>
                       <el-radio :label="2">组合</el-radio>
                    </el-radio-group>
                </el-form-item>
<!--                <el-form-item prop="birth" label="生日" size="mini">
                    &lt;!&ndash; <el-date-picker type="date" placeholder="选择日期" value-format="yyyy-MM-dd" v-model="registerForm.birth"  style="width:100%"></el-date-picker> &ndash;&gt;
                     <el-date-picker
                        v-model="registerForm.birth"
                        type="date"
                        placeholder="选择日期"
                        format="yyyy 年 MM 月 dd 日"
                        value-format="yyyy-MM-dd">
                    </el-date-picker>
                </el-form-item>-->
                <el-form-item prop="location" label="地区:" size="small">
                    <!-- <el-input v-model="registerForm.location" placeholder="国籍-省(市州)"></el-input> -->
                    <el-select clearable placeholder="请选择国籍" filterable style="width: 77.9%" v-model="registerForm.location">
                        <el-option-group v-for="group in country" :key="group.label" :label="group.label">
                            <el-option v-for="item in group.options" :key="item.value" :label="item.label" :value="item.label">
                                <span style="float: left">{{ item.label }}</span>
                                <span style="float: right; color: #8492a6; font-size: 13px">{{ item.value }}</span>
                            </el-option>
                        </el-option-group>
                    </el-select>
                </el-form-item>
                <el-form-item prop="introduction" label="简介:" size="small">
                    <el-input v-model="registerForm.introduction" placeholder="简介" type="textarea"></el-input>
                </el-form-item>
              <el-form-item prop="singerType"  size="small" label="类型:">
<!--                :remote="true"
                style="width: 100%;"
                reserve-keyword-->
                <el-select  v-model="registerForm.singerType" clearable placeholder="请选择歌手类型"
                            :filterable="true">
                  <el-option v-for="item in allTypeTable"
                             :key="item.typeId"
                             :label="item.typeName"
                             :value="item.typeName">
                  </el-option>
                </el-select>
              </el-form-item >
              <el-form-item label="头像:">
              <div class="image" ><img :src="getUrl(singerImg)"></div>
              <el-upload class="upload-demo" :action="action" :on-success="uploadSuccess">
                <el-button type="success" icon="el-icon-upload" round size="small">上传图片</el-button>
              </el-upload>
              </el-form-item>
            </el-form>
            <span slot="footer" class="dialog-footer">
                <el-button type="warning" icon="el-icon-error" round size="small" @click="centerDialogVisible = false">取消</el-button>
                <el-button type="primary" icon="el-icon-success" round size="small" @click="addSinger">确定</el-button>
            </span>
        </el-dialog>

        <el-dialog title="修改歌手" :visible.sync="editVisible" width="500px"  center>
            <el-form :model="form" ref="form" label-width="80px" :rules="rules">
                <el-form-item prop="name" label="歌手名：" size="small">
                    <el-input v-model="form.name" placeholder="歌手名"></el-input>
                </el-form-item>
                <el-form-item label="性别:" size="small">
                    <el-radio-group v-model="form.sex">
                        <el-radio :label="0">女</el-radio>
                        <el-radio :label="1">男</el-radio>
                        <el-radio :label="2">组合</el-radio>
                    </el-radio-group>
                </el-form-item>
<!--                <el-form-item prop="birth" label="生日" size="mini">
                    &lt;!&ndash; <el-date-picker type="date" placeholder="选择日期" v-model="form.birth" style="width:100%"></el-date-picker> &ndash;&gt;
                    <el-date-picker
                            v-model="form.birth"
                            type="date"
                            placeholder="选择日期"
                            format="yyyy 年 MM 月 dd 日"
                            value-format="yyyy-MM-dd">
                        </el-date-picker>
                </el-form-item>-->
                <el-form-item prop="location" label="地区:" size="small">
                    <!-- <el-input v-model="form.location" placeholder="国籍-省(市州)"></el-input> -->
                    <el-select  clearable placeholder="请选择国籍" filterable style="width: 77.9%" v-model="form.location">
                        <el-option-group v-for="group in country" :key="group.label" :label="group.label">
                            <el-option v-for="item in group.options" :key="item.value" :label="item.label" :value="item.label">
                                <span style="float: left">{{ item.label }}</span>
                                <span style="float: right; color: #8492a6; font-size: 13px">{{ item.value }}</span>
                            </el-option>
                        </el-option-group>
                    </el-select>
                </el-form-item>
                <el-form-item prop="introduction" label="简介:" size="custom">
                    <el-input v-model="form.introduction" placeholder="简介" type="textarea"></el-input>
                </el-form-item>
              <el-form-item prop="type" size="small" label="类型:">
                <el-select  v-model="form.type" clearable placeholder="请选择歌手类型"
                            :filterable="true" style="width: 77.9%">
                  <el-option v-for="item in allTypeTable"
                             :key="item.typeId"
                             :label="item.typeName"
                             :value="item.typeName">
                  </el-option>
                </el-select>
              </el-form-item >
              <el-form-item  label="头像:">
                <div class="image" ><img :src="getUrl(form.Img)"></div>
                <el-upload class="upload-demo" :action="action" :on-success="uploadSuccess">
                  <el-button type="success" icon="el-icon-upload" round size="small">上传图片</el-button>
                </el-upload>
              </el-form-item>
            </el-form>
            <span slot="footer">
                <el-button type="warning" icon="el-icon-error" round size="small" @click="editVisible = false">取消</el-button>
                <el-button type="primary" icon="el-icon-success" round size="small" @click="editSave">确定</el-button>
            </span>
        </el-dialog>

        <el-dialog title="删除歌手" :visible.sync="delVisible" width="300px" center>
            <div align="center">删除不可恢复，是否确定删除？</div>
            <span slot="footer">
                <el-button type="warning" icon="el-icon-error" round size="small" @click="delVisible = false">取消</el-button>
                <el-button type="primary" icon="el-icon-success" round size="small" @click="deleteRow">确定</el-button>
            </span>
        </el-dialog>
    </div>
</template>

<script>
  import {setSinger, getAllSingerPage, updateSinger, delSinger, allSinger,allType} from '../api/index';
  import VDistpicker from "v-distpicker";
  import URL_CONFIG from "../api"; //引入常量
  import COUNTRY from "../mixins";
  import {mixin} from "../mixins";
export default {
  mixins: [mixin],
    components: {
        "v-distpicker":VDistpicker
    },
    data(){
        return{
            centerDialogVisible: false, //添加弹窗是否显示
            editVisible: false,         //编辑弹窗是否显示
            delVisible: false,          //删除弹窗是否显示
            action: URL_CONFIG.UrlConfig.upload,
            registerForm:{      //添加框
                name: '',
                sex: '',
                // birth: '',
                location: '',
                introduction: '',
                singerType: '',
                singerphoto:''
            },
            form:{      //编辑框
                id: '',
                name: '',
                sex: '',
                // birth: '',
                location: '',
                introduction: '',
                type:'',
                Img:''
            },
            name:'', //歌手名
            singerImg:'', // 歌手图片
            tableData: [], //表格数据
            tempData: [], //表格中的临时数据，用于模糊搜索框
            select_word: '', //搜索框中输入的文字

            pageSize: 10,    //分页每页大小
            pageNum: 1,  //当前页
            total: 0, //查询总数
            idx: -1,          //当前选择项
            multipleSelection: [],   //哪些项已经打勾
            singer: {}, //歌手对象
            allTypeTable: [],   //所有类型
            country:COUNTRY.country,
          rules: {
            name: [
              {required: true,message: '请输入歌手名',trigger: 'blur'}
            ],
            sex: [
              {required: true,message: '请选择性别',trigger: 'blur'}
            ],
            location: [
              {required: true,message: '请选择国籍',trigger: 'blur'}
            ],
            introduction: [
              {required: true,message: '请输入简介',trigger: 'blur'},
            ],
            singerType: [
              {required: true,message: '请选择歌手类型',trigger: 'blur'},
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
                    if(item.singerName.includes(this.select_word)){
                        this.tableData.push(item);
                    }
                }
            }
        }
    },
    created(){
        this.getData();
        this.getAllType();
        this.singerImg = this.$route.query.singerPhoto;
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
      //查询所有类型
      getAllType() {
        this.allTypeTable = [];
        allType().then(res => {
          for(let i in res.data){
            this.allTypeTable.push(res.data[i]);
          }
        })
      },
        //查询所有歌手
        getData(){
            this.tempData = [];
            this.tableData = [];
            var params = {pageSize:this.pageSize, pageNum:this.pageNum, singerName:this.name}
            getAllSingerPage(params).then(res => {
                this.tempData = res.data.records;
                this.tableData = res.data.records;
                this.total = res.data.total
                // this.pageNum = 1;
            })
        },
        //添加歌手
        addSinger(){
            // let params = new URLSearchParams();
            // params.append('name',this.registerForm.name);
            // params.append('sex',this.registerForm.sex);
            // params.append('birth',datetime);
            // params.append('location',this.registerForm.location);
            // params.append('introduction',this.registerForm.introduction);
            this.singer.singerName = this.registerForm.name;
            this.singer.sex = this.registerForm.sex;
            // this.singer.birth = this.registerForm.birth;
            this.singer.location = this.registerForm.location;
            this.singer.singerDetails = this.registerForm.introduction;
            this.singer.singerPhoto = this.singerImg;
            this.singer.singerType = this.registerForm.singerType;
            var singer1 = this.singer
            setSinger(singer1)
            .then(res => {
                if(res.code != undefined && res.code == 1){
                    this.getData();
                    this.registerForm = {};//清空添加框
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
                id: row.singerId,
                name: row.singerName,
                sex: row.sex,
                // birth: row.birth,
                location: row.location,
                introduction: row.singerDetails,
                type:row.singerType,
                Img:row.singerPhoto
            }
        },
        //保存编辑页面修改的数据
        editSave(){
            // let d = new Date(this.form.birth);
            // let datetime = this.form.birth
            // let params = new URLSearchParams();
            // params.append('id',this.form.id);
            // params.append('name',this.form.name);
            // params.append('sex',this.form.sex);
            // params.append('birth',datetime);
            // params.append('location',this.form.location);
            // params.append('introduction',this.form.introduction);
            this.singer.singerId = this.form.id
            this.singer.singerName = this.form.name;
            this.singer.sex = this.form.sex;
            this.singer.location = this.form.location;
            this.singer.singerDetails = this.form.introduction;
            this.singer.singerType = this.form.type
            this.singer.singerPhoto = this.form.Img;
            // this.singer.birth = datetime;
            var singer1 = this.singer
            updateSinger(singer1)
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
            return `${this.$store.state.HOST}/singer/updateSingerPic?id=${id}`
        },
        uploadSuccess(res, file) {
          this.singerImg = res.data;
        },
      //批量删除已经选择的项
      delBatch(){
        for(let item of this.multipleSelection){
          this.handleDelete(item.singerId);
          this.deleteRow();
        }
        this.multipleSelection = [];
      },
        //删除一名歌手
        deleteRow(){
            delSinger(this.idx)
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
        //转向歌曲管理页面
        songEdit(id,name){
            this.$router.push({path:`/Song`,query:{id,name}});
        },
      // el-table样式
/*      headerCellStyle({ row, rowIndex }) {
        return 'background-color: rgb(27, 179, 168,0.2);text-align: center;'
      },*/
    }
}
</script>

<style lang="scss" scoped>
    .handle-box{
        margin-bottom: 20px;
    }
    .singer-img {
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
  .el-dialog{
    border-radius: 25px;
  }
</style>
