// 城市搜索 · 60 项滚动列表
import { useState } from 'react';
import { Select } from '@chrislincp/air-ui';
const CITY_OPTIONS = Object.entries({
  浙江: ['杭州', '宁波', '温州', '嘉兴', '湖州', '绍兴', '金华', '衢州', '舟山', '台州'],
  江苏: ['南京', '无锡', '徐州', '常州', '苏州', '南通', '连云港', '淮安', '盐城', '扬州'],
  安徽: ['合肥', '芜湖', '蚌埠', '淮南', '马鞍山', '淮北', '铜陵', '安庆', '黄山', '滁州'],
  山东: ['济南', '青岛', '淄博', '枣庄', '东营', '烟台', '潍坊', '济宁', '泰安', '威海'],
  广东: ['广州', '深圳', '珠海', '汕头', '佛山', '韶关', '湛江', '肇庆', '江门', '东莞'],
  四川: ['成都', '自贡', '攀枝花', '泸州', '德阳', '绵阳', '广元', '遂宁', '乐山', '宜宾'],
}).flatMap(([province, cities]) =>
  cities.map((city) => ({ value: city, label: city, hint: province })),
);

export default function Example() {
  const [value, setValue] = useState('杭州');
  return (
    <Select
      label="城市"
      searchable
      searchPlaceholder="搜索城市或省份，如四川、宜宾"
      value={value}
      onChange={setValue}
      options={CITY_OPTIONS}
    />
  );
}
