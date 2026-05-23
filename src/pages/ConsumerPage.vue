<template>
    <div class="table">
        <div class="container">
            <div class="handle-box">
                在当前页搜索：
                <el-input v-model="select_word" size="mini" placeholder="请输入用户名" class="handle-input"></el-input>
                <br>
                <br>
                搜&nbsp;&nbsp;索&nbsp;&nbsp;全&nbsp;&nbsp;部&nbsp;：
                <el-input v-model="username" size="mini" placeholder="请输入用户名" class="handle-input"></el-input>
                <el-button type="primary" circle icon="el-icon-search" @click="getData"></el-button>
                <el-button type="primary" size="small" icon="el-icon-delete" round
                    @click="delBatch">&nbsp;批量删除</el-button>
                <el-button type="primary" size="small" icon="el-icon-circle-plus" round
                    @click="centerDialogVisible = true">&nbsp;添加用户</el-button>
            </div>
        </div>
        <el-table size="mini" ref="multipleTable" border style="width:100%" height="680px" :data="tableData"
            @selection-change="handleSelectionChange">
            <el-table-column type="selection" width="40"></el-table-column>
            <el-table-column label="用户图片" width="110" align="center">
                <template slot-scope="scope">
                    <div class="consumer-img">
                        <img :src="scope.row.userPhoto" style="width:100%" />
                    </div>
                    <el-upload :action="uploadUrl(scope.row.userId)" :before-upload="beforeAvatarUpload"
                        :on-success="handleAvatarSuccess">
                        <el-button size="mini">更新图片</el-button>
                    </el-upload>
                </template>
            </el-table-column>
            <el-table-column prop="userName" label="用户名" sortable width="100" align="center"></el-table-column>
            <el-table-column prop="account" label="登录账号" sortable width="100" align="center"></el-table-column>
            <el-table-column label="性别" width="80" sortable align="center">
                <template slot-scope="scope">
                    {{ changeSex(scope.row.userGender) }}
                </template>
            </el-table-column>
            <el-table-column prop="userPhone" label="手机号" sortable width="120" align="center"></el-table-column>
            <el-table-column label="生日" width="120" sortable align="center">
                <template slot-scope="scope">
                    {{ attachBirth(scope.row.userBirth) }}
                </template>
            </el-table-column>
            <el-table-column prop="userDetails" label="签名" sortable align="center"></el-table-column>
            <el-table-column prop="userStyle" label="兴趣" sortable align="center" width="100"></el-table-column>
            <el-table-column prop="userArea" label="地区" sortable width="100" align="center"></el-table-column>
            <el-table-column label="操作" width="200" align="center">
                <template slot-scope="scope">
                    <el-button type="primary" size="small" icon="el-icon-edit"
                        @click="handleEdit(scope.row)">编辑</el-button>
                    <el-button type="danger" size="small" icon="el-icon-delete"
                        @click="handleDelete(scope.row.userId)">删除</el-button>
                </template>
            </el-table-column>
        </el-table>
        <div class="pagination">
            <el-pagination v-show="total > 0" background @size-change="handleSizeChange"
                @current-change="handleCurrentChange" :page.sync="pageNum" :page-sizes="[2, 10, 20, 50]"
                :limit.sync="pageSize" :total=this.total layout="total, sizes, prev, pager, next, jumper">
            </el-pagination>
        </div>

        <el-dialog title="添加新用户" :visible.sync="centerDialogVisible" width="500px" center>
            <el-form :model="registerForm" ref="registerForm" label-width="80px" :rules="rules">
                <el-form-item prop="username" label="用户名" size="mini">
                    <el-input v-model="registerForm.username" placeholder="请输入用户名"></el-input>
                </el-form-item>
                <el-form-item prop="account" label="账号" size="mini">
                    <el-input v-model="registerForm.account" placeholder="请输入账号"></el-input>
                </el-form-item>
                <el-form-item prop="password" label="密码" size="mini">
                    <el-input type="password" v-model="registerForm.password" placeholder="请输入密码"></el-input>
                </el-form-item>
                <el-form-item label="性别" size="mini">
                    <input type="radio" name="sex" :value=1 v-model="registerForm.sex">&nbsp;男&nbsp;&nbsp;
                    <input type="radio" name="sex" :value=0 v-model="registerForm.sex">&nbsp;女
                </el-form-item>
                <el-form-item prop="phoneNum" label="手机号" size="mini">
                    <el-input v-model="registerForm.phoneNum" placeholder="请输入手机号"></el-input>
                </el-form-item>
                <el-form-item prop="birth" label="生日" size="mini">
                    <!-- <el-date-picker type="date" placeholder="选择日期" v-model="registerForm.birth" style="width:100%"></el-date-picker> -->
                    <el-date-picker v-model="registerForm.birth" type="date" placeholder="选择日期"
                        format="yyyy 年 MM 月 dd 日" value-format="yyyy-MM-dd">
                    </el-date-picker>
                </el-form-item>
                <el-form-item prop="introduction" label="签名" size="mini">
                    <el-input v-model="registerForm.introduction" placeholder="请输入签名"></el-input>
                </el-form-item>
                <el-form-item prop="style" label="兴趣：" size="mini">
                    <el-checkbox-group v-model="checkedStyles" @change="handleCheckedCitiesChange1" :min="1" :max="3">
                        <el-checkbox v-for="item in allStyleTable" :label="item.styleName" :key="item.styleId">{{
                    item.styleName
                }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
                <el-form-item prop="location" label="地区" size="mini">
                    <!-- <el-input v-model="registerForm.location" placeholder="地区"></el-input> -->
                    <v-distpicker @selected="regionSelectOfInsert"></v-distpicker>
                </el-form-item>
                <el-form-item label="头像:">
                    <div class="image"><img :src="getUrl(userImg)"></div>
                    <el-upload class="upload-demo" :action="action" :on-success="uploadSuccess">
                        <el-button type="success" icon="el-icon-upload" round size="small">上传图片</el-button>
                    </el-upload>
                </el-form-item>
            </el-form>
            <span slot="footer">
                <el-button type="warning" icon="el-icon-error" round @click="centerDialogVisible = false">取消</el-button>
                <el-button type="primary" icon="el-icon-success" round @click="addUser">确定</el-button>
            </span>
        </el-dialog>

        <el-dialog title="修改用户" :visible.sync="editVisible" width="400px" center>
            <el-form :model="form" ref="form" label-width="80px" :rules="rules">
                <el-form-item prop="username" label="用户名" size="mini">
                    <el-input v-model="form.username" placeholder="用户名"></el-input>
                </el-form-item>
                <el-form-item prop="account" label="用户名" size="mini">
                    <el-input v-model="form.account" placeholder="用户名"></el-input>
                </el-form-item>
                <el-form-item prop="password" label="密码" size="mini">
                    <el-input type="password" v-model="form.password" placeholder="密码"></el-input>
                </el-form-item>
                <el-form-item label="性别" size="mini">
                    <input type="radio" name="sex" :value=0 v-model="form.sex">&nbsp;女&nbsp;&nbsp;
                    <input type="radio" name="sex" :value=1 v-model="form.sex">&nbsp;男
                </el-form-item>
                <el-form-item prop="phoneNum" label="手机号" size="mini">
                    <el-input v-model="form.phoneNum" placeholder="手机号"></el-input>
                </el-form-item>
                <el-form-item prop="birth" label="生日" size="mini">
                    <!-- <el-date-picker type="date" placeholder="选择日期" v-model="form.birth" style="width:100%"></el-date-picker> -->
                    <el-date-picker v-model="form.birth" type="date" placeholder="选择日期" format="yyyy 年 MM 月 dd 日"
                        value-format="yyyy-MM-dd">
                    </el-date-picker>
                </el-form-item>
                <el-form-item prop="introduction" label="签名" size="mini">
                    <el-input v-model="form.introduction" placeholder="签名"></el-input>
                </el-form-item>
                <el-form-item prop="style" label="兴趣：" size="mini">
                    <el-checkbox-group v-model="form.style" @change="handleCheckedCitiesChange1" :min="1" :max="3">
                        <el-checkbox v-for="item in allStyleTable" :label="item.styleName" :key="item.styleId">{{
                    item.styleName
                }}</el-checkbox>
                    </el-checkbox-group>
                </el-form-item>
                <el-form-item prop="location" label="地区" size="mini">
                    <!-- <el-input v-model="form.location" placeholder="地区"></el-input> -->
                    <v-distpicker @selected="regionSelectOfUpdate"></v-distpicker>
                </el-form-item>
            </el-form>
            <span slot="footer">
                <el-button type="warning" icon="el-icon-error" round @click="editVisible = false">取消</el-button>
                <el-button type="primary" icon="el-icon-success" round @click="editSave">确定</el-button>
            </span>
        </el-dialog>

        <el-dialog title="删除用户" :visible.sync="delVisible" width="300px" center>
            <div align="center">删除不可恢复，是否确定删除？</div>
            <span slot="footer">
                <el-button type="warning" icon="el-icon-error" round @click="delVisible = false">取消</el-button>
                <el-button type="primary" icon="el-icon-success" round @click="deleteRow">确定</el-button>
            </span>
        </el-dialog>
    </div>
</template>

<script>
import { getAllUser, setUser, updateUser, delUser, allStyle } from '../api/index';
import { mixin } from '../mixins/index';
import VDistpicker from "v-distpicker";
import URL_CONFIG from "../api";
export default {
    components: {
        "v-distpicker": VDistpicker
    },
    mixins: [mixin],
    data() {
        return {
            centerDialogVisible: false, //添加弹窗是否显示
            editVisible: false,         //编辑弹窗是否显示
            delVisible: false,          //删除弹窗是否显示
            action: URL_CONFIG.UrlConfig.upload,
            registerForm: {      //添加框
                username: '',
                account: '',
                password: '',
                sex: 1, //性别默认为男
                phoneNum: '',
                // email: '',
                birth: '',
                introduction: '',
                style: '',
                location: '',
                userPhoto: ''
            },
            form: {      //编辑框
                id: '',
                username: '',
                account: '',
                password: '',
                sex: '',
                phoneNum: '',
                // email: '',
                birth: '',
                introduction: '',
                style: '',
                location: '',
                userPhoto: ''
            },
            checkedStyles: [], //默认歌单风格
            allStyleTable: [],
            tableData: [],
            tempData: [],
            select_word: '',
            pageSize: 10,    //分页每页大小
            pageNum: 1,  //当前页
            idx: -1,          //当前选择项
            multipleSelection: [],   //哪些项已经打勾
            total: 0, //查询记录数
            user: {}, //用户对象
            userImg: '', // 用户图片
            username: '', //搜索框输入的用户名
            rules: {
                username: [
                    { required: true, message: '请输入用户名', trigger: 'blur' }
                ],
                account: [
                    { required: true, message: '请输入账号', trigger: 'blur' }
                ],
                password: [
                    { required: true, message: '请输入密码', trigger: 'blur' }
                ],
                phoneNum: [
                    { required: true, message: '请输入手机号', trigger: 'blur' },
                    {
                        validator: function (rule, value, callback) {
                            if (/^1[34578]\d{9}$/.test(value) == false) {
                                callback(new Error("手机号格式错误"));
                            } else {
                                callback();
                            }
                        },
                        trigger: "blur"
                    },
                ],
                birth: [
                    { required: true, message: '请输入生日', trigger: 'blur' }
                ],
                introduction: [
                    { required: true, message: '请输入签名', trigger: 'blur' }
                ],
                style: [
                    { required: true, message: '请选择兴趣', trigger: 'blur' }
                ],
                location: [
                    { required: true, message: '请输入地区', trigger: 'blur' }
                ]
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
            //设置忽略大小写
            // for(let i in tempData){
            //     tempData[i].username.toUpperCase().includes(_this.message.toUpperCase());
            // }
            if (this.select_word == '') {
                this.tableData = this.tempData;
            } else {
                this.tableData = [];
                for (let item of this.tempData) {
                    if (item.userName.includes(this.select_word)) {
                        this.tableData.push(item);
                    }
                }
            }
        }
    },
    created() {
        this.getData();
        this.getAllStyle();
        this.userImg = this.$route.query.userPhoto;
    },
    methods: {
        //地区选择方法
        regionSelectOfInsert(data) {
            const country = data.province.value;
            const city = data.city.value;
            const area = data.area.value;
            this.registerForm.location = country + city + area
        },
        regionSelectOfUpdate(data) {
            const country = data.province.value;
            const city = data.city.value;
            const area = data.area.value;
            this.form.location = country + city + area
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
        //查询所有用户
        getData() {
            this.tempData = [];
            this.tableData = [];
            var params = { pageSize: this.pageSize, pageNum: this.pageNum, username: this.username }
            getAllUser(params).then(res => {
                this.tempData = res.data.records;
                this.tableData = res.data.records;
                this.total = res.data.total
            })
        },
        //添加用户
        addUser() {
            this.$refs['registerForm'].validate(valid => {
                if (valid) {
                    this.user.userName = this.registerForm.username;
                    this.user.account = this.registerForm.account;
                    this.user.password = this.registerForm.password;
                    this.user.userGender = this.registerForm.sex;
                    this.user.userPhone = this.registerForm.phoneNum;
                    // this.user.email = this.registerForm.email;
                    this.user.userBirth = this.registerForm.birth;
                    this.user.userDetails = this.registerForm.introduction;
                    this.user.userStyle = this.registerForm.style.join(",");
                    this.user.userArea = this.registerForm.location;
                    this.user.userPhoto = this.userImg;
                    var user1 = this.user;
                    setUser(user1)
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
                }
            })

        },
        //弹出编辑页面
        handleEdit(row) {
            this.editVisible = true;
            this.form = {
                id: row.userId,
                username: row.userName,
                account: row.account,
                password: row.password,
                sex: row.userGender,
                phoneNum: row.userPhone,
                // email: row.email,
                birth: row.userBirth,
                introduction: row.userDetails,
                style: (row.userStyle || '流行').split(','),
                location: row.userArea,
                userPhoto: row.userPhoto
            }
        },
        //保存编辑页面修改的数据
        editSave() {
            this.$refs['form'].validate(valid => {
                if (valid) {
                    this.user.userId = this.form.id;
                    this.user.userName = this.form.username;
                    this.user.account = this.form.account;
                    this.user.password = this.form.password;
                    this.user.userGender = this.form.sex;
                    this.user.userPhone = this.form.phoneNum;
                    // this.user.email = this.form.email;
                    this.user.userBirth = this.form.birth;
                    this.user.userDetails = this.form.introduction;
                    this.user.userStyle = this.form.style.join(",");
                    this.user.userArea = this.form.location;
                    this.user.userPhoto = this.form.userPhoto;
                    const user1 = this.user;
                    updateUser(user1)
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
                }
            })
        },
        //更新图片
        uploadUrl(id) {
            return `${this.$store.state.HOST}/user/updateUserAvatar?id=${id}`
        },
        uploadSuccess(res, file) {
            this.userImg = res.data;
            console.log("res" + res.data);
            console.log("file" + file);
        },
    },
    //批量删除已经选择的项
    delBatch() {
        // this.delVisible = true;
        for (let item of this.multipleSelection) {
            // this.idx=item.userId;
            this.handleDelete(item.userId);
            this.deleteRow();
        }
        this.multipleSelection = [];
    },
    //删除一名用户
    deleteRow() {
        delUser(this.idx)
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
    handleCheckedCitiesChange1(value) {
        this.registerForm.style = value
    },
}

</script>

<style lang="scss" scoped>
.handle-box {
    margin-bottom: 20px;
}

.consumer-img {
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
