<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Toast, PullRefresh, List } from 'vant'
import { useRouter } from 'vue-router'
import { getAnnunciateListAPI } from '@/apis/user';
import { AnnunciateType } from '@/types/user';

// 监测手机宽高比进行提醒
onMounted(() => {
  if (window.innerWidth > window.innerHeight) {
    Toast({
      message: "请在手机或者竖屏下使用",
      duration: 3000
    })
  }
});

// 页面跳转
const router = useRouter();
// 返回主页
function backHome() {
  router.replace('/home')
  console.log('返回主页');
}

// 列表滚动
const listRef = ref();

function clickAnnunciate(annunciate_id: number) {
  console.log("当前的annunciate_id为:", annunciate_id);
}


// 请求的通告列表
const annunciateList = ref<any[]>([]);
// 分页参数
const page = ref(1);  // 当前请求的列表的页面
const pageSize = 6;  // 每次请求页面中，通告的数量
const loading = ref(false); // 是否正在请求
const finished = ref(false);  // 数据是否请求完
const refreshing = ref(false);
// 请求通告列表函数
async function getAnnunciateList(refresh=false) {
  if (loading.value) return;  // 防止多次请求
  loading.value = true;
  try {
    const res = await getAnnunciateListAPI({page: page.value, pageSize});
    console.log("拉取通告列表的结果：", res);
    if (res.data.errcode == 0) {
      const list = res.data.data?.annunciate_list ?? [];
      console.log(list);
      if (refresh) {  // 下拉刷新，覆盖列表
        annunciateList.value = list;
      } else {  // 上滑加载，拼接列表
        // 简单合并
        // annunciateList.value.push(...list);  
        // 去重合并
        const idSet = new Set(annunciateList.value.map(item=>item.id));
        const newList = list.filter(item => !idSet.has(item.id));
        if (newList.length > 0) {
          annunciateList.value.push(...newList);
        }
        console.log("合并后的列表为：", annunciateList.value);
      }
      // 判断是否还有下一页
      finished.value = list.length < pageSize;
      
    } else {
      console.log("请求失败");
      loading.value = false;
    } 
  } finally {
    loading.value = false;
  }
  
}
// 下拉刷新
async function onRefresh() {
  Toast("下拉刷新");
  page.value = 1;
  finished.value = false;
  console.log("下拉刷新");
  await getAnnunciateList(true);
  refreshing.value = false;
}
// 上滑加载更多
async function loadMore() {
  console.log("上滑加载更多");
  Toast("上滑加载更多");
  console.log(loading.value);
  console.log(finished.value);
  // loading.value = false;
  if(loading.value || finished.value) {
    return;
  }
  page.value++;
  try {
    await getAnnunciateList(false);
  } catch {
    page.value--;
  }
  
}
// 首次进入页面，需要加载第一页
onMounted(async () => {
  page.value = 1;
  console.log("刚进入页面，加载第1页通告列表");
  await getAnnunciateList(true);
})

</script>

<template>
  <div class="page-body">
    <!-- 头部区域 -->
    <div class="head-container">
      <div class="search-container">
        <input type="text" maxlength="20" />
        <div class="search-btn"></div>
      </div>
    </div>

    <!-- 通告列表区域 -->
    <div class="annunciate-container" ref="listRef">

      <PullRefresh v-model="refreshing" @refresh="onRefresh">
        <List
          :finished="finished"
          :immediate-check="false" 
          finished-text="- 我是有底线的 -"
          @load="loadMore"
        >
          <div class="annunciate-item" v-for="annunciate in annunciateList" :key="annunciate.id" @click="clickAnnunciate(annunciate.id)">
            <div class="annunciate-head">
              <div class="annunciate-title">{{ annunciate.annunciate_title }}</div>
              <div class="annunciate-status">{{ annunciate.annunciate_status }}</div>
            </div>
            <div class="annunciate-body">
              <div class="annunciate-content">
                {{ annunciate.annunciate_content }}
              </div>
              <div class="author-container">
                <div class="annunciate-author">
                  <div class="avatar-area">
                    <img :src="annunciate.avatar" alt="">
                  </div>
                  <div class="author-name">{{ annunciate.nick_name }}</div>
                  <div class="auth-tag">{{ annunciate.author_status }}</div>
                </div>
                <div class="uv-container">
                  <div class="uv-icon"></div>
                  <div class="uv-num">{{ annunciate.uv }}</div>
                </div>
              </div>
            </div>
          </div>
        </List>
      </PullRefresh>

    </div> 

  </div>
