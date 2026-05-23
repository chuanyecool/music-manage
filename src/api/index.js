import {get,post} from "./http";

var BASE_URL = 'http://www.chuanye.love:7240';

const UrlConfig = {

  upload: BASE_URL + '/file/upload',
  uploadMusic:BASE_URL + '/file/upload',
}
export default {
  UrlConfig
};
// 判断管理员是否登录成功
export const getLoginStatus = (params) => post(`admin/login`,params);


//============歌手相关================
//分页，模糊查询歌手
export const getAllSingerPage =(params) => get(`singer/allSingerPage`, params);
//不分页查询所有歌手
export const allSinger =() => get(`singer/allSingers`);
//添加歌手
export const setSinger = (singer) => post(`singer/add`,singer);
//编辑歌手
export const updateSinger = (singer) => post(`singer/updateSingerInfo`,singer);
//删除歌手
export const delSinger = (id) => get(`singer/deleteASinger?id=${id}`);

//============类型相关================
//分页，模糊查询类型
 export const getAllTypePage =(params) => get(`type/allTypePage`, params);
//不分页查询所有类型
 export const allType =() => get(`type/allType`);
//添加专辑
export const setType = (type) => post(`type/addType`,type);
//编辑专辑
export const updateType = (params) => post(`type/updateType`,params);
//删除专辑
export const delType = (id) => get(`type/deleteAType?id=${id}`);

//============风格相关================
//分页，模糊查询风格
export const getAllStylePage =(params) => get(`style/allStylePage`, params);
//不分页查询所有风格
export const allStyle =() => get(`style/allStyle`);
//添加专辑
export const setStyle = (style) => post(`style/addStyle`,style);
//编辑专辑
export const updateStyle = (params) => post(`style/updateStyle`,params);
//删除专辑
export const delStyle = (id) => get(`style/deleteAStyle?id=${id}`);

//============歌手专辑相关================
//不分页根据歌手id查询专辑
export const AlbumBySinger =(singerId) => get(`album/AlbumBySinger?albumSinger=${singerId}`);
//分页，模糊查询专辑
export const getAllAlbumPage =(params) => get(`album/getAllAlbumsPage`,params);
//添加专辑
export const setAlbum = (album) => post(`album/addAlbums`,album);
//编辑专辑
export const updateAlbum = (params) => post(`album/updateAlbum`,params);
//删除专辑
export const delAlbum = (id) => get(`album/deleteAlbum?id=${id}`);
//查询专辑
export const getAllAlbum =() => get(`album/getAllAlbum`);

//============轮播图相关================
//分页，模糊查询轮播图
export const getAllSlidePage =(params) => get(`slide/getAllSlidePage`,params);
//添加专辑
export const setSlide = (slide) => post(`slide/addSlides`,slide);
//编辑专辑
export const updateSlide = (params) => post(`slide/updateSlide`,params);
//删除专辑
export const delSlide = (id) => get(`slide/deleteASlide?id=${id}`);

//============歌曲相关================
//根据歌手id查询歌曲
export const songOfSingerId =(params) => get(`song/singerSongPage`, params);
// //根据歌手id查询该歌手的全部歌曲
// export const songOfSingerId =(params) => get(`song/singerSongPage`, params);
//添加歌曲
export const addSong = (song) => post(`song/add`,song);
//编辑歌曲
export const updateSong = (song) => post(`song/updateSongInfo`,song);
//删除歌曲
export const delSong = (id) => get(`song/deleteASong?id=${id}`);
//根据歌曲id查询歌曲对象
export const songOfSongId =(id) => get(`song/getASongBySongId?songId=${id}`);
//根据歌曲id查询歌曲、歌手信息，带别名
export const songOfSongIdAlias =(songId) => get(`song/getASongBySongIdAlias?songId=${songId}`);
//根据歌曲名获取歌曲对象
export const songOfSongName =(songName) => get(`song/songOfSongName?songName=${songName}`);
//根据歌手id查询该歌手的所有歌曲
export const allSong =(singerId) => get(`song/allSong?singerId=${singerId}`);
//不带参数查询所有歌曲
export const alltAllSongNoParams =() => get(`song/getAllSong`);

//============歌单相关================
//查询歌单
export const getAllSongListPage =(params) => get(`lists/getAllSongListPage`,params);
//查询排行榜
export const getAllRankListPage =(params) => get(`lists/getAllRankListPage`,params);
//添加歌单
export const setSongList = (songList) => post(`lists/addSongList`,songList);
//编辑歌单
export const updateSongList = (params) => post(`lists/updateSongList`,params);
//删除歌单
export const delSongList = (id) => get(`lists/deleteASongList?id=${id}`);
//查询歌单
export const getAllSongList =() => get(`lists/getAllSongList`);

//============歌单的歌曲相关============
//根据歌单id查询歌曲列表
export const listSongDetail = (songListId) => get(`listSong/getListSong?songListId=${songListId}`);
//给歌单增加歌曲
export const listSongAdd = (listSong) => post(`listSong/addSongToSongList`,listSong);
//删除歌单的歌曲
export const delListSong = (songListId,songId) => get(`listSong/deleteASongFromSongList?songListId=${songListId}&songId=${songId}`);

//============用户相关================
//查询用户
export const getAllUser =(params) => get(`user/allUserPage`, params);
//不带参数查询所有用户
export const getAllUserNoParams =() => get(`user/getAllUser`);
//添加用户
export const setUser = (user) => post(`user/addUser`,user);
//编辑用户
export const updateUser = (user) => post(`user/updateUserInfo`,user);
//删除用户
export const delUser = (id) => get(`user/deleteAUser?id=${id}`);
//根据用户id查询该用户的详细信息
export const getUserOfId =(id) => get(`/user/selectInfoById?id=${id}`);

//===============收藏===================
//指定用户的收藏歌单
export const colListByUserId = (userId) => get(`lists/colListByUserId?userId=${userId}`);

//===============评论===================
//指定歌单的评论列表
export const getCommentOfSongListId = (songListId) => get(`/comment/getCommentBySongListId?songListId=${songListId}`);

//分页，模糊查询评论
export const getAllCommPage =(params) => get(`comments/allCommPage`, params);

//编辑评论
export const updateComm = (params) => post(`comments/updateComm`,params);

//删除评论
export const delComm = (id) => get(`comments/deleteAComm?id=${id}`);
