import { useState } from 'react';
import ItemCard from './components/ItemCard';

// 功能 1：資料放在陣列裡，至少 6 筆，至少分成 2 類
const itemList = [
  {
    id: 1,
    name: '四季春青茶',
    category: '茶類',
    description: '茶香清雅不苦澀，無糖或微糖都很清爽。',
  },
  {
    id: 2,
    name: '蜜香紅茶',
    category: '茶類',
    description: '帶有自然蜜香與順口茶韻，適合午後提神。',
  },
  {
    id: 3,
    name: '珍珠奶茶',
    category: '奶茶類',
    description: 'Q彈珍珠搭配香濃奶茶，經典不敗的組合。',
  },
  {
    id: 4,
    name: '鮮奶綠茶',
    category: '奶茶類',
    description: '綠茶的清爽與鮮奶的滑順平衡，喝起來不膩口。',
  },
  {
    id: 5,
    name: '百香雙響炮',
    category: '果茶類',
    description: '酸甜百香果搭配豐富配料，口感層次十足。',
  },
  {
    id: 6,
    name: '翡翠檸檬',
    category: '果茶類',
    description: '檸檬酸香融合茶底，解渴又開胃。',
  },
];

const categories = ['全部', '茶類', '奶茶類', '果茶類'];

function App() {
  // 功能 3：記錄目前選中的分類
  const [selectedCategory, setSelectedCategory] = useState('全部');

  // 依分類篩選資料
  const filteredList =
    selectedCategory === '全部'
      ? itemList
      : itemList.filter((item) => item.category === selectedCategory);

  return (
    <div style={{ maxWidth: '720px', margin: '32px auto', padding: '0 16px' }}>
      <h1>飲料推薦清單</h1>

      {/* 功能 3：分類按鈕 */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
          >
            {selectedCategory === category && '✓ '}
            {category}
          </button>
        ))}
      </div>

      {/* 功能 4：顯示目前有幾項 */}
      <p>共 {filteredList.length} 項</p>

      {/* 功能 2 & 5：沒有資料時顯示提示，有資料時用 map 產生卡片 */}
      {filteredList.length === 0 ? (
        <p>目前沒有資料</p>
      ) : (
        filteredList.map((item) => (
          <ItemCard
            key={item.id}
            name={item.name}
            category={item.category}
            description={item.description}
          />
        ))
      )}
    </div>
  );
}

export default App;