</template>


<style lang="scss" scoped>
.body {
  background-color: skyblue;
}
.page-body {
    // 通用页面
    position: absolute;
    width: 100vw;
    // height: 100vh;
    max-width: 1280px;
    height: 100vh;
    // overflow: hidden;
    background-color: rgb(240, 240, 240);
    // 顶部区域
    .head-container {
      position: absolute;
      width: 100%;
      height: 1rem;
      background-color: white;
      display: flex;
      justify-content: center;
      align-items: center;

      .search-container {
        width: 90%;
        height: .6rem;
        border: solid .02rem rgb(236, 236, 236);
        border-radius: .3rem;
        padding: 0 .1rem;
        background-color: rgb(255, 255, 255);
        display: flex;
        justify-content: space-around;
        align-items: center;
        input {
          // background-color: skyblue;
          width: 84%;
          height: 100%;
          border: 0;
          color: #1A1A1A80;
        }
        .search-btn {
          width: .4rem;
          height: .4rem;
          background: url("https://www.1024.art/projects/static/swanshadow_h5/images/hall/search.png") top center no-repeat;
          background-size: 100% 100%;
        }
        
      }
    }

    // 通告列表区域
    .annunciate-container {
      position: absolute;
      left: 0;
      top: 1rem;
      bottom: 0;
      padding-top: .2rem;
      width: 100%;
      // height: 90vh;

      overflow-y: auto;
      -webkit-overflow-scrolling: touch;

      background-color: rgb(240, 240, 240);
      // display: flex;
      // flex-direction: column;
      // justify-content: center;
      // align-items: center;
      .annunciate-item {
        margin: 0 auto;
        margin-bottom: .2rem;
        width: 96%;
        height: 2.2rem;
        border-radius: .2rem;
        padding: .1rem;
        background-color: white;
        display: flex;
        flex-direction: column;
        .annunciate-head {
          width: 100%;
          height: 26%;
          // background-color: pink;
          padding: 0 .2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          .annunciate-title {
            font-size: .3rem;
            font-weight: 600;
          }
          .annunciate-status {
            width: 1.5rem;
            height: .4rem;
            border-radius: .1rem;
            background-color: skyblue;
            font-size: .26rem;
            display: flex;
            justify-content: center;
            align-items: center;
            color: rgba(255, 255, 255);
            font-weight: 500;
          }
        }
        .annunciate-body {
          width: 100%;
          height: 80%;
          // background-color: blue;
          .annunciate-content {
            width: 90%;
            min-width: 0;
            // height: 60%;
            // background-color: skyblue;
            padding: .1rem .2rem;
            font-size: .2rem;
            font-weight: 500;
            line-height: .37rem;
            overflow: hidden;
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
          }
        }
        .author-container {
          display: flex;
          justify-content: space-between;
          align-items: center;
          .annunciate-author {
            display: flex;
            align-items: center;
            .avatar-area {
              width: .6rem;
              height: .6rem;
              border-radius: 50%;
              overflow: hidden;
              img {
                width: 100%;
                height: 100%;
              };
            }
            .author-name {
              margin-left: .2rem;
              color: black;
              font-size: .25rem;
              font-weight: 500;
            }
            .auth-tag {
              margin-left: .2rem;
              width: 1rem;
              height: .3rem;
              background: linear-gradient(to bottom, #4facfe, #00f2fe);
              display: flex;
              justify-content: center;
              align-items: center;
            }
          }
          .uv-container {
            float: right;
            width: 1rem;
            height: .5rem;
            // background-color: pink;
            display: flex;
            align-items: center;
            .uv-icon {
              width: .4rem;
              height: .4rem;
              background: url("https://www.1024.art/projects/static/swanshadow_h5/images/hall/icon-uv.png") top center no-repeat;
              background-size: 100% 100%;
            }
            .uv-num {
              margin-left: .06rem;
              color: black;
            }
          }
        }
      }
    }

}
</style>