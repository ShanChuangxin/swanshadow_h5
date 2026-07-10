




// 注册结果
export type RegisterResult = {
    new_user?: Boolean;
    user_info?: UserInfo;

}

// 打卡状态
export type StampStatus = {
    position_time_1?: boolean | string;
    position_time_2?: boolean | string;
    position_time_3?: boolean | string;
    position_time_4?: boolean | string;
}

// 请求抽奖
export type RequestDraw = {
    user_id: string;
    // withdraw_type?: '1' | '2';
}

// 抽奖结果
export type ResposeDraw = {
    prize_code?: number;
}

// 备用方案扫码打卡
export type ScanCheck = {
    city?: string;
    qr_code?: string;    // 客人H5隐藏按钮的信息，格式为：用户id_打卡点编号
}

// 今日礼品发放数量
type PrizeKey = 'prize_1' | 'prize_2' | 'prize_3' | 'prize_4' | 'prize_5';
type PrizeItem = {
    check_count: number;
    issued_count: number;
}
export type TodayPrizeInfo = {
    city?: string;
    today_info: Partial<Record<PrizeKey, PrizeItem>>;   // 允许prize缺失，但类型受控
}

// 核销结果
export type CheckResult = {
    check_status?: boolean;
    check_status_msg?: string;
    check_num?: number;
}

// 鹅影数据类型
// 用户信息
export type UserInfo = {
    user_id?: string;
    timestamp?: number;
    update_time?: number;

    // 需要后台显示处理的数据
    guest_type?: string;
    table_num?: number;
    invite_company?: string;
    room_type?: string;
    // 注册页面填写的信息
    invitation_code?: string;
    area_code?: string;
    mobile_number?: string;
    verify_code?: string;
    // 完善个人信息
    name?: string;
    gender?: string;
    company_name?: string;
    department?: string;
    job_title?: string;
    email?: string;
}
// 通告类型
export type AnnunciateType = {
    id?: number;    // 顺序编号
    annunciate_id: string;// 通告id
    annunciate_title?: string;  // 通告标题
    annunciate_status?: "进行中" | "已结束";    // 通告状态
    annunciate_content?: string;    // 通告内容
    avatar?: string;    // 头像地址
    nick_name?: string; // 昵称
    author_status?: "已认证" | "未认证"; // 作者的身份认证
    uv?: number;    // 阅读数量
}