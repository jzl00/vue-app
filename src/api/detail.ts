import ajax from "@/utils/request";

// 获取详情页面数据
export function getDetailData(data: {proid: string}){
  return ajax({
    url: '/pro/detail/' + data.proid
  })
}
