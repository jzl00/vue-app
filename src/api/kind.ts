import ajax from "@/utils/request";

// 获取分类列表
export function getCategoryList(){
  return ajax({
    url: '/pro/categorylist'
  })
}


// 获取某分类 下的品牌
export function getCategoryBrandList(data: {category: string}){
  return ajax({
    url: '/pro/categorybrandlist',
    data
  })
}


// 获取某分类 下 某品牌 的所有产品
export function getCategoryBrandProList(data: {category: string,brand: string}){
  return ajax({
    url: '/pro/categorybrandprolist',
    data
  })
}
