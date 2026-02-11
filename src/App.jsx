import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {

  const [count, setCount] = useState(0);
  const [content, setContent] = useState(true);
  const [control, setControl] = useState('');
  const [user, setUser] = useState({ name: '', email: '' });
  const [list, setList] = useState([]);
  const [input, setInput] = useState('');
  const [bgcolor, setBgcolor] = useState('#ECECFF');
  const [count7, setCount7] = useState(0);
  const [isLoading, setIsLoading] = useState('');
  const [cart, setCart] = useState([
    { id: 1, product: '馬卡龍', price: '80', count: 0, },
    { id: 2, product: '生甜甜圈', price: '65', count: 0, },
    { id: 3, product: '草莓大福', price: '55', count: 0, },
  ]);

  const addCount = () => { if (count7 < 10) { setCount7((pre) => pre + 1) } }
  const subCount = () => { if (count7 >= 1) { setCount7((pre) => pre - 1) } }

  const total = cart.reduce((acc, item) => { return acc + (item.price * item.count) }, 0)

  {/* 第一階段：基礎入門 (基礎語法與切換) 1~3 
      第二階段：中級應用 (資料類型與邏輯) 4~6
    */}
  return (
    <>
      <div className="container">
        <div className="row mt-5">
          <h1 className='text-center'>useState 練習題</h1>
          {/* 1. 計數器 (Counter) 建立一個簡單的計數器，包含兩個按鈕：「增加」與「減少」。當按下按鈕時，數字會隨之增減。 */}
          <div className="col-4">
            <div className="card mt-5">
              <h3 className="card-header">1. 計數器</h3>
              <div className="card-body">
                <h3 className="card-title">{count}</h3>
                <div className="d-flex gap-1">
                  <button type='button' className='btn btn-primary' onClick={() => setCount((pre) => pre + 1)}>加1</button>
                  <button type='button' className='btn btn-danger' onClick={() => setCount((pre) => pre - 1)}>減1</button>
                </div>
              </div>
            </div>
          </div>
          {/* 2. 顯示/隱藏切換 (Toggle Visibility) 建立一個按鈕，文字顯示「隱藏內容」或「顯示內容」。
              點擊時切換下方一段文字（例如：Hello React!）的顯示狀態。 */}
          <div className="col-4">
            <div className="card mt-5">
              <h3 className="card-header">2. 顯示/隱藏切換</h3>
              <div className="card-body">
                {!content && <h3 className="card-title">Hello React!</h3>}
                <button type='button' className='btn btn-primary' onClick={() => setContent(!content)}>{content ? '顯示' : '隱藏'}</button>
              </div>
            </div>
          </div>
          {/* 3. 即時輸入框 (Controlled Input) 建立一個文字輸入框 (<input>)，並在下方即時顯示使用者輸入的內容。  */}
          <div className="col-4">
            <div className="card mt-5">
              <h3 className="card-header">3. 即時輸入框</h3>
              <div className="card-body">
                <input type="text" className='form-control' name='value' onChange={(e) => setControl(e.target.value)} />
                <div className="card-title mt-3">{control}</div>
              </div>
            </div>
          </div>
          {/*4. 表單處理 (Multiple Inputs) 建立一個表單，包含「姓名」與「電子郵件」兩個欄位。請使用一個物件型的 useState
               （例如 const [user, setUser] = useState({    name: '', email: '' })）來管理這兩個欄位的狀態。*/}
          <div className="col-4">
            <div className="card mt-5">
              <h3 className="card-header">4. 表單處理</h3>
              <div className="card-body">
                <label htmlFor="name">姓名</label>
                <input type="text" className='form-control' id='name' name='value' value={user.name} onChange={(e) => setUser({ ...user, name: e.target.value })} />
                <label htmlFor="email" className='mt-2'>電子郵件</label>
                <input type="text" className='form-control' id='email' name='value' value={user.email} onChange={(e) => setUser({ ...user, email: e.target.value })} />
                <button type='button' className='btn btn-primary mt-2' onClick={() => console.log('用戶資料:', user)
                }>送出</button>
              </div>
            </div>
          </div>
          {/* 5. 陣列清單 (Todo List 基礎版) 建立一個輸入框與一個按鈕。點擊按鈕後，將輸入框的文字新增到下方的清單 (<ul>) 中。
                 提示： 記得練習如何不直接修改原陣列，而是使用解構賦值 [...prev, newItem]。 */}
          <div className="col-4">
            <div className="card mt-5">
              <h3 className="card-header">5. 陣列清單</h3>
              <div className="card-body">
                <input type="text" className='form-control' name='value' value={input}
                  onChange={(e) => setInput(e.target.value)} />
                <button type='button' className='btn btn-primary mt-2 mb-2'
                  onClick={() => { setList([...list, input]); setInput('') }}>送出</button>
                <h5><ul>{list.map((item, index) => <li key={index} className='mt-2'>{item}<button type='button' className='btn btn-danger btn-sm'
                  onClick={(e) => { const newList = list.filter((_, i) => (i !== index)); setList(newList) }} >刪除</button></li>)}</ul></h5>
              </div>
            </div>
          </div>
          {/* 6. 動態樣式切換 (Dynamic Styling) 建立一個區塊 (Box)，並提供三個按鈕（紅、綠、藍）。點擊不同按鈕時，該區塊的背景顏色會隨之改變。  */}
          <div className="col-4">
            <div className="card mt-5">
              <h3 className="card-header">6. 動態樣式切換</h3>
              <div className="card-body">
                <div id="colorBox" className="p-5 mb-3 border rounded shadow"
                  style={{ 'height': '100px', 'backgroundColor': bgcolor }}>
                </div>
                <div className="d-flex gap-1">
                  <button type='button' className='btn btn-danger' onClick={() => { setBgcolor('pink') }} >切換為粉色</button>
                  <button type='button' className='btn btn-info' onClick={() => { setBgcolor('	#ACD6FF') }}>切換為藍色</button>
                  <button type='button' className='btn btn-warning' onClick={() => { setBgcolor('	#FFED97') }} >切換為黃色</button>
                </div>
              </div>
            </div>
          </div>
          {/* 第三階段：進階挑戰 (非同步與邏輯優化)
          7. 數字步進器限制 (Limited Counter) 延續第一題的計數器，但增加限制：數字不能小於 0，且不能大於 10。當達到邊界時，按鈕應變為 disabled 狀態。*/}
          <div className="col-4">
            <div className="card mt-5">
              <h3 className="card-header">7. 數字步進器限制</h3>
              <div className="card-body">
                <h3 className="card-title">{count7}</h3>
                <div className="d-flex gap-1">
                  <button type='button' className='btn btn-primary' disabled={count7 >= 10} onClick={addCount}>加1</button>
                  <button type='button' className='btn btn-danger' disabled={count7 <= 0} onClick={subCount}>減1</button>
                </div>
              </div>
            </div>
          </div>
          {/* 8. 模擬 API 加載狀態 (Loading States) 建立一個按鈕「獲取資料」。點擊後，先顯示「載入中...」，並利用 setTimeout 模擬 2 秒後的非同步操作，最後顯示「資料獲取成功！」。*/}
          <div className="col-4">
            <div className="card mt-5">
              <h3 className="card-header">8. 模擬 API 加載狀態</h3>
              <div className="card-body">
                <h3 className="card-title">{isLoading}</h3>
                <div className="d-flex gap-1">
                  <button type='button' className='btn btn-primary' onClick={() => {
                    setIsLoading(`載入中...`);
                    setTimeout(() => {
                      setIsLoading(`資料獲取成功！`)
                    }, 2000)
                  }}>獲取資料</button>
                </div>
              </div>
            </div>
          </div>
          {/* 10. 簡單購物車總計 (State Derived Logic) 建立一個商品列表，每個商品有「名稱」、「單價」與「數量（可用按鈕增減）」。使用 useState 管理數量，並在頁面底部即時計算並顯示「總金額」。   */}
          <div className="col-4">
            <div className="card mt-5">
              <h3 className="card-header">9. 簡單購物車總計</h3>
              <div className="card-body">
                <table className="table">
                  <thead>
                    <tr>
                      <th scope="col">編號</th>
                      <th scope="col">名稱</th>
                      <th scope="col">單價</th>
                      <th scope="col">數量</th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((item) => {
                      return <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.product}</td>
                        <td>{item.price}</td>
                        <td><button type='button' className='btn btn-outline-danger btn-sm' disabled={item.count <= 0}
                          onClick={() => { setCart(cart.map((i) => i.id === item.id ? { ...i, count: i.count - 1 } : i)) }}>減少
                        </button> {item.count} <button type='button' className='btn btn-outline-primary btn-sm'
                          onClick={() => { setCart(cart.map((i) => i.id === item.id ? { ...i, count: i.count + 1 } : i)) }}>增加</button></td>
                      </tr>
                    })}
                  </tbody>
                </table>
                <div className="d-flex gap-1">
                  <h6>金額合計{total}元</h6>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div >
    </>
  )
}

export default App

//    .reduce() 
//     陣列.reduce((累加器, 目前元素) => {
//     return 累加器 + 目前元素;
//     }, 初始值);


// 🌟 實戰範例：計算總和假設你有一組數字：[10, 20, 30]JavaScriptconst numbers = [10, 20, 30];
//    const total = numbers.reduce((acc, current) => {
//    console.log(`累加器: ${acc}, 當前數字: ${current}`);
//    return acc + current;
//    }, 0);
//    console.log(total); // 60

//    執行過程拆解：第 1 次：acc 是 0(初始值)，current 是 10。
//    回傳 $0 + 10 = 10$（這會變成下一次的 acc）。
//    第 2 次：acc 是 10，current 是 20。回傳 $10 + 20 = 30$。
//    第 3 次：acc 是 30，current 是 30。回傳 $30 + 30 = 60$。最終結果：60。


//    實際應用(第9題) const total = cart.reduce((acc, item) => { return acc + (item.price * item.count) }, 0)
