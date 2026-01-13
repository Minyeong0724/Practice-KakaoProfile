import { useState } from "react";
import IconButton from "../ui/IconButton";

const Counter = () => {
            
    const [count, render] = useState(0); // render 이름 고정 아님. 
            const clickHandler = () => {
                render(count + 1); // Counter가 재렌더링되는거임. 
            }
            return (
                <div className="flex justify-center">
                    <div>
                        <button onClick={clickHandler}>
                            <IconButton icon='🖐️' />
                        </button>
                        <p> count: {count} </p>
                    </div>
                </div>
        
            )
        }

export default Counter;