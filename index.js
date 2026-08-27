const board = document.getElementById("gameboard")
let preventOverload = 0
//this syntax allows me to assign a column number, row number, and individual number
const createBoard = ()=>{
    //keeps trak of each square since we have nested arrays
    let childSquare = 1
    let parentSquare = 0
    //for the three master rows - 3
    for(let i = 0; i < 3; i++){
        const outterRow = document.createElement("div")
        outterRow.classList.add("outterRow")
        board.append(outterRow)
        //for the three parent squares in each row -  9
        for(let x = 0; x < 3; x++){
            const oS = document.createElement("div")
            oS.classList.add("outterSquare")
            outterRow.append(oS)
            parentSquare++
            //for the three rows in each parent square - 27
            for(let y = 0; y < 3; y++){
                const innerRow = document.createElement("div")
                innerRow.classList.add("innerRow")
                oS.append(innerRow)
                //for the three squares in each row, this is where the numbers will go - 81
                for(let z = 1; z <= 3; z++){
                    const iS = document.createElement("div")
                    innerRow.append(iS)
                    iS.classList.add("innerSquare")
                    iS.setAttribute("row",(y+1)+(i*3))
                    iS.setAttribute("column",(z)+(x*3))
                    iS.setAttribute("box",parentSquare)
                    iS.setAttribute("square",childSquare)
                    childSquare++
                }
            }
        }
    }
    controller()
}
const controller=()=>{
    const allSquares =document.getElementsByClassName("innerSquare")
    const allSquaresArray = [...allSquares]
    let breaker = 0 

    while(allSquaresArray.filter(square=>!square.textContent).length>0 &&breaker<150){
        console.log(allSquaresArray.filter(square=>!square.textContent))
        allSquaresArray.forEach((square)=>{square.textContent = ""})
        attemptToFillSquare(allSquares[0], 0)
       breaker++
    }
    console.log(allSquaresArray.filter(square=>!square.textContent))
}

const attemptToFillSquare=(square, breaker)=>{
   // console.log(square)
    //so we can go back if it does not work
    const currInd = square.getAttribute("square")
    const allSquares =document.getElementsByClassName("innerSquare")
    const allSquaresArray = [...allSquares]
    const forbidden = []
    //get the row, box  and outter box of the current sqaure
    const row = square.getAttribute("row")
    const column = square.getAttribute("column")
    const box = square.getAttribute("box")
    forbidden.length=0
    const forbiddenRow = allSquaresArray.filter(square=>square.getAttribute("row")===row).map(square=>square.textContent).filter(value=>value)
    const forbiddenCol = allSquaresArray.filter(square=>square.getAttribute("column")===column).map(square=>square.textContent).filter(value=>value)
    const forbiddenBox = allSquaresArray.filter(square=>square.getAttribute("box")===box).map(square=>square.textContent).filter(value=>value)
   // console.log(forbiddenBox, forbiddenCol, forbiddenRow, square)
    forbidden.push(
        //filter out the squares with the same column/row,map over them to get their values, filter out any blank values... spread the proceeding array into a push method on forbidden array.
        //this will result in an array of forbidden values, i.e. values that already exist in the same column, row, or box
        ...forbiddenRow,
        ...forbiddenCol,
        ...forbiddenBox
    )
    //we create an array of acceptable values by adding all the possible values and filtering out any found in the forbidden array
    let values=["1","2","3","4","5","6","7","8","9"].filter(val=>!forbidden.includes(val))
    //because we can go back sqaures, if the current square already has a value we want to save it so we can push it back into acceptable values, but only after this square get a new value. 
    let brokenValue
    if(square.textContent){
        values.push(square.textContent)
        square.textContent=""
    }
    //console.log(values, forbidden, square)
    if(values.length===0){
       // allSquaresArray.forEach(sq=>{sq.textContent = ""})
        const prevSquare = allSquaresArray.filter(sq=>sq.getAttribute('square')==Number(currInd)-1)[0]
        breaker++
       if(breaker<5){
        attemptToFillSquare(prevSquare, breaker)
       }
    }else{
        let attemptedValue = values.splice(Math.floor(Math.random()*values.length), 1)[0]
        square.textContent = attemptedValue
        const nextSqaure = allSquaresArray.filter(sq=>sq.getAttribute('square')==Number(currInd)+1)[0]
        if(nextSqaure){ 
            attemptToFillSquare(nextSqaure, breaker)
        }
    }
}

createBoard()
