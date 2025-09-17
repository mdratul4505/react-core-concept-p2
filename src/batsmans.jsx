import { useState } from "react"
// import { defineConfig } from "vite"

export default function Batsman() {
    const [sixes , setSixes] = useState(0)
    
    let [runs, setRuns] = useState(0)
    const handelSingle = () => {
        const updateRuns = runs + 1
        setRuns(updateRuns)
    }

    const handelDouble = () => {
        const updateRuns = runs + 2
        setRuns(updateRuns)
    }
    const handelFour = () => {
        const updateRuns = runs + 4;
        setRuns(updateRuns)
    }
    const handelSix = () => {
        const updateRuns = runs + 6;
        setRuns(updateRuns)
        const updateSexes = sixes + 1;
        setSixes (updateSexes)
    }


    return (
        <div>
            <h2>player : Bangladeshi</h2>
            <h3>six : {sixes}</h3>
            <h3>score : {runs}</h3>
            {
                runs >= 50 && <p>your Score : 50</p>
            }

            <button onClick={handelSingle}>single</button>
            <button onClick={handelDouble}>double</button>
            <button onClick={handelFour}>four</button>
            <button onClick={handelSix}>six</button>
        </div>
    )
}