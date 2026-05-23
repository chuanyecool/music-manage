<template>
  <div class="table">
    <div class="container">
      <div class="handle-box">
        在当前页搜索：
        <el-input v-model="select_word" size="small" placeholder="筛选关键字" class="handle-input"></el-input>
        <br>
        搜&nbsp;&nbsp;索&nbsp;&nbsp;全&nbsp;&nbsp;部&nbsp;：
        <el-input v-model="commDetails" size="small" placeholder="请输入评论内容" class="handle-input"></el-input>
        <el-button type="primary" circle icon="el-icon-search" @click="getData"></el-button>
        <el-button type="primary" size="small" icon="el-icon-delete" round @click="delBatch">&nbsp;批量删除</el-button>
      </div>
    </div>
    <el-table size="mini" ref="multipleTable" border style="width:100%" height="680px"
              :data="tableData" highlight-current-row
              :default-sort = "{prop: 'commTime', order: 'descending'}"
              @selection-change="handleSelectionChange">
      <el-table-column type="selection" width="40"></el-table-column>
      <el-table-column prop="commId" sortable label="序号" align="center"></el-table-column>
      <el-table-column prop="commDetails" sortable label="评论内容"  align="center">
        <template slot-scope="scope">
          <el-tag type="success" disable-transitions>{{scope.row.commDetails}}</el-tag>
        </template>
      </el-table-column>


      <el-table-column prop="isShow"  label="审核" align="center">
        <template slot-scope="scope">
          <el-switch
            v-model="scope.row.isShow"
            :active-value="1"
            :inactive-value="0"
            active-color="#1BB3A8"
            inactive-color="#B9B9B9"
            @change="changeSwitch(scope.row)"/>
        </template>
      </el-table-column>
      <el-table-column prop="commTime" sortable label="评论时间" align="center"></el-table-column>
      <el-table-column prop="commUserId" sortable label="评论人ID" align="center"></el-table-column>
      <el-table-column label="操作" width="200" align="center">
        <template slot-scope="scope">
          <el-button size="mini" type="danger"  icon="el-icon-delete"  @click="handleDelete(scope.row.commId)">删除</el-button>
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

    <el-dialog title="删除评论" :visible.sync="delVisible" width="300px" center>
      <div align="center">删除不可恢复，是否确定删除？</div>
      <span slot="footer">
                <el-button type="warning" icon="el-icon-error" round size="small" @click="delVisible = false">取消</el-button>
                <el-button type="primary" icon="el-icon-success" round size="small" @click="deleteRow">确定</el-button>
            </span>
    </el-dialog>
  </div>
</template>

<script>
  import {getAllCommPage,updateComm, delComm} from '../api/index';
  import { mixin } from '../mixins/index';
  export default {
    mixins: [mixin],
    data(){
      return{
        centerDialogVisible: false, //添加弹窗是否显示
        editVisible: false,         //编辑弹窗是否显示
        delVisible: false,          //删除弹窗是否显示
        tableData: [],
        tempData: [],
        select_word: '',
        pageSize: 10,    //分页每页大小
        pageNum: 1,  //当前页
        total: 0, //查询总数
        idx: -1,          //当前选择项
        multipleSelection: [],   //哪些项已经打勾
        comments: {},     //评论对象
        commDetails: '',   //评论内容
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
        if(this.select_word === ''){
          this.tableData = this.tempData;
        }else{
          this.tableData = [];
          for(let item of this.tempData){
            if(item.commDetails.includes(this.select_word)){
              this.tableData.push(item);
            }
          }
        }
      }
    },
    created(){
      this.getData();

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
      //查询所有评论
      getData(){
        this.tempData = [];
        this.tableData = [];
        // console.log(this.commDetails);
        var params = {pageSize:this.pageSize, pageNum:this.pageNum, commDetails:this.commDetails}
        getAllCommPage(params).then(res => {
          this.tempData = res.data.records;
          this.tableData = res.data.records;
          this.total = res.data.total
        })
      },
      //siwtch开关状态改变
      changeSwitch(row){
        // console.log(row)
        // console.log(row.isShow)
        this.comments.commId = row.commId;
        this.comments.isShow = row.isShow;
        const comm1 =this.comments;
        updateComm(comm1).then(res=>{
          this.getData();
          // console.log(res)
          if(row.isShow==1){
            this.$message({
              message: '启用成功！',
              type: 'success'
            });
          }else{
            this.$message.error('已禁用！');
          }
        }).catch(err=>{
          this.$message.error('启用失败！');
        })
      },
      //批量删除已经选择的项
      delBatch(){
        for(let item of this.multipleSelection){
          this.handleDelete(item.commId);
          this.deleteRow();
        }
        this.multipleSelection = [];
      },
      //删除一个评论
      deleteRow(){
        delComm(this.idx)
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
