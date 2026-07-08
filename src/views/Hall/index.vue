<!-- 工作人员备用扫码打卡 -->
<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { Toast } from 'vant'
import { useRouter } from 'vue-router'


// 监测手机宽高比进行提醒
onMounted(() => {
  if (window.innerWidth > window.innerHeight) {
    Toast({
      message: "请在手机或者竖屏下使用",
      duration: 3000
    })
  }
});

// 用户信息
const user = ref({
  // 个人信息
  name: 'David Wang',
  gender: '男 / Male',
  company_name: '淡水河谷中国',
  department: '技术服务部',
  job_title: '高级工程师',
  email: 'david@example.com',
  // 行程信息-抵达
  arrival_date: '2026/05/13',
  arrival_transport: '航班/Flight',
  pickup_required: '是/Yes',
  transport_number: 'MU1234',
  arrival_hour: '12',
  arrival_min: '30',
  // 行程信息-返程
  departure_date: '2026/05/15',
  departure_transport: '大理站 / Dali Railway Station',
  dropoff_required: '是/Yes',
  departure_hour: '14',
  departure_min: '00',
  // 酒店信息
  checkin_date: '2026/05/13',
  checkout_date: '2026/05/15',
  // 活动行程安排
  attend_welcome_dinner: '是 / Yes',
  attend_gala_dinner: '否 / No',
  cloth_size: 'M(50-60kg)',
  remarks: 'xxx'
})


// 页面跳转
const router = useRouter();
// 返回主页
function backHome() {
  router.replace('/home')
  
  console.log('返回主页');
}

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
    <div class="annunciate-container">
      <div class="annunciate">
        <div class="annunciate-head">
          <div class="annunciate-title">进博会礼仪招募</div>
          <div class="annunciate-status">进行中</div>
        </div>
        <div class="annunciate-body">
          <div class="annunciate-content">
            急需10名礼仪小姐，要求身高165cm以上，不能太胖，有会展经验者优先.
            急需10名礼仪小姐，要求身高165cm以上，不能太胖，有会展经验者优先.
          </div>
          <div class="author-container">
            <div class="annunciate-author">
              <div class="avatar-area">
                <img src="https://www.1024.art/projects/static/swanshadow_h5/mock/avatar.png" alt="">
              </div>
              <div class="author-name">此无他</div>
              <div class="auth-tag">已认证</div>
            </div>
            <div class="uv-container">
              <div class="uv-icon"></div>
              <div class="uv-num">263</div>
            </div>
          </div>
          
        </div>
      </div>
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
    // height: 100vh;
    // overflow: hidden;
    // background-color: rgb(20, 240, 240);
    // 顶部区域
    .head-container {
      position: absolute;
      width: 100%;
      height: 1rem;
      background-color: pink;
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
      padding-top: .2rem;
      width: 100%;
      height: 90vh;
      background-color: rgb(240, 240, 240);
      display: flex;
      justify-content: center;
      .annunciate {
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