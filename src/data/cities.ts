export interface City {
  id: string
  label: string
  latitude: number
  longitude: number
  timezone: string
}

// Mainland presets use official Beijing time, including the Urumqi preset.
export const CITY_GROUPS: { label: string; cities: City[] }[] = [
  {
    label: '中国省会及直辖市',
    cities: [
      { id: 'beijing', label: '北京·北京', latitude: 39.9042, longitude: 116.4074, timezone: 'Asia/Shanghai' },
      { id: 'tianjin', label: '天津·天津', latitude: 39.3434, longitude: 117.3616, timezone: 'Asia/Shanghai' },
      { id: 'hebei-shijiazhuang', label: '河北·石家庄', latitude: 38.0428, longitude: 114.5149, timezone: 'Asia/Shanghai' },
      { id: 'shanxi-taiyuan', label: '山西·太原', latitude: 37.8706, longitude: 112.5489, timezone: 'Asia/Shanghai' },
      { id: 'inner-mongolia-hohhot', label: '内蒙古·呼和浩特', latitude: 40.8426, longitude: 111.7492, timezone: 'Asia/Shanghai' },
      { id: 'liaoning-shenyang', label: '辽宁·沈阳', latitude: 41.8057, longitude: 123.4315, timezone: 'Asia/Shanghai' },
      { id: 'jilin-changchun', label: '吉林·长春', latitude: 43.8171, longitude: 125.3235, timezone: 'Asia/Shanghai' },
      { id: 'heilongjiang-harbin', label: '黑龙江·哈尔滨', latitude: 45.8038, longitude: 126.5349, timezone: 'Asia/Shanghai' },
      { id: 'shanghai', label: '上海·上海', latitude: 31.2304, longitude: 121.4737, timezone: 'Asia/Shanghai' },
      { id: 'jiangsu-nanjing', label: '江苏·南京', latitude: 32.0603, longitude: 118.7969, timezone: 'Asia/Shanghai' },
      { id: 'zhejiang-hangzhou', label: '浙江·杭州', latitude: 30.2741, longitude: 120.1551, timezone: 'Asia/Shanghai' },
      { id: 'anhui-hefei', label: '安徽·合肥', latitude: 31.8206, longitude: 117.2272, timezone: 'Asia/Shanghai' },
      { id: 'fujian-fuzhou', label: '福建·福州', latitude: 26.0745, longitude: 119.2965, timezone: 'Asia/Shanghai' },
      { id: 'jiangxi-nanchang', label: '江西·南昌', latitude: 28.6820, longitude: 115.8579, timezone: 'Asia/Shanghai' },
      { id: 'shandong-jinan', label: '山东·济南', latitude: 36.6512, longitude: 117.1201, timezone: 'Asia/Shanghai' },
      { id: 'henan-zhengzhou', label: '河南·郑州', latitude: 34.7466, longitude: 113.6254, timezone: 'Asia/Shanghai' },
      { id: 'hubei-wuhan', label: '湖北·武汉', latitude: 30.5928, longitude: 114.3055, timezone: 'Asia/Shanghai' },
      { id: 'hunan-changsha', label: '湖南·长沙', latitude: 28.2282, longitude: 112.9388, timezone: 'Asia/Shanghai' },
      { id: 'guangdong-guangzhou', label: '广东·广州', latitude: 23.1291, longitude: 113.2644, timezone: 'Asia/Shanghai' },
      { id: 'guangxi-nanning', label: '广西·南宁', latitude: 22.8170, longitude: 108.3669, timezone: 'Asia/Shanghai' },
      { id: 'hainan-haikou', label: '海南·海口', latitude: 20.0440, longitude: 110.1983, timezone: 'Asia/Shanghai' },
      { id: 'chongqing', label: '重庆·重庆', latitude: 29.5630, longitude: 106.5516, timezone: 'Asia/Shanghai' },
      { id: 'sichuan-chengdu', label: '四川·成都', latitude: 30.5728, longitude: 104.0668, timezone: 'Asia/Shanghai' },
      { id: 'guizhou-guiyang', label: '贵州·贵阳', latitude: 26.6470, longitude: 106.6302, timezone: 'Asia/Shanghai' },
      { id: 'yunnan-kunming', label: '云南·昆明', latitude: 25.0389, longitude: 102.7183, timezone: 'Asia/Shanghai' },
      { id: 'tibet-lhasa', label: '西藏·拉萨', latitude: 29.6500, longitude: 91.1000, timezone: 'Asia/Shanghai' },
      { id: 'shaanxi-xian', label: '陕西·西安', latitude: 34.3416, longitude: 108.9398, timezone: 'Asia/Shanghai' },
      { id: 'gansu-lanzhou', label: '甘肃·兰州', latitude: 36.0611, longitude: 103.8343, timezone: 'Asia/Shanghai' },
      { id: 'qinghai-xining', label: '青海·西宁', latitude: 36.6171, longitude: 101.7782, timezone: 'Asia/Shanghai' },
      { id: 'ningxia-yinchuan', label: '宁夏·银川', latitude: 38.4872, longitude: 106.2309, timezone: 'Asia/Shanghai' },
      { id: 'xinjiang-urumqi', label: '新疆·乌鲁木齐', latitude: 43.8256, longitude: 87.6168, timezone: 'Asia/Shanghai' },
    ]
  },
  {
    label: '中国其他常用城市',
    cities: [
      { id: 'guangdong-shenzhen', label: '广东·深圳', latitude: 22.5431, longitude: 114.0579, timezone: 'Asia/Shanghai' },
      { id: 'jiangsu-suzhou', label: '江苏·苏州', latitude: 31.2990, longitude: 120.5853, timezone: 'Asia/Shanghai' },
      { id: 'shandong-qingdao', label: '山东·青岛', latitude: 36.0671, longitude: 120.3826, timezone: 'Asia/Shanghai' },
      { id: 'zhejiang-ningbo', label: '浙江·宁波', latitude: 29.8683, longitude: 121.5440, timezone: 'Asia/Shanghai' },
      { id: 'liaoning-dalian', label: '辽宁·大连', latitude: 38.9140, longitude: 121.6147, timezone: 'Asia/Shanghai' },
      { id: 'fujian-xiamen', label: '福建·厦门', latitude: 24.4798, longitude: 118.0894, timezone: 'Asia/Shanghai' },
      { id: 'guangdong-dongguan', label: '广东·东莞', latitude: 23.0207, longitude: 113.7518, timezone: 'Asia/Shanghai' },
      { id: 'hainan-sanya', label: '海南·三亚', latitude: 18.2528, longitude: 109.5119, timezone: 'Asia/Shanghai' },
    ]
  },
  {
    label: '港澳台城市',
    cities: [
      { id: 'taiwan-taipei', label: '台湾·台北', latitude: 25.0330, longitude: 121.5654, timezone: 'Asia/Taipei' },
      { id: 'hong-kong', label: '香港·香港', latitude: 22.3193, longitude: 114.1694, timezone: 'Asia/Hong_Kong' },
      { id: 'macao', label: '澳门·澳门', latitude: 22.1987, longitude: 113.5439, timezone: 'Asia/Macau' },
    ]
  },
  {
    label: '境外城市',
    cities: [
      { id: 'tokyo', label: '日本·东京', latitude: 35.68, longitude: 139.69, timezone: 'Asia/Tokyo' },
      { id: 'new-york', label: '美国·纽约', latitude: 40.71, longitude: -74.01, timezone: 'America/New_York' },
    ]
  },
]

export const CITIES = CITY_GROUPS.flatMap(group => group.cities)
const quickCityIds = ['beijing', 'shanghai', 'guangdong-guangzhou', 'guangdong-shenzhen', 'sichuan-chengdu', 'zhejiang-hangzhou', 'shandong-qingdao', 'hubei-wuhan', 'shaanxi-xian', 'chongqing']
export const QUICK_CITIES = quickCityIds.map(id => CITIES.find(city => city.id === id)!)
