import {useState} from "react";
import "./Calculator.css";

const buttons = [
  '7', '8', '9', '/',
  '4', '5', '6', '*',
  '1', '2', '3', '-',
  '0', 'C', '=', '+'
  ]

    // ■計算処理関数
const Calculate = (expression) =>{

  // 「整数 演算子 整数」の形式のみ許可
  const validExpression = /^(\d+)([+\-*/])(\d+)$/;

  // 有効な式であるかチェック
  const match = expression.match(validExpression);

  if (!match) {
    throw new Error('エラー');
  }

  const [, num1, operator, num2] = match;
  // const num1 = Number(match[1]); // 1つ目の整数
  // const operator = match[2]; // 演算子
  // const num2 = Number(match[3]); // 2つ目の整数

  const a = Number(num1);
  const b = Number(num2);

  switch(operator){
    case "+" :
      return a+b;
    case "-" :
      return a-b;
    case "*" :
      return a*b;
    case "/" :
      return b !==0 ? a/b :"エラー";
    default:
      return "エラー";
  }

};

  // ■状態を処理
const Calculator = () => {
  // display:現在の状態 setDisplay:更新関数(状態を更新する)
  const [display , setDisplay] = useState("");

  //■クリックイベント処理関数 handleClick
  // handleClick は「何かを返す」よりも 副作用として状態を更新する関数
  const handleClick = (btn) => {
    if(btn === "C"){
      setDisplay("");
    }
    else if(btn === "="){
      try{
        const result = Calculate(display);
        setDisplay(result.toString());
      }
      catch(error){
        setDisplay("エラー");
      }
    }
    else{
      setDisplay(prev => prev + btn);
    }
  };

  return(
  <div className="calculator-container">
    <h2>電卓アプリ</h2>

    {/* ■表示部分 */}
    <div className="display">
      {display || ""}
    </div>

    {/* ボタンの配置を表す配列（記述順に表示） */}
    <div className="button-grid">
      {buttons.map((btn) => (
        <button
          key={btn}
          onClick={() => handleClick(btn)}
        >
        {btn}
        </button>)
      )}
    </div>
  </div>
  )
};


export default Calculator;